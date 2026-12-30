"use strict";

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type !== "STUDENTFLOW_OPEN_OPTIONS") return false;

  (async () => {
    try {
      const url = chrome.runtime.getURL("options.html");
      await chrome.tabs.create({ url, active: true });
      sendResponse({ ok: true });
    } catch (error) {
      sendResponse({ ok: false, error: error?.message || "Unable to open StudentFlow settings." });
    }
  })();

  return true;
});
