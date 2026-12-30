/* StudentFlow MOEIS row verification and checkbox staging. */
(() => {
  "use strict";

  const ALLOWED_HOST = "moeisins.moe.gov.my";
  const TABLE_SELECTOR = "#tblsenarai";
  const INFO_SELECTOR = "#tblsenarai_info";
  const IC_CELL_INDEX = 4;
  const CLASS_CELL_INDEX = 5;

  if (location.protocol !== "https:" || location.hostname !== ALLOWED_HOST) return;
  if (window.StudentFlowStudentRow) return;

  const clean = (value) => String(value ?? "").replace(/\s+/g, " ").trim();
  const comparable = (value) => clean(value).toLocaleUpperCase("ms-MY");
  const digits = (value) => String(value ?? "").replace(/[^0-9]/g, "");

  function headerIndexes(table) {
    const headers = Array.from(table.querySelectorAll("thead tr:last-child th"));
    const labels = headers.map((cell) => comparable(cell.innerText || cell.textContent));
    const nameIndex = labels.findIndex((label) => /(^|\b)NAMA(\b|$)/.test(label));
    return { nameIndex };
  }

  function getClassName(row) {
    const cell = row.cells[CLASS_CELL_INDEX];
    if (!cell) return "";

    // MOEIS uses Select2, backed by a real <select>. Read only its selected option.
    // Fail closed if the native value or Select2 display is missing or inconsistent.
    const select = cell.querySelector("select.select2.kelasbaru");
    if (!select || select.selectedIndex < 0) return "";

    const option = select.options[select.selectedIndex];
    const selectedText = clean(option?.textContent);
    const displayedText = clean(cell.querySelector(".select2-selection__rendered")?.textContent);

    if (!selectedText || !displayedText || comparable(selectedText) !== comparable(displayedText)) {
      return "";
    }

    return selectedText;
  }

  function inspect(record, targetClass) {
    const info = document.querySelector(INFO_SELECTOR);
    const table = document.querySelector(TABLE_SELECTOR);
    if (!info || !table) return { status: "unverified", reason: "table_or_info_missing" };

    const result = window.StudentFlowStudentSearch?.readResult(info.innerText || info.textContent);
    if (!result || result.status !== "found") {
      return { status: result?.status || "unverified", reason: "result_not_unique", result };
    }

    const rows = Array.from(table.querySelectorAll("tbody tr"))
      .filter((row) => row.getClientRects().length > 0 && row.cells.length > CLASS_CELL_INDEX);
    if (rows.length !== 1) {
      return { status: "unverified", reason: "visible_row_count_not_one", count: rows.length };
    }

    const row = rows[0];
    const indexes = headerIndexes(table);
    const sourceIC = digits(record?.ic);
    const sourceName = comparable(record?.name);
    const rowIC = digits(row.cells[IC_CELL_INDEX]?.innerText || row.cells[IC_CELL_INDEX]?.textContent);
    const rowName = indexes.nameIndex >= 0
      ? comparable(row.cells[indexes.nameIndex]?.innerText || row.cells[indexes.nameIndex]?.textContent)
      : "";

    let identityMatched = false;
    if (sourceIC) {
      identityMatched = Boolean(rowIC && rowIC === sourceIC);
    } else if (sourceName && rowName) {
      identityMatched = rowName === sourceName;
    } else {
      return { status: "unverified", reason: "identity_column_unavailable" };
    }

    if (!identityMatched) {
      return { status: "unverified", reason: "identity_mismatch" };
    }

    const displayedClass = getClassName(row);
    if (!displayedClass) {
      return { status: "unverified", reason: "class_value_unavailable" };
    }
    if (comparable(displayedClass) !== comparable(targetClass)) {
      return { status: "skipped", reason: "class_mismatch", displayedClass };
    }

    const checkbox = row.querySelector('input[type="checkbox"]');
    if (!checkbox) return { status: "unverified", reason: "row_checkbox_missing" };
    if (checkbox.disabled) return { status: "unverified", reason: "row_checkbox_disabled" };

    return { status: "ready", row, checkbox, displayedClass };
  }

  function stage(inspection) {
    if (!inspection || inspection.status !== "ready") {
      return { status: "not_staged", reason: "inspection_not_ready" };
    }
    const { row, checkbox, displayedClass } = inspection;
    if (!row.isConnected || !checkbox.isConnected || !row.contains(checkbox)) {
      return { status: "unverified", reason: "row_changed_before_click" };
    }
    if (!checkbox.checked) checkbox.click();
    return checkbox.checked
      ? { status: "staged", displayedClass }
      : { status: "failed", reason: "checkbox_not_checked" };
  }

  window.StudentFlowStudentRow = Object.freeze({ inspect, stage });
})();
