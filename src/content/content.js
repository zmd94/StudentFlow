/* StudentFlow page panel — Chrome Desktop prototype. */
(() => {
  "use strict";
  const ALLOWED_HOST = "moeisins.moe.gov.my";
  const ROOT_ID = "studentflow-extension-root";
  if (location.protocol !== "https:" || location.hostname !== ALLOWED_HOST) return;
  if (document.getElementById(ROOT_ID)) return;

  const host = document.createElement("div");
  host.id = ROOT_ID;
  host.setAttribute("data-studentflow-ui", "");
  host.style.cssText = "all:initial;position:fixed;right:12px;bottom:18px;z-index:2147483647;width:min(310px,calc(100vw - 24px));font-family:Inter,Arial,sans-serif;color:#172033";
  document.documentElement.appendChild(host);

  const shadow = host.attachShadow({ mode: "open" });
  const interFontUrl = chrome.runtime.getURL("assets/fonts/Inter[opsz,wght].ttf");
  shadow.innerHTML = [
    "<style>",
    `@font-face{font-family:Inter;src:url("${interFontUrl}") format("truetype");font-style:normal;font-weight:100 900;font-display:swap}` ,
    ":host{all:initial;font-family:Inter,Arial,sans-serif}*{box-sizing:border-box;font-family:Inter,Arial,sans-serif}",
    ".panel{overflow:hidden;border:1px solid #cbd5e1;border-radius:14px;background:#fff;box-shadow:0 8px 28px rgba(15,23,42,.24);color:#172033;font:14px/1.4 Inter,Arial,sans-serif}",
    ".header{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;color:#fff;background:#173b72;font-weight:700;cursor:grab;touch-action:none;user-select:none}",
    ".header:active{cursor:grabbing}.title{font-size:13px;font-weight:700;letter-spacing:.1px}",
    ".body{padding:13px}",
    ".actions{display:none;justify-content:flex-start;margin-top:10px}.actions.visible{display:flex}.status.hidden{display:none}button{min-height:40px;border:0;border-radius:9px;padding:9px 12px;font:600 13px/1 Inter,Arial,sans-serif;cursor:pointer;touch-action:manipulation}",
    "button:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}.pick{flex:1;background:#1769d2;color:#fff}",
    ".header-controls{display:flex;align-items:center;gap:6px}.pick{display:inline-flex;align-items:center;justify-content:center;gap:7px;flex:0 0 auto;width:auto;min-width:0;padding:10px 15px;background:#1769d2;color:#fff}.pick svg{width:16px;height:16px;flex:0 0 16px}.gear{display:grid;place-items:center;width:28px;min-width:28px;min-height:26px;height:26px;padding:0;border-radius:7px;background:rgba(255,255,255,.14);color:#fff;font-family:Arial,sans-serif;font-size:19px;font-weight:400;line-height:1}.min{display:grid;place-items:center;width:26px;min-width:26px;min-height:26px;height:26px;padding:0;border-radius:7px;background:rgba(255,255,255,.14);color:#fff;font-size:18px;font-weight:400;line-height:1}",
    ".status{margin:0;padding:9px 10px;border-radius:8px;background:#f1f5f9;color:#334155;font-size:12px}",
    ".details{display:none;margin-top:10px;padding:10px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px}",
    ".details.visible{display:block}.details strong{display:block;margin-bottom:5px}.details pre{margin:5px 0 0;white-space:pre-wrap;overflow-wrap:anywhere;font:11px/1.45 ui-monospace,monospace;color:#334155}",
    ".mini{display:none;width:52px;height:52px;padding:0;border-radius:50%;background:#173b72;color:#fff;box-shadow:0 5px 18px rgba(15,23,42,.3);font-size:13px;font-weight:700}",
    ".process-panel{display:none;overflow:hidden;border:1px solid #cbd5e1;border-radius:14px;background:#fff;box-shadow:0 8px 28px rgba(15,23,42,.24);color:#172033;font:14px/1.4 Inter,Arial,sans-serif}",
    ".process-panel.visible{display:block}.process-panel .header{cursor:grab}.process-body{padding:15px}.process-topline{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:13px}.class-name{min-width:0;color:#173b72;font-size:12px;font-weight:800;overflow-wrap:anywhere}.ready{display:inline-flex;align-items:center;gap:6px;flex:0 0 auto;padding:5px 9px;border-radius:20px;background:#eaf8ef;color:#18733a;font-size:11px;font-weight:700}.progress-label{margin:0;color:#64748b;font-size:11px;font-weight:650}.progress-count{margin:2px 0 8px;color:#173b72;font-size:30px;font-weight:800;letter-spacing:-1px}.progress-track{height:7px;overflow:hidden;border-radius:8px;background:#e8edf4}.progress-fill{width:0;height:100%;border-radius:8px;background:#1769d2;transition:width .2s}.process-message{min-height:36px;margin:12px 0;color:#475569;font-size:12px}.process-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px}.process-actions button{min-height:39px}.run{background:#1769d2;color:#fff}.pause{background:#e9eef5;color:#334155}.process-actions button:disabled{cursor:not-allowed;opacity:1;background:#e5e7eb;color:#9ca3af;filter:grayscale(1);box-shadow:none}.process-status{margin:11px 0 0;padding:9px 10px;border-radius:8px;background:#f1f5f9;color:#334155;font-size:11px}.close{display:grid;place-items:center;width:26px;min-width:26px;min-height:26px;height:26px;padding:0;border-radius:7px;background:rgba(255,255,255,.14);color:#fff;font-size:18px;font-weight:400;line-height:1}",
    ":host(.hidden) .panel{display:none}:host(.hidden) .mini{display:block}.foot{display:flex;justify-content:space-between;align-items:center;margin-top:10px;color:#64748b;font-size:10px}.version{margin-left:auto;color:#64748b;font-size:10px;font-weight:500}",
    "</style>",
    '<section class="panel" aria-label="StudentFlow" style="display:none">',
    '<div class="header" id="drag-handle"><span class="title">StudentFlow</span><div class="header-controls"><button class="gear" id="settings-button" type="button" aria-label="Buka tetapan" title="Tetapan">⚙</button><button class="min" id="min-button" type="button" aria-label="Minimakan panel" title="Minimakan">−</button></div></div>',
    '<div class="body"><div class="status" id="status" role="status" aria-live="polite">Mod pemilihan aktif. Sentuh satu elemen pada halaman MOEIS.</div>',
    '<div class="details" id="details"><pre id="details-text"></pre></div>',
    '<div class="actions"><button class="pick" id="pick-button" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 5 5"></path></svg>SEMULA</button></div>',
    '<div class="foot"><span class="version">v0.1.0</span></div></div></section>',
    '<button class="mini" id="restore-button" type="button" aria-label="Buka StudentFlow">SF</button>',
    '<section class="process-panel visible" id="process-panel" aria-label="StudentFlow Proses"><div class="header" id="process-drag"><span class="title">StudentFlow</span><div class="header-controls"><button class="gear" id="process-settings" type="button" aria-label="Tetapan" title="Tetapan">⚙</button><button class="min" id="process-min" type="button" aria-label="Minimakan" title="Minimakan">−</button><button class="close" id="process-close" type="button" aria-label="Tutup tetingkap proses" title="Tutup" style="display:none">×</button></div></div><div class="process-body"><div class="process-topline"><span class="class-name" id="process-class">KELAS: —</span><span class="ready unavailable" id="process-readiness" role="status" aria-live="polite">● Menunggu modal</span></div><p class="progress-label">KEMAJUAN PROSES</p><div class="progress-count" id="progress-count">0 / 0</div><div class="progress-track"><div class="progress-fill" id="progress-fill"></div></div><p class="process-message" id="process-message">Menunggu arahan pengguna.</p><div class="process-actions"><button class="run" id="process-run" type="button" disabled>▶ MULA</button><button class="pause" id="process-pause" type="button" disabled>Ⅱ PAUSE</button></div></div></section>'
  ].join("");

  const $ = (selector) => shadow.querySelector(selector);
  const status = $("#status");
  const details = $("#details");
  const detailsText = $("#details-text");
  const processPanel = $("#process-panel");
  const processCount = $("#progress-count");
  const processFill = $("#progress-fill");
  const processMessage = $("#process-message");
  const processStatus = $("#process-message");
  const processClass = $("#process-class");
  const processReadiness = $("#process-readiness");
  const processRun = $("#process-run");
  const processPause = $("#process-pause");
  let savedSession = null;
  let hasValidSession = false;
  let elementPickerEnabled = false;
  let isModalReady = false;
  let isProcessing = false;
  let isReady = false;
  let isComplete = false;
  let pickerActive = false;
  let availabilityTimer = null;

  function isVisible(element) {
    if (!element || !element.isConnected || element.getClientRects().length === 0) return false;
    const style = window.getComputedStyle(element);
    return style.display !== "none" && style.visibility !== "hidden";
  }

  function detectStudentModal() {
    const modal = document.querySelector("#modalTetapanMurid");
    const modalOpen = Boolean(modal && modal.classList.contains("show") && isVisible(modal));
    if (!modalOpen) return { modalOpen: false, tableReady: false };
    const table = modal.querySelector("#tblsenarai");
    const wrapper = modal.querySelector("#tblsenarai_wrapper");
    const info = modal.querySelector("#tblsenarai_info");
    const searchInput = modal.querySelector("#tblsenarai_wrapper .dt-search input[type=\"search\"]");
    const tableReady = Boolean(isVisible(table) && isVisible(wrapper) && isVisible(info) && isVisible(searchInput));
    return { modalOpen: true, tableReady };
  }

  function updateProcessAvailability() {
    const detected = detectStudentModal();
    isModalReady = detected.modalOpen && detected.tableReady;
    isReady = Boolean(isModalReady && hasValidSession);
    if (!hasValidSession) {
      processReadiness.textContent = "● Tiada Dataset";
      processReadiness.className = "ready waiting";
      processMessage.textContent = "Muat naik dan sahkan data murid melalui Tetapan StudentFlow.";
    } else if (!detected.modalOpen) {
      processReadiness.textContent = "● Menunggu modal";
      processReadiness.className = "ready unavailable";
      processMessage.textContent = "Buka modal TETAPAN MURID untuk mengaktifkan proses.";
      if (isProcessing) {
        window.StudentFlowQueue?.stop();
        isProcessing = false;
        processMessage.textContent = "Modal TETAPAN MURID ditutup. Proses dihentikan dengan selamat.";
      }
    } else if (!detected.tableReady) {
      processReadiness.textContent = "● Mengesan jadual";
      processReadiness.className = "ready waiting";
      processMessage.textContent = "Modal dikesan. Menunggu jadual dan maklumat carian murid...";
    } else if (!hasValidSession) {
      processReadiness.textContent = "● Data belum sedia";
      processReadiness.className = "ready waiting";
      processMessage.textContent = "Jadual MOEIS dikesan, tetapi tiada dataset sesi tersimpan yang sah. Buka TETAPAN dan muatkan serta semak sumber data.";
    } else {
      processReadiness.textContent = "● Sedia";
      processReadiness.className = "ready";
      processMessage.textContent = "Data sesi tersimpan disahkan. Modal dan jadual MOEIS dikesan.";
    }
    // Both controls are available only while the readiness badge is exactly "Sedia".
    processRun.disabled = !(isReady && !isProcessing && !isComplete);
    processPause.disabled = !(isReady && isProcessing);
    if (isComplete) {
      processRun.textContent = "✓ SELESAI";
      processPause.disabled = true;
    }
  }

  function isValidStoredSession(settings, session) {
    if (!settings || !session) return false;
    const targetClass = typeof settings.targetClass === "string" ? settings.targetClass.trim() : "";
    if (!targetClass || settings.dataValidated !== true) return false;
    if (session.ready !== true || session.targetClass !== targetClass) return false;
    if (!Array.isArray(session.records) || session.records.length === 0) return false;
    if (settings.recordCount !== session.records.length) return false;
    return session.records.every((record) =>
      record &&
      typeof record.name === "string" &&
      record.name.trim().length > 0 &&
      typeof record.ic === "string" &&
      (record.bil === undefined || typeof record.bil === "string")
    );
  }

  async function refreshStartAvailability() {
    try {
      const saved = await chrome.storage.local.get(["studentFlowSettings", "studentFlowSession", "studentFlowElementPickerEnabled"]);
      const settings = saved.studentFlowSettings;
      const session = saved.studentFlowSession;
      elementPickerEnabled = saved.studentFlowElementPickerEnabled === true;
      $("#process-close").style.display = elementPickerEnabled ? "" : "none";
      hasValidSession = isValidStoredSession(settings, session);
      savedSession = hasValidSession ? session : null;
      const remaining = hasValidSession ? session.records.filter((record) => record.status !== "DIJUMPAI").length : 0;
      isComplete = Boolean(hasValidSession && remaining === 0);
      processCount.textContent = isComplete ? "0 / 0" : `${remaining} / ${remaining}`;
      processFill.style.width = isComplete ? "100%" : "0%";
      processRun.textContent = isComplete ? "✓ SELESAI" : (hasValidSession && session.records.some((record) => record.status === "BELUM DIJUMPAI" || record.status === "DIJUMPAI") ? "↻ ULANG" : "▶ MULA");
      processClass.textContent = `KELAS: ${hasValidSession ? settings.targetClass.trim() : "—"}`;
      processPanel.classList.add("visible");
      processPanel.style.display = elementPickerEnabled ? "none" : "";
      $(".panel").style.display = elementPickerEnabled ? "" : "none";
      host.classList.remove("hidden");
      host.style.width = "min(310px,calc(100vw - 24px))";
      if (elementPickerEnabled) activateElementPicker();
      else if (window.StudentFlowElementPicker) window.StudentFlowElementPicker.stop();
      updateProcessAvailability();
    } catch {
      hasValidSession = false;
      savedSession = null;
      updateProcessAvailability();
      status.textContent = "Status tetapan tidak dapat dibaca. Buka semula Tetapan StudentFlow.";
    }
  }

  function scheduleAvailabilityRefresh(records) {
    if (records && records.length && records.every((record) => host.contains(record.target))) return;
    if (availabilityTimer !== null) window.clearTimeout(availabilityTimer);
    availabilityTimer = window.setTimeout(() => {
      availabilityTimer = null;
      updateProcessAvailability();
    }, 100);
  }

  const modalObserver = new MutationObserver(scheduleAvailabilityRefresh);
  modalObserver.observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["class", "style", "hidden", "aria-hidden"]
  });

  refreshStartAvailability();
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === "local" && (
      changes.studentFlowSettings ||
      changes.studentFlowElementPickerEnabled ||
      (changes.studentFlowSession && !isProcessing)
    )) refreshStartAvailability();
  });


  function closeProcessPanel() {
    processPanel.classList.add("visible");
    processPanel.style.display = elementPickerEnabled ? "none" : "";
    $(".panel").style.display = elementPickerEnabled ? "" : "none";
    if (elementPickerEnabled) activateElementPicker();
  }
  $("#process-close").addEventListener("click", closeProcessPanel);
  $("#process-min").addEventListener("click", () => {
    processPanel.style.display = "none";
    const mini = $("#restore-button");
    mini.style.display = "block";
  });
  $("#process-settings").addEventListener("click", () => {
    chrome.runtime.sendMessage({ type: "STUDENTFLOW_OPEN_OPTIONS" }, (response) => {
      if (chrome.runtime.lastError || !response?.ok) processMessage.textContent = "Status: Tetapan tidak dapat dibuka. Cuba semula.";
    });
  });
  let queuePaused = false;
  let activeQueueRecords = null;
  let persistenceChain = Promise.resolve();

  function remainingRecords() {
    return (savedSession?.records || []).filter((record) => record.status !== "DIJUMPAI");
  }

  async function persistSession() {
    if (!savedSession) return;
    const snapshot = {
      ...savedSession,
      records: savedSession.records.map((record) => ({ ...record }))
    };
    persistenceChain = persistenceChain.catch(() => {}).then(() => chrome.storage.local.set({ studentFlowSession: snapshot }));
    await persistenceChain;
  }

  function updateProgress(remaining, runTotal, processed) {
    if (remaining === 0) {
      processCount.textContent = "0 / 0";
      processFill.style.width = "100%";
      isComplete = true;
      processRun.textContent = "✓ SELESAI";
      processRun.disabled = true;
      processPause.disabled = true;
      return;
    }
    isComplete = false;
    processCount.textContent = `${remaining} / ${runTotal}`;
    processFill.style.width = `${Math.round((processed / Math.max(1, runTotal)) * 100)}%`;
  }

  processRun.addEventListener("click", async () => {
    updateProcessAvailability();
    if (!isReady || processRun.disabled || !savedSession?.records?.length) return;
    const resuming = queuePaused;
    if (!window.StudentFlowQueue) {
      processMessage.textContent = "Enjin Queue tidak tersedia. Reload extension dan halaman MOEIS.";
      return;
    }

    if (!resuming) {
      const pending = remainingRecords();
      if (!pending.length) {
        isComplete = true;
        processCount.textContent = "0 / 0";
        processRun.textContent = "✓ SELESAI";
        processRun.disabled = true;
        processPause.disabled = true;
        return;
      }
      activeQueueRecords = pending.map((record) => ({
        ...record,
        _sourceIndex: savedSession.records.indexOf(record)
      }));
    }
    if (!activeQueueRecords?.length) {
      queuePaused = false;
      processMessage.textContent = "Tiada rekod belum dijumpai untuk diproses.";
      await refreshStartAvailability();
      return;
    }

    isProcessing = true;
    processRun.disabled = true;
    processPause.disabled = false;
    const runTotal = activeQueueRecords.length;
    let processed = resuming ? window.StudentFlowQueue.getState().currentIndex : 0;
    const initialRemaining = remainingRecords().length;
    processCount.textContent = `${initialRemaining} / ${runTotal}`;
    processFill.style.width = resuming ? `${Math.round((processed / Math.max(1, runTotal)) * 100)}%` : "0%";
    processMessage.textContent = resuming ? "Menyambung pemprosesan..." : "Memulakan carian murid yang belum dijumpai...";
    persistenceChain = Promise.resolve();

    try {
      const result = await window.StudentFlowQueue.start(
        activeQueueRecords,
        savedSession.targetClass,
        {
          onEvent(event) {
            if (event.type === "record_started") {
              processMessage.textContent = `Memproses ${event.index + 1} daripada ${runTotal}: ${event.name || "Murid"}`;
            } else if (event.type === "record_finished") {
              processed = Math.max(processed, event.index + 1);
              const sourceIndex = event.sourceIndex;
              const report = event.report || {};
              if (Number.isInteger(sourceIndex) && savedSession.records[sourceIndex]) {
                savedSession.records[sourceIndex].status = report.status === "staged" || (report.status === "skipped" && report.reason === "class_mismatch") ? "DIJUMPAI" : "BELUM DIJUMPAI";
                void persistSession().catch((error) => {
                  processMessage.textContent = "Amaran: status gagal disimpan. " + String(error?.message || error);
                });
              }
              const remaining = remainingRecords().length;
              updateProgress(remaining, runTotal, processed);
              processMessage.textContent = report.status === "staged"
                ? `Rekod ${event.index + 1}: murid berjaya dijumpai dan disahkan.`
                : `Rekod ${event.index + 1}: ${report.status || "failed"}${report.reason ? " — " + report.reason : ""}`;
            }
          }
        },
        { resume: resuming }
      );

      await persistenceChain;
      if (result.status === "finished") {
        queuePaused = false;
        activeQueueRecords = null;
        const remaining = remainingRecords().length;
        updateProgress(remaining, runTotal, runTotal);
        if (remaining === 0) {
          processMessage.textContent = "Selesai. Semua murid berjaya dijumpai sepadan. Semak pilihan sebelum tekan TETAPAN KELAS.";
        } else {
          processRun.textContent = "↻ ULANG";
          processMessage.textContent = `Carian selesai. ${remaining} murid masih belum dijumpai. Tekan ULANG untuk cuba semula.`;
        }
      } else if (result.status === "paused") {
        queuePaused = true;
        processRun.textContent = "▶ SAMBUNG";
        processMessage.textContent = "Dijeda selepas rekod semasa. Tekan SAMBUNG untuk meneruskan.";
      } else {
        queuePaused = false;
        activeQueueRecords = null;
        processRun.textContent = "↻ ULANG";
        processMessage.textContent = "Proses dihentikan. Rekod yang belum dijumpai boleh dicuba semula dengan ULANG.";
      }
    } catch (error) {
      processMessage.textContent = `Proses tergendala: ${String(error?.message || error)}`;
      queuePaused = false;
      activeQueueRecords = null;
    } finally {
      isProcessing = false;
      processPause.disabled = true;
      if (isComplete) {
        processRun.textContent = "✓ SELESAI";
        processRun.disabled = true;
      } else {
        processRun.disabled = !isReady;
        if (!queuePaused && activeQueueRecords === null) processRun.textContent = "↻ ULANG";
      }
      updateProcessAvailability();
    }
  });

  processPause.addEventListener("click", () => {
    if (!isProcessing) return;
    const requested = window.StudentFlowQueue?.pause();
    if (requested) {
      processPause.disabled = true;
      processMessage.textContent = "Permintaan PAUSE diterima. Menyelesaikan rekod semasa...";
    }
  });

  function activateElementPicker() {
    if (!elementPickerEnabled) {
      if (window.StudentFlowElementPicker) window.StudentFlowElementPicker.stop();
      return;
    }
    if (!window.StudentFlowElementPicker) {
      status.classList.remove("hidden");
      status.textContent = "Element Picker tidak berjaya dimuatkan.";
      $(".actions").classList.remove("visible");
      return;
    }
    details.classList.remove("visible");
    $(".actions").classList.remove("visible");
    status.classList.remove("hidden");
    status.textContent = "Mod pemilihan aktif. Sentuh satu elemen pada halaman MOEIS.";
    pickerActive = true;
    window.StudentFlowElementPicker.start({
      excludeRoot: host,
      onSelect(info) {
        const summary = {
          jenis: info.elementType,
          tag: info.tag,
          label: info.label,
          atribut: info.attributes,
          selector: info.selector,
          konteksBaris: info.rowContext
        };
        pickerActive = false;
        detailsText.textContent = JSON.stringify(summary, null, 2);
        details.classList.add("visible");
        status.classList.add("hidden");
        $(".actions").classList.add("visible");
      }
    });
  }

  $("#pick-button").addEventListener("click", activateElementPicker);

  $("#settings-button").addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    status.textContent = "Membuka tetapan StudentFlow...";
    chrome.runtime.sendMessage({ type: "STUDENTFLOW_OPEN_OPTIONS" }, (response) => {
      if (chrome.runtime.lastError || !response?.ok) {
        status.textContent = "Tetapan tidak dapat dibuka. Reload extension di chrome://extensions dan cuba lagi.";
      }
    });
  });
  $("#min-button").addEventListener("click", () => {
    host.classList.add("hidden");
    host.style.width = "52px";
  });

  let drag = null;
  let suppressRestoreClick = false;
  function startDrag(event, handle, isMini = false) {
    if (!isMini && event.target.closest("button")) return;
    const rect = host.getBoundingClientRect();
    drag = {
      pointerId: event.pointerId,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
      startX: event.clientX,
      startY: event.clientY,
      isMini,
      moved: false
    };
    if (isMini) suppressRestoreClick = false;
    handle.setPointerCapture(event.pointerId);
    host.style.left = rect.left + "px";
    host.style.top = rect.top + "px";
    host.style.right = "auto";
    host.style.bottom = "auto";
  }

  function moveDrag(event) {
    if (!drag || event.pointerId !== drag.pointerId) return;
    if (Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 4) {
      drag.moved = true;
      if (drag.isMini) suppressRestoreClick = true;
    }
    const maxLeft = Math.max(0, window.innerWidth - host.offsetWidth);
    const maxTop = Math.max(0, window.innerHeight - host.offsetHeight);
    host.style.left = Math.min(maxLeft, Math.max(0, event.clientX - drag.offsetX)) + "px";
    host.style.top = Math.min(maxTop, Math.max(0, event.clientY - drag.offsetY)) + "px";
  }

  function endDrag(event) {
    if (drag && event.pointerId === drag.pointerId) drag = null;
  }

  const dragHandle = $("#drag-handle");
  const miniHandle = $("#restore-button");
  const processDrag = $("#process-drag");
  for (const handle of [dragHandle, miniHandle, processDrag]) {
    handle.addEventListener("pointerdown", (event) => startDrag(event, handle, handle === miniHandle));
    handle.addEventListener("pointermove", moveDrag);
    handle.addEventListener("pointerup", endDrag);
    handle.addEventListener("pointercancel", endDrag);
  }

  miniHandle.addEventListener("click", async () => {
    if (suppressRestoreClick) { suppressRestoreClick = false; return; }
    try {
      const saved = await chrome.storage.local.get("studentFlowElementPickerEnabled");
      elementPickerEnabled = saved.studentFlowElementPickerEnabled === true;
    } catch {
      elementPickerEnabled = false;
    }
    miniHandle.style.display = "none";
    host.classList.remove("hidden");
    host.style.width = "min(310px,calc(100vw - 24px))";
    processPanel.classList.add("visible");
    processPanel.style.display = elementPickerEnabled ? "none" : "block";
    $(".panel").style.display = elementPickerEnabled ? "block" : "none";
    $("#process-close").style.display = elementPickerEnabled ? "" : "none";
    if (elementPickerEnabled) activateElementPicker();
    else if (window.StudentFlowElementPicker) window.StudentFlowElementPicker.stop();
  });

  window.addEventListener("resize", () => {
    if (!host.isConnected || host.classList.contains("hidden")) return;
    const rect = host.getBoundingClientRect();
    if (host.style.left) {
      host.style.left = Math.min(Math.max(0, rect.left), Math.max(0, window.innerWidth - rect.width)) + "px";
      host.style.top = Math.min(Math.max(0, rect.top), Math.max(0, window.innerHeight - rect.height)) + "px";
    }
  });
  window.addEventListener("pagehide", () => {
    if (window.StudentFlowElementPicker) window.StudentFlowElementPicker.stop();
    host.remove();
  }, { once: true });
})();