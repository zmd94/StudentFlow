"use strict";

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type !== "STUDENTFLOW_OPEN_OPTIONS") return false;

  (async () => {
    try {
      await chrome.runtime.openOptionsPage();
      sendResponse({ ok: true });
    } catch (error) {
      sendResponse({
        ok: false,
        error: error?.message || "Unable to open StudentFlow settings."
      });
    }
  })();

  return true;
});
