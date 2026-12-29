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
  $("#excel-file").addEventListener("change", () => {
    const file = $("#excel-file").files[0];
    $("#file-name").textContent = file ? file.name : "Tiada fail dipilih.";
  });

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
