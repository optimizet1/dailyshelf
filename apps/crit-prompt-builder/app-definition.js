/*
 * DailyShelf - CRIT Prompt Builder
 * PolyForm Noncommercial License 1.0.0
 * See LICENSE in the DailyShelf repository root.
 */
(function (global) {
  "use strict";

  global.AppDefinition = {
    appName: "crit-prompt-builder",
    runtimeVersion: 1,
    schemaVersion: 1,
    page: {
      title: "CRIT Prompt Builder",
      description:
        "Fill in any fields you want to customize. If a field is left empty, the hardcoded default shown beneath it will be used automatically."
    },
    masterComponents: [
      {"id":"context","order":1,"label":"Context","heading":"CONTEXT","placeholder":"Enter custom context...","default":"Perform the Task","value":""},
      {"id":"role","order":2,"label":"Role","heading":"ROLE","placeholder":"Enter custom role...","default":"Act as senior Solutions Architect","value":""},
      {"id":"interview","order":3,"label":"Interview","heading":"INTERVIEW","placeholder":"Enter custom interview instructions...","default":"Before providing recommendations, ask me up to 16 questions, one at a time, to gather the information you need.","value":""},
      {"id":"task","order":4,"label":"Task","heading":"TASK","placeholder":"Describe the task...","default":"","value":""},
      {"id":"tone","order":5,"label":"Tone","heading":"TONE","placeholder":"Enter preferred tone...","default":"Professional, clear, concise","value":""},
      {"id":"format","order":6,"label":"Format","heading":"FORMAT","placeholder":"Enter preferred format...","default":"Use headings and bullets where helpful","value":""},
      {"id":"outputPreferences","order":7,"label":"Additional Output Preferences","heading":"ADDITIONAL OUTPUT PREFERENCES","placeholder":"Enter additional output preferences...","default":"Before providing the final output, briefly explain any assumptions you are making.","value":""}
    ]
  };
})(window);
