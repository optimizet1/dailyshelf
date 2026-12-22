/* Packaged from apps/common/v1 for direct file:// compatibility. */

/* ===== storage-provider.js ===== */
/*
 * DailyShelf common/v1 - StorageProvider contract
 * Versioned shared runtime. Keep common/v1 behavior backward compatible.
 */
(function (global) {
  "use strict";

  function StorageProvider() {}

  StorageProvider.prototype.list = function () {
    return Promise.reject(new Error("StorageProvider.list() is not implemented."));
  };
  StorageProvider.prototype.get = function () {
    return Promise.reject(new Error("StorageProvider.get() is not implemented."));
  };
  StorageProvider.prototype.save = function () {
    return Promise.reject(new Error("StorageProvider.save() is not implemented."));
  };
  StorageProvider.prototype.delete = function () {
    return Promise.reject(new Error("StorageProvider.delete() is not implemented."));
  };
  StorageProvider.prototype.exists = function () {
    return Promise.reject(new Error("StorageProvider.exists() is not implemented."));
  };
  StorageProvider.prototype.getSetting = function () {
    return Promise.reject(new Error("StorageProvider.getSetting() is not implemented."));
  };
  StorageProvider.prototype.setSetting = function () {
    return Promise.reject(new Error("StorageProvider.setSetting() is not implemented."));
  };

  global.StorageProvider = StorageProvider;
})(window);


/* ===== local-storage-provider.js ===== */
/*
 * DailyShelf common/v1 - LocalStorageProvider
 * Generic app-scoped JSON persistence for browser localStorage.
 */
(function (global) {
  "use strict";

  function LocalStorageProvider(options) {
    options = options || {};
    this.namespace = options.namespace || "dailyshelf";
    this.storage = options.storage || global.localStorage;
  }

  LocalStorageProvider.prototype = Object.create(global.StorageProvider.prototype);
  LocalStorageProvider.prototype.constructor = LocalStorageProvider;

  LocalStorageProvider.prototype._recordsKey = function (appName, userId) {
    return [
      this.namespace,
      String(appName || ""),
      String(userId || "anonymous"),
      "records"
    ].join(":");
  };

  LocalStorageProvider.prototype._settingsKey = function (appName, userId) {
    return [
      this.namespace,
      String(appName || ""),
      String(userId || "anonymous"),
      "settings"
    ].join(":");
  };

  LocalStorageProvider.prototype._readJson = function (key, fallback) {
    try {
      var raw = this.storage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (error) {
      return fallback;
    }
  };

  LocalStorageProvider.prototype._writeJson = function (key, value) {
    this.storage.setItem(key, JSON.stringify(value));
  };

  LocalStorageProvider.prototype.list = function (options) {
    options = options || {};
    var records = this._readJson(
      this._recordsKey(options.appName, options.userId),
      []
    );
    return Promise.resolve(Array.isArray(records) ? records : []);
  };

  LocalStorageProvider.prototype.get = function (options) {
    var self = this;
    options = options || {};
    return this.list(options).then(function (records) {
      var record = records.find(function (item) {
        return String(item.id) === String(options.recordId);
      });
      return record ? record.data : null;
    });
  };

  LocalStorageProvider.prototype.save = function (options) {
    var self = this;
    options = options || {};
    return this.list(options).then(function (records) {
      var recordId = String(options.recordId || "");
      if (!recordId) throw new Error("recordId is required.");

      var index = records.findIndex(function (item) {
        return String(item.id) === recordId;
      });
      var wrapped = { id: recordId, data: options.data };

      if (index >= 0) records[index] = wrapped;
      else records.unshift(wrapped);

      self._writeJson(
        self._recordsKey(options.appName, options.userId),
        records
      );
      return options.data;
    });
  };

  LocalStorageProvider.prototype.delete = function (options) {
    var self = this;
    options = options || {};
    return this.list(options).then(function (records) {
      var before = records.length;
      records = records.filter(function (item) {
        return String(item.id) !== String(options.recordId);
      });
      self._writeJson(
        self._recordsKey(options.appName, options.userId),
        records
      );
      return before !== records.length;
    });
  };

  LocalStorageProvider.prototype.exists = function (options) {
    options = options || {};
    return this.list(options).then(function (records) {
      return records.some(function (item) {
        return String(item.id) === String(options.recordId);
      });
    });
  };

  LocalStorageProvider.prototype.getSetting = function (options) {
    options = options || {};
    var settings = this._readJson(
      this._settingsKey(options.appName, options.userId),
      {}
    );
    return Promise.resolve(settings[options.key]);
  };

  LocalStorageProvider.prototype.setSetting = function (options) {
    options = options || {};
    var key = this._settingsKey(options.appName, options.userId);
    var settings = this._readJson(key, {});
    settings[options.key] = options.value;
    this._writeJson(key, settings);
    return Promise.resolve(options.value);
  };

  global.LocalStorageProvider = LocalStorageProvider;
})(window);


/* ===== form-renderer.js ===== */
/*
 * DailyShelf common/v1 - FormRenderer
 * Generic schema-driven field renderer. App-specific output generation does not belong here.
 */
(function (global) {
  "use strict";

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function ordered(fields) {
    return (Array.isArray(fields) ? fields : []).slice().sort(function (a, b) {
      return Number(a.order || 0) - Number(b.order || 0);
    });
  }

  function render(fields, container, options) {
    options = options || {};
    container.innerHTML = "";

    ordered(fields).forEach(function (field) {
      if (!field || !field.id || !field.label) return;

      var group = document.createElement("div");
      group.className = options.groupClass || "field-group";

      var label = document.createElement("label");
      label.htmlFor = "field-" + field.id;
      label.textContent = field.label;

      var input;
      if (field.type === "text") {
        input = document.createElement("input");
        input.type = "text";
      } else {
        input = document.createElement("textarea");
        input.rows = field.rows || 4;
      }

      input.id = "field-" + field.id;
      input.dataset.fieldId = field.id;
      input.className = options.inputClass || "dynamic-field";
      input.placeholder = field.placeholder || "";
      input.value = field.value == null ? "" : String(field.value);

      if (typeof options.onInput === "function") {
        input.addEventListener("input", options.onInput);
      }

      group.appendChild(label);
      group.appendChild(input);

      if (options.showDefault !== false && Object.prototype.hasOwnProperty.call(field, "default")) {
        var defaultBox = document.createElement("div");
        defaultBox.className = options.defaultClass || "default";
        var strong = document.createElement("strong");
        strong.textContent = "Default: ";
        defaultBox.appendChild(strong);
        defaultBox.appendChild(document.createTextNode(
          String(field.default || "").trim() === "" ? "Empty" : String(field.default)
        ));
        group.appendChild(defaultBox);
      }

      container.appendChild(group);
    });
  }

  function collect(fields, container) {
    var next = clone(fields || []);
    next.forEach(function (field) {
      var element = container.querySelector('[data-field-id="' + field.id + '"]');
      if (element) field.value = element.value;
    });
    return next;
  }

  global.FormRenderer = {
    clone: clone,
    render: render,
    collect: collect
  };
})(window);

