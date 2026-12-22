/*
 * DailyShelf - CRIT Prompt Builder application logic
 * Everything here is specific to this app.
 */
(function () {
  "use strict";

  var LEGACY_STORAGE_KEY = "dailyshelf:crit-prompt-builder:saved-templates:v1";
  var LEGACY_LAST_LOADED_KEY = "dailyshelf:crit-prompt-builder:last-loaded:v1";
  var APP_NAME = "crit-prompt-builder";
  var USER_ID = "";
  var storage = null;

  var state = {
    template: null,
    source: "builtin",
    sourceKey: "builtin:0",
    loadedName: "",
    dirty: false
  };

  function $(id) {
    return document.getElementById(id);
  }

  function normalizeName(value) {
    return String(value == null ? "" : value).trim();
  }

  function normalizedKey(value) {
    return normalizeName(value).toLocaleLowerCase();
  }

  var savedCache = [];
  var lastLoadedCache = "";

  function safeReadSaved() {
    return savedCache.slice();
  }

  function safeWriteSaved(records) {
    savedCache = records.slice();
    return storage.save({
      appName: APP_NAME,
      userId: USER_ID,
      recordId: "saved-templates",
      data: savedCache
    });
  }

  function safeReadLastLoaded() {
    return lastLoadedCache;
  }

  function safeWriteLastLoaded(value) {
    lastLoadedCache = value || "";
    return storage.setSetting({
      appName: APP_NAME,
      userId: USER_ID,
      key: "last-loaded",
      value: lastLoadedCache
    }).catch(function () {});
  }

  function migrateLegacyStorage() {
    try {
      var legacySaved = JSON.parse(localStorage.getItem(LEGACY_STORAGE_KEY) || "[]");
      var legacyLast = localStorage.getItem(LEGACY_LAST_LOADED_KEY) || "";
      return storage.get({
        appName: APP_NAME,
        userId: USER_ID,
        recordId: "saved-templates"
      }).then(function (existing) {
        if ((!Array.isArray(existing) || existing.length === 0) && Array.isArray(legacySaved) && legacySaved.length) {
          return storage.save({
            appName: APP_NAME,
            userId: USER_ID,
            recordId: "saved-templates",
            data: legacySaved
          });
        }
      }).then(function () {
        return storage.getSetting({
          appName: APP_NAME,
          userId: USER_ID,
          key: "last-loaded"
        });
      }).then(function (existingLast) {
        if (!existingLast && legacyLast) {
          return storage.setSetting({
            appName: APP_NAME,
            userId: USER_ID,
            key: "last-loaded",
            value: legacyLast
          });
        }
      });
    } catch (error) {
      return Promise.resolve();
    }
  }

  function loadStorageState() {
    return storage.get({
      appName: APP_NAME,
      userId: USER_ID,
      recordId: "saved-templates"
    }).then(function (records) {
      savedCache = Array.isArray(records) ? records : [];
      return storage.getSetting({
        appName: APP_NAME,
        userId: USER_ID,
        key: "last-loaded"
      });
    }).then(function (lastLoaded) {
      lastLoadedCache = lastLoaded || "";
    });
  }

  function setStatus(message, isError) {
    $("status").textContent = message || "";
    $("status").className = isError ? "status error" : "status";
  }

  function currentFromScreen() {
    var next = PromptTemplateRenderer.collect(state.template, $("components"));
    next.templateName = normalizeName($("templateName").value);
    next.freeform = $("freeform").value;
    return next;
  }

  function updatePreview() {
    if (!state.template) return;
    var current = currentFromScreen();
    $("promptPreview").value = PromptTemplateRenderer.buildPrompt(current);
    $("saveBtn").disabled = normalizeName($("templateName").value) === "";
  }

  function markDirty() {
    state.dirty = true;

    if (selectionDiffersFromLoaded()) {
      setLoadButtonEmphasis(true);
      setStatus(
        "You have unsaved changes. Save first, or click Load to force-load the selected template.",
        true
      );
    } else {
      setLoadButtonEmphasis(false);
      setStatus("Unsaved changes.");
    }

    updateSelectedTemplateTitle();
    updatePreview();
  }

  function builtIns() {
    return window.BuiltInTemplateData &&
      Array.isArray(window.BuiltInTemplateData.templates)
      ? window.BuiltInTemplateData.templates
      : [];
  }

  function selectionDiffersFromLoaded() {
    var selected = $("savedTemplates").value || "";
    return !!selected && selected !== state.sourceKey;
  }

  function setLoadButtonEmphasis(emphasized) {
    var button = $("loadBtn");
    button.classList.toggle("primary", !!emphasized);
    button.classList.toggle("secondary", !emphasized);
  }

  function updateSelectedTemplateTitle() {
    var select = $("savedTemplates");
    var option = select.options[select.selectedIndex];
    var title = option ? option.textContent : "";

    if (!title) {
      select.title = "";
      return;
    }

    title += "\n\nIf the template name is truncated in the dropdown, this tooltip shows the full name.";

    if (state.dirty && selectionDiffersFromLoaded()) {
      title += "\n\nUnsaved changes are in the current form. Save first, or click Load to force-load this selected template.";
    }

    select.title = title;
  }

  function updateDeleteButton() {
    var selected = $("savedTemplates").value || "";
    $("deleteBtn").disabled = selected.indexOf("local:") !== 0;
    updateSelectedTemplateTitle();
  }

  function handleTemplateSelectionChange() {
    updateDeleteButton();

    if (!selectionDiffersFromLoaded()) {
      setLoadButtonEmphasis(false);
      return;
    }

    if (!state.dirty) {
      setLoadButtonEmphasis(false);
      loadSelected(true);
      return;
    }

    setLoadButtonEmphasis(true);
    setStatus(
      "You have unsaved changes. Save first, or click Load to force-load the selected template.",
      true
    );
    updateSelectedTemplateTitle();
  }

  function refreshDropdown(preferredValue) {
    var select = $("savedTemplates");
    select.innerHTML = "";

    var saved = safeReadSaved();

    saved.forEach(function (template, index) {
      var option = document.createElement("option");
      option.value = "local:" + index;
      option.textContent = template.templateName;
      select.appendChild(option);
    });

    builtIns().forEach(function (template, index) {
      var option = document.createElement("option");
      option.value = "builtin:" + index;
      option.textContent = template.templateName + " (Built-in)";
      select.appendChild(option);
    });

    if (
      preferredValue &&
      Array.prototype.some.call(select.options, function (option) {
        return option.value === preferredValue;
      })
    ) {
      select.value = preferredValue;
    }

    updateDeleteButton();
  }

  function renderTemplate(template, source, sourceKey, remember) {
    var result = PromptTemplateRenderer.validate(template);
    if (!result.ok) {
      setStatus(result.message, true);
      return;
    }

    state.template = PromptTemplateRenderer.clone(template);
    state.source = source;
    state.sourceKey = sourceKey;
    state.loadedName = normalizeName(template.templateName);
    state.dirty = false;
    setLoadButtonEmphasis(false);

    $("templateName").value = state.loadedName;
    $("freeform").value = String(template.freeform || "");

    PromptTemplateRenderer.render(
      state.template,
      $("components"),
      markDirty
    );

    updatePreview();
    updateDeleteButton();
    setStatus(
      source === "builtin"
        ? "Built-in template loaded."
        : source === "local"
          ? "Saved template loaded."
          : "New template."
    );

    if (remember && sourceKey) safeWriteLastLoaded(sourceKey);
  }

  function getTemplateForSelection(value) {
    if (value.indexOf("local:") === 0) {
      var localIndex = Number(value.substring("local:".length));
      var saved = safeReadSaved();
      return {
        template: saved[localIndex] || null,
        source: "local"
      };
    }

    if (value.indexOf("builtin:") === 0) {
      var builtInIndex = Number(value.substring("builtin:".length));
      return {
        template: builtIns()[builtInIndex] || null,
        source: "builtin"
      };
    }

    return { template: null, source: "" };
  }

  function loadSelected(skipDirtyCheck) {
    if (!skipDirtyCheck && state.dirty) {
      if (!confirm("You have unsaved changes. Continue and discard them?")) {
        return;
      }
    }

    var value = $("savedTemplates").value;
    var selected = getTemplateForSelection(value);

    if (!selected.template) {
      setStatus("The selected template could not be loaded.", true);
      return;
    }

    renderTemplate(selected.template, selected.source, value, true);
  }

  function newTemplate() {
    if (state.dirty) {
      if (!confirm("You have unsaved changes. Continue and discard them?")) {
        return;
      }
    }

    renderTemplate(
      {
        templateName: "",
        schemaVersion: AppDefinition.schemaVersion,
        components: PromptTemplateRenderer.clone(AppDefinition.masterComponents),
        freeform: ""
      },
      "new",
      "",
      false
    );

    $("templateName").focus();
  }

  async function saveTemplate() {
    var current = currentFromScreen();
    var name = normalizeName(current.templateName);

    if (!name) {
      setStatus("Template Name is required before saving.", true);
      $("templateName").focus();
      return;
    }

    current.templateName = name;

    var saved = safeReadSaved();
    var targetKey = normalizedKey(name);
    var existingIndex = saved.findIndex(function (item) {
      return normalizedKey(item.templateName) === targetKey;
    });

    var unchangedCurrentLocal =
      state.source === "local" &&
      normalizedKey(state.loadedName) === targetKey;

    if (existingIndex >= 0 && !unchangedCurrentLocal) {
      if (
        !confirm(
          'A saved template named "' +
            name +
            '" already exists. Overwrite it?\n\n' +
            "Choose Cancel to use a different name."
        )
      ) {
        return;
      }
    }

    if (existingIndex >= 0) {
      saved[existingIndex] = current;
    } else {
      saved.unshift(current);
      existingIndex = 0;
    }

    try {
      await safeWriteSaved(saved);
    } catch (error) {
      setStatus("This browser did not allow localStorage saving.", true);
      return;
    }

    refreshDropdown();

    // Re-find by name because unshift/overwrite can change array positions.
    var refreshed = safeReadSaved();
    var index = refreshed.findIndex(function (item) {
      return normalizedKey(item.templateName) === targetKey;
    });
    var key = "local:" + index;

    refreshDropdown(key);
    renderTemplate(refreshed[index], "local", key, true);
    setStatus("Template saved.");
  }

  async function deleteTemplate() {
    var selection = $("savedTemplates").value || "";

    if (selection.indexOf("local:") !== 0) {
      setStatus("Only locally saved templates can be deleted.", true);
      return;
    }

    var index = Number(selection.substring("local:".length));
    var saved = safeReadSaved();
    var selected = saved[index];

    if (!selected) {
      setStatus("The selected saved template could not be found.", true);
      refreshDropdown();
      return;
    }

    var name = normalizeName(selected.templateName);
    if (!confirm('Delete the saved template "' + name + '"?')) return;

    saved.splice(index, 1);

    try {
      await safeWriteSaved(saved);
    } catch (error) {
      setStatus("This browser did not allow localStorage changes.", true);
      return;
    }

    /*
     * Deleting from storage must not clear or replace the form currently
     * being edited. Only refresh the dropdown.
     */
    refreshDropdown();

    if ($("savedTemplates").options.length) {
      // Prefer a remaining local template; otherwise the first built-in.
      $("savedTemplates").selectedIndex = 0;
    }

    updateDeleteButton();
    setStatus('Deleted "' + name + '" from browser storage. The current form was not changed.');
  }

  function clearValues() {
    var current = currentFromScreen();
    current.components.forEach(function (component) {
      component.value = "";
    });
    current.freeform = "";

    state.template = current;
    $("freeform").value = "";
    PromptTemplateRenderer.render(state.template, $("components"), markDirty);
    state.dirty = true;
    updatePreview();
    setStatus("Fields cleared. Defaults are still active.");

    var first = $("components").querySelector(".prompt-component");
    if (first) first.focus();
  }

  async function copyPrompt() {
    updatePreview();
    var text = $("promptPreview").value;

    try {
      await navigator.clipboard.writeText(text);
      setStatus("Prompt copied to clipboard.");
    } catch (error) {
      $("promptPreview").focus();
      $("promptPreview").select();
      var copied = document.execCommand("copy");
      setStatus(
        copied
          ? "Prompt copied to clipboard."
          : "Could not copy automatically. Select the preview and copy it manually.",
        !copied
      );
    }
  }

  function wireEvents() {
    $("savedTemplates").addEventListener("change", handleTemplateSelectionChange);
    $("savedTemplates").addEventListener("mouseenter", updateSelectedTemplateTitle);
    $("savedTemplates").addEventListener("focus", updateSelectedTemplateTitle);

    $("loadBtn").addEventListener("click", function () {
      loadSelected(false);
      setLoadButtonEmphasis(state.dirty && selectionDiffersFromLoaded());
      updateSelectedTemplateTitle();
    });

    $("newBtn").addEventListener("click", newTemplate);
    $("saveBtn").addEventListener("click", saveTemplate);
    $("deleteBtn").addEventListener("click", deleteTemplate);
    $("clearBtn").addEventListener("click", clearValues);
    $("copyBtn").addEventListener("click", copyPrompt);

    $("templateName").addEventListener("input", markDirty);
    $("freeform").addEventListener("input", markDirty);
  }

  async function init() {
    if (!window.AppDefinition) {
      throw new Error("app-definition.js did not load.");
    }

    if (!window.PromptTemplateRenderer) {
      throw new Error("prompt-template-renderer.js did not load.");
    }

    if (!window.StorageProvider || !window.LocalStorageProvider || !window.FormRenderer) {
      throw new Error("common-runtime-v1.js did not load correctly.");
    }

    storage = new LocalStorageProvider({ namespace: "dailyshelf" });
    await migrateLegacyStorage();
    await loadStorageState();

    $("pageTitle").textContent = AppDefinition.page.title;
    $("pageDescription").textContent = AppDefinition.page.description;

    refreshDropdown();

    /*
     * Always render a built-in immediately.
     * This makes the form and read-only prompt visible even with an empty
     * or unavailable localStorage.
     */
    var initial = builtIns()[0];
    if (!initial) {
      initial = {
        templateName: "Default CRIT",
        schemaVersion: AppDefinition.schemaVersion,
        components: PromptTemplateRenderer.clone(AppDefinition.masterComponents),
        freeform: ""
      };
    }

    renderTemplate(initial, "builtin", "builtin:0", false);

    var lastLoaded = safeReadLastLoaded();
    if (
      lastLoaded &&
      Array.prototype.some.call($("savedTemplates").options, function (option) {
        return option.value === lastLoaded;
      })
    ) {
      $("savedTemplates").value = lastLoaded;
      loadSelected(true);
    } else if ($("savedTemplates").options.length) {
      $("savedTemplates").value = "builtin:0";
    }

    wireEvents();
  }

  function start() {
    init().catch(function (error) {
      console.error(error);
      var status = document.getElementById("status");
      if (status) {
        status.textContent = error.message;
        status.classList.add("error");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
