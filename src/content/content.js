/* StudentFlow page panel — initial Firefox Android prototype. */
(() => {
  "use strict";
  const ALLOWED_HOST = "moeisins.moe.gov.my";
  const ROOT_ID = "studentflow-extension-root";
  if (location.protocol !== "https:" || location.hostname !== ALLOWED_HOST) return;
  if (document.getElementById(ROOT_ID)) return;

  const host = document.createElement("div");
  host.id = ROOT_ID;
  host.setAttribute("data-studentflow-ui", "");
  host.style.cssText = "all:initial;position:fixed;right:12px;bottom:18px;z-index:2147483647;width:min(310px,calc(100vw - 24px));font-family:Arial,sans-serif;color:#172033";
  document.documentElement.appendChild(host);

  const shadow = host.attachShadow({ mode: "open" });
  shadow.innerHTML = [
    "<style>",
    ":host{all:initial}*{box-sizing:border-box}",
    ".panel{overflow:hidden;border:1px solid #cbd5e1;border-radius:14px;background:#fff;box-shadow:0 8px 28px rgba(15,23,42,.24);color:#172033;font:14px/1.4 Arial,sans-serif}",
    ".header{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;color:#fff;background:#173b72;font-weight:700;cursor:grab;touch-action:none;user-select:none}",
    ".header:active{cursor:grabbing}.version{font-size:11px;font-weight:400;opacity:.8}",
    ".body{padding:13px}.intro{margin:0 0 12px;color:#475569;font-size:12px}",
    ".actions{display:flex;gap:8px}button{min-height:40px;border:0;border-radius:9px;padding:9px 12px;font:600 13px Arial,sans-serif;cursor:pointer;touch-action:manipulation}",
    "button:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}.pick{flex:1;background:#1769d2;color:#fff}.min{background:#e8edf4;color:#172033}",
    ".status{margin:12px 0 0;padding:9px 10px;border-radius:8px;background:#f1f5f9;color:#334155;font-size:12px}",
    ".details{display:none;margin-top:10px;padding:10px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px}.details.visible{display:block}",
    ".details strong{display:block;margin-bottom:5px}.details pre{margin:5px 0 0;white-space:pre-wrap;overflow-wrap:anywhere;font:11px/1.45 ui-monospace,monospace;color:#334155}",
    ".mini{display:none;width:52px;height:52px;padding:0;border-radius:50%;background:#173b72;color:#fff;box-shadow:0 5px 18px rgba(15,23,42,.3);font-size:13px;font-weight:700}",
    ":host(.hidden) .panel{display:none}:host(.hidden) .mini{display:block}.foot{margin-top:10px;color:#64748b;font-size:10px;text-align:center}",
    "</style>",
    '<section class="panel" aria-label="StudentFlow">',
    '<div class="header" id="drag-handle"><span>STUDENTFLOW <span class="version">v0.1.0</span></span><span aria-hidden="true">⠿</span></div>',
    '<div class="body"><p class="intro">Pilih elemen MOEIS untuk mengenal pasti textbox, butang, checkbox atau dropdown.</p>',
    '<div class="actions"><button class="pick" id="pick-button" type="button">PILIH ELEMEN</button><button class="min" id="min-button" type="button">MINIMAKAN</button></div>',
    '<div class="status" id="status" role="status" aria-live="polite">Sedia. Automasi rekod belum diaktifkan.</div>',
    '<div class="details" id="details"><strong>Elemen dikenal pasti</strong><pre id="details-text"></pre></div>',
    '<div class="foot">Aktif hanya pada moeisins.moe.gov.my</div></div></section>',
    '<button class="mini" id="restore-button" type="button" aria-label="Buka StudentFlow">SF</button>'
  ].join("");

  const $ = (selector) => shadow.querySelector(selector);
  const status = $("#status");
  const details = $("#details");
  const detailsText = $("#details-text");

  $("#pick-button").addEventListener("click", () => {
    if (!window.StudentFlowElementPicker) {
      status.textContent = "Element Picker tidak berjaya dimuatkan.";
      return;
    }
    details.classList.remove("visible");
    status.textContent = "Mod pemilihan aktif. Sentuh satu elemen pada halaman MOEIS.";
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
        detailsText.textContent = JSON.stringify(summary, null, 2);
        details.classList.add("visible");
        status.textContent = "Elemen berjaya dikenal pasti. Semak maklumat sebelum digunakan.";
      }
    });
  });

  $("#min-button").addEventListener("click", () => host.classList.add("hidden"));
  $("#restore-button").addEventListener("click", () => host.classList.remove("hidden"));

  const dragHandle = $("#drag-handle");
  let drag = null;
  dragHandle.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button")) return;
    const rect = host.getBoundingClientRect();
    drag = { pointerId: event.pointerId, offsetX: event.clientX - rect.left, offsetY: event.clientY - rect.top };
    dragHandle.setPointerCapture(event.pointerId);
    host.style.left = rect.left + "px";
    host.style.top = rect.top + "px";
    host.style.right = "auto";
    host.style.bottom = "auto";
  });
  dragHandle.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const maxLeft = Math.max(0, window.innerWidth - host.offsetWidth);
    const maxTop = Math.max(0, window.innerHeight - host.offsetHeight);
    host.style.left = Math.min(maxLeft, Math.max(0, event.clientX - drag.offsetX)) + "px";
    host.style.top = Math.min(maxTop, Math.max(0, event.clientY - drag.offsetY)) + "px";
  });
  function endDrag(event) {
    if (drag && event.pointerId === drag.pointerId) drag = null;
  }
  dragHandle.addEventListener("pointerup", endDrag);
  dragHandle.addEventListener("pointercancel", endDrag);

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