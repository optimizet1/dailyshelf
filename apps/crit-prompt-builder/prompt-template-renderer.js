/*
 * DailyShelf - CRIT Prompt Builder renderer
 * App-specific renderer. It intentionally lives with this app.
 */
(function (global) {
  "use strict";

  function clone(value) {
    return window.FormRenderer
      ? window.FormRenderer.clone(value)
      : JSON.parse(JSON.stringify(value));
  }

  function orderedComponents(template) {
    if (!template || !Array.isArray(template.components)) return [];
    return template.components
      .slice()
      .sort(function (a, b) {
        return Number(a.order || 0) - Number(b.order || 0);
      });
  }

  function effectiveValue(component) {
    var raw = component && component.value != null
      ? String(component.value)
      : "";

    return raw.trim() !== ""
      ? raw.trim()
      : String(component && component.default != null ? component.default : "");
  }

  function validate(template) {
    if (!template || typeof template !== "object") {
      return { ok: false, message: "Template must be an object." };
    }

    if (!Array.isArray(template.components)) {
      return { ok: false, message: "Template components must be an array." };
    }

    for (var i = 0; i < template.components.length; i += 1) {
      var component = template.components[i];
      if (!component || !component.id || !component.label) {
        return {
          ok: false,
          message: "Every component needs an id and label."
        };
      }
    }

    return { ok: true, message: "" };
  }

  function render(template, container, onInput) {
    var result = validate(template);
    if (!result.ok) throw new Error(result.message);
    if (!window.FormRenderer) throw new Error("common/v1/form-renderer.js did not load.");

    window.FormRenderer.render(template.components, container, {
      groupClass: "field-group",
      inputClass: "prompt-component",
      defaultClass: "default",
      showDefault: true,
      onInput: onInput
    });
  }

  function collect(template, container) {
    var next = clone(template);
    next.components = window.FormRenderer.collect(next.components, container);
    return next;
  }

  function buildPrompt(template) {
    var parts = [];

    orderedComponents(template).forEach(function (component) {
      var heading = String(
        component.heading || component.label || component.id
      ).trim().toUpperCase();

      parts.push("# " + heading + "\n" + effectiveValue(component));
    });

    var freeform = String(template.freeform == null ? "" : template.freeform);
    if (freeform.trim() !== "") {
      parts.push(freeform);
    }

    return parts.join("\n\n");
  }

  global.PromptTemplateRenderer = {
    clone: clone,
    validate: validate,
    render: render,
    collect: collect,
    buildPrompt: buildPrompt
  };
})(window);
