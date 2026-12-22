/*
 * CRIT Prompt Builder startup diagnostic.
 * App-specific check only; shared runtime remains in common/v1.
 */
(function () {
  "use strict";
  window.DailyShelfRuntimeStatus = {
    storageProvider: typeof window.StorageProvider !== "undefined",
    localStorageProvider: typeof window.LocalStorageProvider !== "undefined",
    formRenderer: typeof window.FormRenderer !== "undefined"
  };
})();
