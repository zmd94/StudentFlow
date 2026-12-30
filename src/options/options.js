(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const form = $("#settings-form");
  const status = $("#status");
  const saveButton = $("#save-button");
  const elementPickerToggle = $("#element-picker-enabled");
  const sourceInputs = [...document.querySelectorAll('input[name="sourceType"]')];
  let workbook = null;
  let validatedRecords = null;
  let currentSourceLabel = "";
  let savedSettings = null;
  let savedSession = null;

  function selectedSource() {
    return sourceInputs.find((input) => input.checked)?.value || "excel";
  }

  function updateSourcePanel() {
    const type = selectedSource();
    $("#excel-source").hidden = type !== "excel";
    $("#sheets-source").hidden = type !== "sheets";
    // Changing the source tab alone must not discard the current validated preview.
    // A new file or sheet load will reset validation when its data is actually loaded.
    $("#source-details").hidden = true;
  }

  function resetValidation() {
    validatedRecords = null;
    $("#preview-section").hidden = true;
    $("#validation-summary").hidden = true;
    $("#validate-data").disabled = true;
  }

  function isGoogleSheetsUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" &&
        url.hostname === "docs.google.com" &&
        /^\/spreadsheets\/d\/[a-zA-Z0-9-_]+/.test(url.pathname);
    } catch {
      return false;
    }
  }

  function getGoogleSheetExportUrl(value) {
    const url = new URL(value);
    const match = url.pathname.match(/^\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
    if (!match) throw new Error("URL Google Sheets tidak sah.");
    return `https://docs.google.com/spreadsheets/d/${match[1]}/export?format=xlsx`;
  }

  function cellText(cell) {
    if (!cell) return "";
    return String(XLSX.utils.format_cell(cell) || "").trim();
  }

  function currentSheet() {
    return workbook?.Sheets[$("#worksheet-select").value] || null;
  }

  function showWorkbook(nextWorkbook, label) {
    workbook = nextWorkbook;
    currentSourceLabel = label;
    if (!workbook.SheetNames.length) throw new Error("Fail tidak mengandungi helaian.");
    const select = $("#worksheet-select");
    select.replaceChildren(...workbook.SheetNames.map((name) => new Option(name, name)));
    select.disabled = false;
    $("#source-details").hidden = false;
    inspectWorksheet();
    $("#validate-data").disabled = false;
  }

  function inspectWorksheet() {
    resetValidation();
    const sheet = currentSheet();
    if (!sheet || !sheet["!ref"]) {
      $("#workbook-summary").textContent = "Helaian ini kosong atau tidak mempunyai data.";
      $("#validate-data").disabled = true;
      return;
    }
    const range = XLSX.utils.decode_range(sheet["!ref"]);
    const headers = [];
    for (let col = range.s.c; col <= range.e.c; col += 1) {
      const title = cellText(sheet[XLSX.utils.encode_cell({ r: 0, c: col })]);
      if (title) headers.push(`${XLSX.utils.encode_col(col)}: ${title}`);
    }
    let dataRows = 0;
    for (let row = 1; row <= range.e.r; row += 1) {
      let hasValue = false;
      for (let col = range.s.c; col <= range.e.c; col += 1) {
        if (cellText(sheet[XLSX.utils.encode_cell({ r: row, c: col })])) hasValue = true;
      }
      if (hasValue) dataRows += 1;
    }
    $("#workbook-summary").textContent = `Helaian: ${$("#worksheet-select").value} · ${headers.length} lajur dikesan · ${dataRows} baris data\n${headers.join("  |  ")}`;
    $("#validate-data").disabled = false;
  }

  async function readExcelFile(file) {
    workbook = null;
    resetValidation();
    $("#source-details").hidden = true;
    if (!file) return;
    if (!/\.xlsx$/i.test(file.name)) {
      status.textContent = "Format fail tidak disokong. Pilih fail .xlsx.";
      return;
    }
    try {
      const bytes = await file.arrayBuffer();
      const parsed = XLSX.read(bytes, { type: "array", cellNF: true, cellText: true, cellDates: false });
      showWorkbook(parsed, file.name);
      status.textContent = "Fail Excel berjaya dibaca secara lokal.";
    } catch (error) {
      status.textContent = "Gagal membaca fail Excel: " + (error?.message || "Format fail tidak sah.");
    }
  }

  async function loadGoogleSheets() {
    const url = $("#sheets-url").value.trim();
    if (!isGoogleSheetsUrl(url)) {
      status.textContent = "Masukkan URL Google Sheets yang sah.";
      return;
    }
    const button = $("#load-sheets");
    button.disabled = true;
    button.textContent = "SEDANG MEMUATKAN...";
    resetValidation();
    $("#source-details").hidden = true;
    try {
      const response = await fetch(getGoogleSheetExportUrl(url), { credentials: "omit" });
      if (!response.ok) throw new Error(`Google Sheets tidak dapat dimuatkan (HTTP ${response.status}). Semak perkongsian Viewer.`);
      const bytes = await response.arrayBuffer();
      const parsed = XLSX.read(bytes, { type: "array", cellNF: true, cellText: true, cellDates: false });
      showWorkbook(parsed, "Google Sheets");
      status.textContent = "Google Sheets berjaya dimuatkan.";
    } catch (error) {
      status.textContent = error?.message || "Gagal memuatkan Google Sheets.";
    } finally {
      button.disabled = false;
      button.textContent = "MUATKAN GOOGLE SHEETS";
    }
  }

  function validateData() {
    const result = $("#validation-summary");
    const sheet = currentSheet();
    result.hidden = false;
    result.className = "validation-summary error";
    resetPreviewOnly();
    if (!sheet || !sheet["!ref"]) {
      result.textContent = "Pilih helaian yang mempunyai data terlebih dahulu.";
      return;
    }
    const range = XLSX.utils.decode_range(sheet["!ref"]);
    const headerMap = new Map();
    for (let col = range.s.c; col <= range.e.c; col += 1) {
      const title = cellText(sheet[XLSX.utils.encode_cell({ r: 0, c: col })]).replace(/\s+/g, " ").toUpperCase();
      if (!title) continue;
      if (headerMap.has(title)) {
        result.textContent = `Tajuk lajur "${title}" berulang. Sila betulkan pengepala.`;
        return;
      }
      headerMap.set(title, col);
    }
    if (!headerMap.has("NAMA")) {
      result.textContent = 'Format pengepala tidak sah. Pengepala wajib ialah "NAMA". "IC" dan "BIL" adalah pilihan.';
      return;
    }
    const nameCol = headerMap.get("NAMA");
    const icCol = headerMap.has("IC") ? headerMap.get("IC") : null;
    const bilCol = headerMap.has("BIL") ? headerMap.get("BIL") : null;
    const records = [];
    let missingName = 0;
    let blankRows = 0;
    let missingIC = 0;
    const seenIC = new Set();
    const duplicateIC = new Set();

    for (let row = 1; row <= range.e.r; row += 1) {
      const name = cellText(sheet[XLSX.utils.encode_cell({ r: row, c: nameCol })]);
      const icCell = icCol === null ? null : sheet[XLSX.utils.encode_cell({ r: row, c: icCol })];
      const ic = cellText(icCell);
      const bil = bilCol === null ? String(records.length + 1) : cellText(sheet[XLSX.utils.encode_cell({ r: row, c: bilCol })]);
      if (!name && !ic && !bil) {
        blankRows += 1;
        continue;
      }
      if (!name) {
        missingName += 1;
        continue;
      }
      if (!ic) missingIC += 1;
      if (ic) {
        const key = ic.replace(/\s+/g, "");
        if (seenIC.has(key)) duplicateIC.add(key);
        seenIC.add(key);
      }
      records.push({ bil: bil || String(records.length + 1), name, ic, status: "BELUM BERMULA" });
    }

    if (missingName > 0) {
      result.textContent = `Semakan gagal: ${missingName} baris mempunyai IC/BIL atau kandungan lain tetapi tiada NAMA. Lengkapkan nama sebelum meneruskan.`;
      return;
    }
    if (records.length === 0) {
      result.textContent = "Semakan gagal: tiada rekod murid ditemui.";
      return;
    }
    if (duplicateIC.size) {
      result.className = "validation-summary warning";
    } else {
      result.className = "validation-summary success";
    }
    validatedRecords = records;
    result.textContent = `Semakan lulus: ${records.length} rekod murid. ${missingIC} tanpa IC (akan menggunakan carian nama); ${blankRows} baris kosong; ${duplicateIC.size} IC berulang.`;
    renderPreview(records);
  }

  function resetPreviewOnly() {
    validatedRecords = null;
    $("#preview-section").hidden = true;
    $("#preview-table tbody").replaceChildren();
  }

  function renderPreview(records) {
    const body = $("#preview-table tbody");
    body.replaceChildren();
    records.forEach((record, index) => {
      const tr = document.createElement("tr");
      [record.bil || String(index + 1), record.name, record.ic || "—", record.status || "BELUM BERMULA"].forEach((value, columnIndex) => {
        const td = document.createElement("td");
        td.textContent = value;
        if (columnIndex === 3) td.className = "student-status " + (value === "DIJUMPAI" ? "found" : value === "BELUM DIJUMPAI" ? "missing" : "pending");
        tr.append(td);
      });
      body.append(tr);
    });
    $("#preview-section").hidden = false;
  }

  async function loadSettings() {
    const saved = await chrome.storage.local.get(["studentFlowSettings", "studentFlowSession"]);
    savedSettings = saved.studentFlowSettings || null;
    savedSession = saved.studentFlowSession || null;
    elementPickerToggle.checked = saved.studentFlowElementPickerEnabled === true;

    if (savedSettings) {
      $("#target-class").value = savedSettings.targetClass || "";
      const source = sourceInputs.find((input) => input.value === savedSettings.sourceType);
      if (source) source.checked = true;
      const type = selectedSource();
      $("#excel-source").hidden = type !== "excel";
      $("#sheets-source").hidden = type !== "sheets";
    }

    const sessionMatchesSettings = Boolean(
      savedSession?.ready &&
      Array.isArray(savedSession.records) &&
      savedSession.records.length > 0 &&
      savedSettings?.targetClass &&
      savedSession.targetClass === savedSettings.targetClass
    );

    if (sessionMatchesSettings) {
      validatedRecords = savedSession.records.map((record) => ({ ...record, status: record.status || "BELUM BERMULA" }));
      currentSourceLabel = savedSettings.sourceLabel || "";
      renderPreview(validatedRecords);
      const foundCount = validatedRecords.filter((record) => record.status === "DIJUMPAI").length;
      const pendingCount = validatedRecords.length - foundCount;
      const savedDate = savedSession.savedAt
        ? new Date(savedSession.savedAt).toLocaleString("ms-MY")
        : "tarikh tidak direkodkan";
      const summary = $("#validation-summary");
      summary.hidden = false;
      summary.className = "validation-summary success";
      summary.textContent = `Data sesi tersimpan: ${validatedRecords.length} murid · ${foundCount} dijumpai · ${pendingCount} belum dijumpai/bermula. Disimpan pada ${savedDate}.`;
      status.textContent = "Data murid dan nama kelas daripada sesi terdahulu berjaya dimuatkan.";
    } else if (savedSettings) {
      status.textContent = "Nama kelas tersimpan dimuatkan. Tiada dataset sesi yang sah; muatkan dan semak sumber data untuk memulakan sesi baharu.";
    }
  }

  elementPickerToggle.addEventListener("change", async () => {
    try {
      await chrome.storage.local.set({ studentFlowElementPickerEnabled: elementPickerToggle.checked });
      status.textContent = elementPickerToggle.checked
        ? "Element Picker diaktifkan."
        : "Element Picker dinyahaktifkan.";
    } catch (error) {
      elementPickerToggle.checked = !elementPickerToggle.checked;
      status.textContent = "Tetapan Element Picker gagal disimpan: " + (error?.message || "Ralat tidak diketahui.");
    }
  });

  sourceInputs.forEach((input) => input.addEventListener("change", updateSourcePanel));
  $("#excel-file").addEventListener("change", () => readExcelFile($("#excel-file").files[0]));
  $("#worksheet-select").addEventListener("change", inspectWorksheet);
  $("#load-sheets").addEventListener("click", loadGoogleSheets);
  $("#validate-data").addEventListener("click", validateData);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const targetClass = $("#target-class").value.trim();
    if (!validatedRecords?.length) {
      status.textContent = "Muatkan dan luluskan semakan data terlebih dahulu.";
      return;
    }
    if (!targetClass) {
      status.textContent = "Masukkan nama kelas sebelum menyimpan tetapan.";
      $("#target-class").focus();
      return;
    }
    saveButton.disabled = true;
    status.textContent = "Menyimpan tetapan dan data sesi...";
    try {
      const settings = {
        sourceType: workbook ? selectedSource() : (savedSettings?.sourceType || selectedSource()),
        targetClass,
        worksheet: workbook ? $("#worksheet-select").value : (savedSettings?.worksheet || ""),
        sourceLabel: currentSourceLabel || savedSettings?.sourceLabel || "",
        dataValidated: true,
        recordCount: validatedRecords.length
      };
      const nextSession = {
        records: validatedRecords,
        targetClass,
        ready: true,
        savedAt: savedSession?.records === validatedRecords ? savedSession.savedAt : Date.now()
      };
      await chrome.storage.local.set({
        studentFlowSettings: settings,
        studentFlowSession: nextSession
      });
      savedSettings = settings;
      savedSession = nextSession;
      status.textContent = `Tetapan disimpan. ${validatedRecords.length} rekod murid sedia untuk digunakan.`;
    } catch (error) {
      status.textContent = "Gagal menyimpan tetapan: " + (error?.message || "Ralat tidak diketahui.");
    } finally {
      saveButton.disabled = false;
    }
  });

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local" || !changes.studentFlowSession || !validatedRecords) return;
    const nextSession = changes.studentFlowSession.newValue;
    if (!nextSession?.ready || !Array.isArray(nextSession.records) || nextSession.records.length !== validatedRecords.length) return;
    validatedRecords = nextSession.records.map((record) => ({ ...record, status: record.status || "BELUM BERMULA" }));
    savedSession = nextSession;
    renderPreview(validatedRecords);
    const foundCount = validatedRecords.filter((record) => record.status === "DIJUMPAI").length;
    const pendingCount = validatedRecords.length - foundCount;
    const summary = $("#validation-summary");
    summary.hidden = false;
    summary.className = "validation-summary success";
    summary.textContent = `Status dikemaskini: ${foundCount} dijumpai · ${pendingCount} belum dijumpai/bermula daripada ${validatedRecords.length} murid.`;
  });

  updateSourcePanel();
  loadSettings().catch((error) => {
    status.textContent = "Gagal memuatkan tetapan: " + (error?.message || "Ralat tidak diketahui.");
  });
})();