/* StudentFlow sequential student queue — name-first, optional IC fallback. */
(() => {
  "use strict";

  const ALLOWED_HOST = "moeisins.moe.gov.my";
  if (location.protocol !== "https:" || location.hostname !== ALLOWED_HOST) return;
  if (window.StudentFlowQueue) return;

  let running = false;
  let pauseRequested = false;
  let stopRequested = false;
  let currentIndex = 0;
  let reports = [];
  let paused = false;
  let queueSignature = "";

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function emit(callbacks, type, detail = {}) {
    try { callbacks?.onEvent?.({ type, index: currentIndex, total: reports.length, ...detail }); } catch {}
  }

  async function clearSearch() {
    const selector = '#tblsenarai_wrapper .dt-search input[type="search"]';
    const inputs = Array.from(document.querySelectorAll(selector));
    const input = inputs.length === 1 ? inputs[0] : null;
    const info = document.querySelector("#tblsenarai_info");
    const table = document.querySelector("#tblsenarai");
    const tbody = table?.querySelector("tbody");
    if (!input || !info || !tbody) return { status: "elements_missing" };

    if (!input.value) return { status: "cleared" };

    const beforeInfo = (info.innerText || info.textContent || "").replace(/\s+/g, " ").trim();
    const beforeRows = (tbody.innerText || tbody.textContent || "").replace(/\s+/g, " ").trim();

    return new Promise((resolve) => {
      let done = false;
      let timer = null;
      let observer = null;
      const finish = (status) => {
        if (done) return;
        done = true;
        if (observer) observer.disconnect();
        if (timer !== null) clearTimeout(timer);
        resolve({ status });
      };
      observer = new MutationObserver(() => {
        const infoText = (info.innerText || info.textContent || "").replace(/\s+/g, " ").trim();
        const rowsText = (tbody.innerText || tbody.textContent || "").replace(/\s+/g, " ").trim();
        if (infoText !== beforeInfo || rowsText !== beforeRows) finish("cleared");
      });
      observer.observe(info, { childList: true, characterData: true, subtree: true });
      observer.observe(table, { childList: true, characterData: true, subtree: true });
      timer = setTimeout(() => finish("timeout"), 3000);

      try {
        const proto = Object.getPrototypeOf(input);
        const descriptor = Object.getOwnPropertyDescriptor(proto, "value");
        if (descriptor?.set) descriptor.set.call(input, "");
        else input.value = "";
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
      } catch {
        finish("input_error");
      }
    });
  }

  async function runSearch(record, targetClass, mode) {
    const value = mode === "name" ? record.name : record.ic;
    const searchResult = await window.StudentFlowStudentSearch.search(value);
    if (searchResult.status !== "found") return { searchResult, inspection: null };

    const inspection = window.StudentFlowStudentRow.inspect(record, targetClass, mode);
    return { searchResult, inspection };
  }

  async function processRecord(record, targetClass) {
    if (!window.StudentFlowStudentSearch || !window.StudentFlowStudentRow) {
      return { status: "failed", reason: "workflow_modules_missing" };
    }

    const nameResult = await runSearch(record, targetClass, "name");
    if (nameResult.searchResult.status === "ambiguous") {
      return { status: "ambiguous", reason: "name_search_ambiguous" };
    }
    if (nameResult.searchResult.status === "found") {
      const inspection = nameResult.inspection;
      if (inspection?.status === "ready") {
        return window.StudentFlowStudentRow.stage(inspection);
      }
      if (inspection?.status === "skipped") {
        return { status: "skipped", reason: inspection.reason, displayedClass: inspection.displayedClass };
      }
      if (inspection?.reason !== "identity_mismatch") {
        return { status: "failed", reason: inspection?.reason || "name_result_unverified" };
      }
    } else if (nameResult.searchResult.status !== "not_found") {
      return { status: "failed", reason: "name_search_" + nameResult.searchResult.status };
    }

    const ic = String(record.ic || "").trim();
    if (!ic) return { status: "skipped", reason: "name_not_found_ic_unavailable" };

    const icResult = await runSearch(record, targetClass, "ic");
    if (icResult.searchResult.status === "ambiguous") {
      return { status: "ambiguous", reason: "ic_search_ambiguous" };
    }
    if (icResult.searchResult.status === "not_found") {
      return { status: "not_found", reason: "name_and_ic_not_found" };
    }
    if (icResult.searchResult.status !== "found") {
      return { status: "failed", reason: "ic_search_" + icResult.searchResult.status };
    }

    const inspection = icResult.inspection;
    if (inspection?.status === "ready") return window.StudentFlowStudentRow.stage(inspection);
    if (inspection?.status === "skipped") {
      return { status: "skipped", reason: inspection.reason, displayedClass: inspection.displayedClass };
    }
    return { status: "failed", reason: inspection?.reason || "ic_result_unverified" };
  }

  async function start(records, targetClass, callbacks = {}, options = {}) {
    if (running) return { status: "already_running" };
    if (!Array.isArray(records) || !records.length || !String(targetClass || "").trim()) {
      return { status: "invalid_queue" };
    }

    const signature = JSON.stringify({ targetClass: String(targetClass).trim(), records });
    const resume = options.resume === true;
    if (resume && (!paused || signature !== queueSignature)) return { status: "resume_unavailable", reports: reports.map((item) => ({ ...item })) };
    if (!resume) {
      currentIndex = 0;
      reports = records.map((record) => ({ status: "pending", name: String(record?.name || "") }));
      queueSignature = signature;
    }
    running = true;
    paused = false;
    pauseRequested = false;
    stopRequested = false;
    emit(callbacks, resume ? "resuming" : "started");

    try {
      for (let i = currentIndex; i < records.length; i += 1) {
        currentIndex = i;
        if (stopRequested || pauseRequested) break;

        const record = records[i];
        emit(callbacks, "record_started", { name: String(record?.name || ""), sourceIndex: Number.isInteger(record?._sourceIndex) ? record._sourceIndex : i });
        let outcome;
        try {
          outcome = await processRecord(record, String(targetClass).trim());
        } catch (error) {
          outcome = { status: "failed", reason: String(error?.message || error) };
        }

        reports[i] = { status: outcome.status || "failed", reason: outcome.reason || null };
        if (outcome.displayedClass) reports[i].displayedClass = outcome.displayedClass;
        emit(callbacks, "record_finished", { report: { ...reports[i] }, sourceIndex: Number.isInteger(record?._sourceIndex) ? record._sourceIndex : i });

        const cleared = await clearSearch();
        if (cleared.status !== "cleared") {
          reports[i] = { status: "failed", reason: "search_clear_" + cleared.status };
          emit(callbacks, "record_finished", { report: { ...reports[i] }, sourceIndex: Number.isInteger(record?._sourceIndex) ? record._sourceIndex : i });
          stopRequested = true;
        }
        currentIndex = i + 1;
        if (stopRequested || pauseRequested) break;
        await wait(120);
      }
    } finally {
      running = false;
    }

    const status = stopRequested ? "stopped" : pauseRequested ? "paused" : "finished";
    paused = status === "paused";
    emit(callbacks, status, { reports: reports.map((item) => ({ ...item })) });
    return { status, reports: reports.map((item) => ({ ...item })) };
  }

  function pause() {
    if (!running) return false;
    pauseRequested = true;
    return true;
  }

  function stop() {
    if (!running) return false;
    stopRequested = true;
    pauseRequested = false;
    return true;
  }

  function getState() {
    return {
      running,
      pauseRequested,
      stopRequested,
      paused,
      currentIndex,
      reports: reports.map((item) => ({ ...item }))
    };
  }

  window.StudentFlowQueue = Object.freeze({ start, pause, stop, getState, clearSearch });
})();