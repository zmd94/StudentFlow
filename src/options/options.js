(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const form = $("#settings-form");
  const status = $("#status");
  const saveButton = $("#save-button");
  const sourceInputs = [...document.querySelectorAll('input[name="sourceType"]')];

  function selectedSource() {
    return sourceInputs.find((input) => input.checked)?.value || "excel";
  }

  function updateSourcePanel() {
    const type = selectedSource();
    $("#excel-source").hidden = type !== "excel";
    $("#sheets-source").hidden = type !== "sheets";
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

  async function loadSettings() {
    if (!chrome.storage?.local) {
      status.textContent = "Chrome Storage tidak tersedia. Semak kebenaran extension.";
      return;
    }
    const saved = await chrome.storage.local.get("studentFlowSettings");
    const settings = saved.studentFlowSettings;
    if (!settings) return;

    sourceInputs.forEach((input) => { input.checked = input.value === settings.sourceType; });
    $("#sheets-url").value = settings.sheetsUrl || "";
    $("#ic-column").value = settings.icColumn || "";
    $("#name-column").value = settings.nameColumn || "";
    $("#target-class").value = settings.targetClass || "";
    updateSourcePanel();
    status.textContent = "Tetapan tersimpan dimuatkan.";
  }

  sourceInputs.forEach((input) => input.addEventListener("change", updateSourcePanel));
  let workbook = null;

  function cellDisplayValue(cell) {
    if (!cell) return "";
    return String(XLSX.utils.format_cell(cell) || "").trim();
  }

  function currentSheet() {
    if (!workbook) return null;
    return workbook.Sheets[$("#worksheet-select").value];
  }

  function inspectWorksheet() {
    const sheet = currentSheet();
    const headerRow = Math.max(1, Number.parseInt($("#header-row").value, 10) || 1);
    const summary = $("#workbook-summary");
    const preview = $("#header-preview");
    if (!sheet || !sheet["!ref"]) {
      summary.textContent = "Helaian ini kosong atau tidak mempunyai julat data.";
      preview.hidden = true;
      return;
    }

    const range = XLSX.utils.decode_range(sheet["!ref"]);
    const rowIndex = headerRow - 1;
    if (rowIndex < range.s.r || rowIndex > range.e.r) {
      summary.textContent = "Baris pengepala berada di luar julat data helaian.";
      preview.hidden = true;
      return;
    }

    const headers = [];
    for (let col = range.s.c; col <= range.e.c; col += 1) {
      const address = XLSX.utils.encode_cell({ r: rowIndex, c: col });
      const title = cellDisplayValue(sheet[address]);
      if (title) headers.push({ title, column: XLSX.utils.encode_col(col) });
    }

    let dataRows = 0;
    for (let row = rowIndex + 1; row <= range.e.r; row += 1) {
      const hasValue = Array.from({ length: range.e.c - range.s.c + 1 }, (_, offset) => {
        const address = XLSX.utils.encode_cell({ r: row, c: range.s.c + offset });
        return cellDisplayValue(sheet[address]) !== "";
      }).some(Boolean);
      if (hasValue) dataRows += 1;
    }

    summary.textContent = headers.length
      ? `Helaian: ${$("#worksheet-select").value} · ${headers.length} lajur dikesan · ${dataRows} baris data`
      : "Tiada tajuk lajur dikesan pada baris pengepala yang dipilih.";

    if (headers.length) {
      const normalizedTitles = headers.map(({ title }) => normalizedHeader(title));
      const icCandidates = ["IC", "NO IC", "NO. IC", "NO KP", "NO. KP", "NOKP", "NO KAD PENGENALAN"];
      const nameCandidates = ["NAMA", "NAMA MURID", "NAMA PENUH", "FULL NAME"];
      if (!$("#ic-column").value.trim()) {
        const match = icCandidates.find((candidate) => normalizedTitles.includes(candidate));
        if (match) $("#ic-column").value = headers.find(({ title }) => normalizedHeader(title) === match).title;
      }
      if (!$("#name-column").value.trim()) {
        const match = nameCandidates.find((candidate) => normalizedTitles.includes(candidate));
        if (match) $("#name-column").value = headers.find(({ title }) => normalizedHeader(title) === match).title;
      }
    }

    preview.hidden = headers.length === 0;
    preview.replaceChildren();
    if (headers.length) {
      const heading = document.createElement("strong");
      heading.textContent = "Tajuk lajur dikesan";
      preview.append(heading);
      const list = document.createElement("div");
      list.className = "header-list";
      headers.forEach(({ title, column }) => {
        const item = document.createElement("span");
        item.textContent = `${column}: ${title}`;
        list.append(item);
      });
      preview.append(list);
    }
  }

  async function readExcelFile(file) {
    workbook = null;
    $("#worksheet-select").disabled = true;
    $("#header-row").disabled = true;
    $("#validate-excel").disabled = true;
    $("#validation-summary").hidden = true;
    $("#worksheet-select").replaceChildren(new Option("Membaca fail...", ""));
    $("#header-preview").hidden = true;
    $("#workbook-summary").textContent = "Sedang membaca fail secara lokal...";
    if (!file) {
        $("#workbook-summary").textContent = "Maklumat helaian dan lajur akan dipaparkan selepas fail dibaca.";
      $("#worksheet-select").replaceChildren(new Option("Pilih fail Excel dahulu", ""));
      return;
    }

    if (!/\.xlsx$/i.test(file.name)) {
      $("#workbook-summary").textContent = "Format fail tidak disokong. Pilih fail .xlsx.";
      return;
    }
    if (typeof XLSX === "undefined") {
      $("#workbook-summary").textContent = "Pustaka Excel tidak berjaya dimuatkan. Muat semula halaman tetapan.";
      return;
    }

    try {
      const bytes = await file.arrayBuffer();
      workbook = XLSX.read(bytes, { type: "array", cellNF: true, cellText: true, cellDates: false });
      if (!workbook.SheetNames.length) throw new Error("Fail tidak mengandungi helaian.");
      const select = $("#worksheet-select");
      select.replaceChildren(...workbook.SheetNames.map((name) => new Option(name, name)));
      select.disabled = false;
      $("#header-row").disabled = false;
      $("#validate-excel").disabled = false;
      $("#header-row").value = "1";
      inspectWorksheet();
    } catch (error) {
      workbook = null;
      $("#workbook-summary").textContent = "Gagal membaca fail Excel: " + (error?.message || "Format fail tidak sah.");
      $("#worksheet-select").replaceChildren(new Option("Fail tidak dapat dibaca", ""));
    }
  }

  $("#excel-file").addEventListener("change", () => {
    readExcelFile($("#excel-file").files[0]);
  });
  $("#worksheet-select").addEventListener("change", inspectWorksheet);
  $("#header-row").addEventListener("change", inspectWorksheet);

  function normalizedHeader(value) {
    return String(value || "").trim().replace(/\s+/g, " ").toLocaleUpperCase();
  }

  function rawCellValue(cell) {
    if (!cell) return "";
    if (cell.t === "s" || cell.t === "str") return String(cell.v ?? "").trim();
    return cellDisplayValue(cell);
  }

  function validateExcelData() {
    const result = $("#validation-summary");
    const sheet = currentSheet();
    const icHeader = normalizedHeader($("#ic-column").value);
    const nameHeader = normalizedHeader($("#name-column").value);
    const headerRow = Math.max(1, Number.parseInt($("#header-row").value, 10) || 1);

    result.hidden = false;
    result.className = "validation-summary error";
    if (!sheet || !sheet["!ref"]) {
      result.textContent = "Pilih fail Excel dan helaian yang mempunyai data terlebih dahulu.";
      return;
    }
    if (!icHeader || !nameHeader || icHeader === nameHeader) {
      result.textContent = "Masukkan dua tajuk lajur yang berbeza: IC dan nama penuh.";
      return;
    }

    const range = XLSX.utils.decode_range(sheet["!ref"]);
    const headerMap = new Map();
    for (let col = range.s.c; col <= range.e.c; col += 1) {
      const address = XLSX.utils.encode_cell({ r: headerRow - 1, c: col });
      const title = normalizedHeader(cellDisplayValue(sheet[address]));
      if (title) {
        if (headerMap.has(title)) {
          result.textContent = `Tajuk lajur "${title}" muncul lebih daripada sekali. Sila betulkan baris pengepala.`;
          return;
        }
        headerMap.set(title, col);
      }
    }

    const icCol = headerMap.get(icHeader);
    const nameCol = headerMap.get(nameHeader);
    if (icCol === undefined || nameCol === undefined) {
      const found = [...headerMap.keys()].join(", ") || "Tiada";
      result.textContent = `Lajur IC atau nama tidak ditemui. Tajuk yang dikesan: ${found}.`;
      return;
    }

    let valid = 0;
    let missingIC = 0;
    let missingName = 0;
    let duplicateIC = 0;
    let blankRows = 0;
    const seenIC = new Set();
    const duplicateSet = new Set();

    for (let row = headerRow; row <= range.e.r; row += 1) {
      const icAddress = XLSX.utils.encode_cell({ r: row, c: icCol });
      const nameAddress = XLSX.utils.encode_cell({ r: row, c: nameCol });
      const icCell = sheet[icAddress];
      const nameCell = sheet[nameAddress];
      const ic = rawCellValue(icCell);
      const name = rawCellValue(nameCell);

      if (!ic && !name) {
        blankRows += 1;
        continue;
      }
      if (!ic) missingIC += 1;
      if (!name) missingName += 1;
      if (ic && name) valid += 1;

      if (ic) {
        const key = ic.replace(/\s+/g, "");
        if (seenIC.has(key) && !duplicateSet.has(key)) {
          duplicateSet.add(key);
          duplicateIC += 1;
        }
        seenIC.add(key);
      }
    }

    const numericIC = [...Array(range.e.r - headerRow + 1)].some((_, offset) => {
      const cell = sheet[XLSX.utils.encode_cell({ r: headerRow + offset, c: icCol })];
      return cell && cell.t === "n" && !cell.z;
    });
    const warnings = [];
    if (numericIC) warnings.push("Sebahagian IC disimpan sebagai nombor tanpa format paparan; sifar di hadapan mungkin telah hilang dalam fail asal.");
    if (duplicateIC) warnings.push(`${duplicateIC} nombor IC berulang dikesan; rekod ini tidak boleh dipilih secara automatik tanpa semakan.`);

    result.className = warnings.length || missingIC || missingName ? "validation-summary warning" : "validation-summary success";
    result.textContent = [
      `Semakan selesai: ${valid} baris mempunyai IC dan nama.`,
      `${missingIC} baris tanpa IC; ${missingName} baris tanpa nama; ${blankRows} baris kosong.`,
      `${duplicateIC} nombor IC berulang.`,
      ...warnings
    ].join(" ");
  }

  $("#validate-excel").addEventListener("click", validateExcelData);
  $("#ic-column").addEventListener("input", () => { $("#validation-summary").hidden = true; });
  $("#name-column").addEventListener("input", () => { $("#validation-summary").hidden = true; });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const sourceType = selectedSource();
    const file = $("#excel-file").files[0];
    const sheetsUrl = $("#sheets-url").value.trim();
    const icColumn = $("#ic-column").value.trim();
    const nameColumn = $("#name-column").value.trim();
    const targetClass = $("#target-class").value.trim();

    if (sourceType === "excel" && !file) {
      status.textContent = "Pilih fail Excel (.xlsx) terlebih dahulu.";
      $("#excel-file").focus();
      return;
    }
    if (sourceType === "excel" && !/\.xlsx$/i.test(file.name)) {
      status.textContent = "Format fail tidak disokong. Pilih fail .xlsx.";
      return;
    }
    if (sourceType === "sheets" && !isGoogleSheetsUrl(sheetsUrl)) {
      status.textContent = "Masukkan URL Google Sheets yang sah.";
      $("#sheets-url").focus();
      return;
    }
    if (!icColumn || !nameColumn || !targetClass) {
      status.textContent = "Lengkapkan pemetaan lajur IC, nama dan kelas sasaran.";
      return;
    }

    const settings = { sourceType, sheetsUrl: sourceType === "sheets" ? sheetsUrl : "", icColumn, nameColumn, targetClass };
    saveButton.disabled = true;
    status.textContent = "Menyimpan tetapan...";
    try {
      await chrome.storage.local.set({ studentFlowSettings: settings });
      status.textContent = "Tetapan berjaya disimpan. Import dan pengesahan data akan diaktifkan dalam langkah seterusnya.";
    } catch (error) {
      status.textContent = "Gagal menyimpan tetapan: " + (error?.message || "Ralat tidak diketahui.");
    } finally {
      saveButton.disabled = false;
    }
  });

  updateSourcePanel();
  loadSettings().catch((error) => {
    status.textContent = "Gagal memuatkan tetapan: " + (error?.message || "Ralat tidak diketahui.");
  });
})();
