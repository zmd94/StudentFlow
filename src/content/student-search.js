/* StudentFlow student search — MOEIS search field and result-status observer. */
(() => {
  "use strict";

  const ALLOWED_HOST = "moeisins.moe.gov.my";
  // DataTables generates a changing ID (e.g. dt-search-1, dt-search-2).
  // Anchor the search field to the known MOEIS table wrapper instead.
  const SEARCH_SELECTOR = '#tblsenarai_wrapper .dt-search input[type="search"]';
  const INFO_SELECTOR = "#tblsenarai_info";
  const DEFAULT_TIMEOUT_MS = 8000;

  if (location.protocol !== "https:" || location.hostname !== ALLOWED_HOST) return;
  if (window.StudentFlowStudentSearch) return;

  function readResult(infoText) {
    const text = String(infoText || "").replace(/\s+/g, " ").trim();
    const match = text.match(/Paparan\s+(?:dari\s+)?(\d+)\s+hingga\s+(\d+)\s+dari\s+(\d+)\s+rekod/i);

    if (!match) {
      return { status: "unverified", infoText: text };
    }

    const start = Number(match[1]);
    const end = Number(match[2]);
    const total = Number(match[3]);

    if (start === 0 && end === 0 && total === 0) {
      return { status: "not_found", infoText: text };
    }

    if (start === 1 && end === 1 && total === 1) {
      return { status: "found", count: 1, infoText: text };
    }

    if (start > 0 && end >= start && total > 1) {
      return { status: "ambiguous", count: total, infoText: text };
    }

    return { status: "unverified", infoText: text };
  }

  function setInputValue(input, value) {
    const prototype = Object.getPrototypeOf(input);
    const descriptor = Object.getOwnPropertyDescriptor(prototype, "value");
    if (descriptor && typeof descriptor.set === "function") {
      descriptor.set.call(input, value);
    } else {
      input.value = value;
    }
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function search(value, options = {}) {
    const query = String(value == null ? "" : value).trim();
    const timeoutMs = Number.isFinite(options.timeoutMs)
      ? Math.max(1000, options.timeoutMs)
      : DEFAULT_TIMEOUT_MS;

    if (!query) {
      return Promise.resolve({ status: "invalid_query", query, infoText: "" });
    }

    const searchInputs = Array.from(document.querySelectorAll(SEARCH_SELECTOR));
    const input = searchInputs.length === 1 ? searchInputs[0] : null;
    const info = document.querySelector(INFO_SELECTOR);

    if (!input || !info) {
      return Promise.resolve({
        status: "elements_missing",
        query,
        searchInputCount: searchInputs.length,
        infoText: info ? (info.innerText || info.textContent || "").trim() : ""
      });
    }

    return new Promise((resolve) => {
      let settled = false;
      let observer = null;
      let timeoutId = null;
      let settleTimer = null;

      const finish = (result) => {
        if (settled) return;
        settled = true;
        if (observer) observer.disconnect();
        if (settleTimer !== null) clearTimeout(settleTimer);
        if (timeoutId !== null) clearTimeout(timeoutId);
        resolve({ ...result, query });
      };

      const table = document.querySelector("#tblsenarai");
      const tbody = table?.querySelector("tbody");
      if (!tbody) {
        finish({ status: "elements_missing", infoText: (info.innerText || info.textContent || "").trim() });
        return;
      }

      const readSnapshot = () => ({
        infoText: (info.innerText || info.textContent || "").replace(/\\s+/g, " ").trim(),
        rowsText: (tbody.innerText || tbody.textContent || "").replace(/\\s+/g, " ").trim()
      });
      const baseline = readSnapshot();
      let settleTimer = null;

      const checkUpdatedResult = () => {
        const current = readSnapshot();
        if (current.infoText === baseline.infoText && current.rowsText === baseline.rowsText) return;
        const result = readResult(current.infoText);
        if (result.status === "unverified") return;
        finish({ ...result, infoText: current.infoText, rowsText: current.rowsText });
      };

      observer = new MutationObserver(() => {
        if (settleTimer !== null) clearTimeout(settleTimer);
        // Wait for DataTables to finish updating both the status text and visible row.
        settleTimer = setTimeout(checkUpdatedResult, 120);
      });

      observer.observe(info, { childList: true, characterData: true, subtree: true });
      observer.observe(tbody, { childList: true, characterData: true, subtree: true });

      timeoutId = setTimeout(() => {
        finish({
          status: "timeout",
          infoText: (info.innerText || info.textContent || "").trim()
        });
      }, timeoutMs);

      try {
        input.focus();
        setInputValue(input, query);
      } catch (error) {
        finish({
          status: "input_error",
          infoText: (info.innerText || info.textContent || "").trim(),
          error: String(error && error.message ? error.message : error)
        });
      }
    });
  }

  window.StudentFlowStudentSearch = Object.freeze({
    search,
    readResult
  });
})();