/* StudentFlow Element Picker
 * A page-level element selector for the approved MOEIS origin.
 * Loaded as a content script; it does not submit forms or activate selected controls.
 */
(() => {
  "use strict";

  if (window.StudentFlowElementPicker) return;

  const DEFAULT_EXCLUDED_ATTRIBUTE = "data-studentflow-ui";
  const INTERACTIVE_SELECTOR = [
    "input", "button", "select", "textarea", "a[href]",
    '[role="button"]', '[role="checkbox"]', '[role="combobox"]',
    '[role="radio"]', '[role="switch"]'
  ].join(",");

  let active = false;
  let onSelect = null;
  let excludedRoot = null;
  let highlightedElement = null;
  let previousOutline = null;
  let previousCursor = null;

  function cssEscape(value) {
    if (window.CSS && typeof window.CSS.escape === "function") {
      return window.CSS.escape(String(value));
    }
    return String(value).replace(/[^a-zA-Z0-9_-]/g, (character) => "\\" + character);
  }

  function escapeCssString(value) {
    return String(value)
      .replace(/\\/g, "\\\\")
      .replace(/"/g, '\\"')
      .replace(/\n/g, "\\a ")
      .replace(/\r/g, "\\d ");
  }

  function isElement(value) {
    return value && value.nodeType === Node.ELEMENT_NODE;
  }

  function isExcluded(element, event) {
    if (!isElement(element)) return true;
    if (excludedRoot && (element === excludedRoot || excludedRoot.contains(element))) return true;

    const path = typeof event.composedPath === "function" ? event.composedPath() : [];
    if (excludedRoot && path.includes(excludedRoot)) return true;

    return Boolean(element.closest("[" + DEFAULT_EXCLUDED_ATTRIBUTE + "]"));
  }

  function getStableAttributes(element) {
    const names = [
      "id", "name", "type", "placeholder", "aria-label",
      "role", "title", "data-testid", "autocomplete"
    ];
    const result = {};
    for (const name of names) {
      const value = element.getAttribute(name);
      if (value) result[name] = value;
    }
    return result;
  }

  function isUnique(selector, root = document) {
    try {
      return root.querySelectorAll(selector).length === 1;
    } catch {
      return false;
    }
  }

  function buildElementSelector(element) {
    if (!isElement(element)) return null;

    if (element.id) {
      const idSelector = "#" + cssEscape(element.id);
      if (isUnique(idSelector)) return idSelector;
    }

    const tag = element.localName.toLowerCase();
    const candidates = [];

    for (const attribute of ["name", "data-testid", "aria-label", "placeholder", "type", "role"]) {
      const value = element.getAttribute(attribute);
      if (value) {
        candidates.push(tag + "[" + attribute + '="' + escapeCssString(value) + '"]');
      }
    }

    for (const candidate of candidates) {
      if (isUnique(candidate)) return candidate;
    }

    const parts = [];
    let current = element;
    while (current && current.nodeType === Node.ELEMENT_NODE && current !== document.documentElement) {
      let part = current.localName.toLowerCase();

      if (current.id) {
        part += "#" + cssEscape(current.id);
        parts.unshift(part);
        const joined = parts.join(" > ");
        if (isUnique(joined)) return joined;
        break;
      }

      const parent = current.parentElement;
      if (parent) {
        const sameTag = Array.from(parent.children).filter(
          (child) => child.localName === current.localName
        );
        if (sameTag.length > 1) {
          part += ":nth-of-type(" + (sameTag.indexOf(current) + 1) + ")";
        }
      }

      parts.unshift(part);
      const joined = parts.join(" > ");
      if (isUnique(joined)) return joined;
      current = parent;
    }

    return parts.join(" > ");
  }

  function getRowContext(element) {
    const row = element.closest('tr, [role="row"]');
    if (!row) return null;

    const text = (row.innerText || row.textContent || "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 240);

    return {
      rowTag: row.localName.toLowerCase(),
      rowSelector: buildElementSelector(row),
      rowText: text,
      controlSelector: buildElementSelector(element),
      controlTag: element.localName.toLowerCase(),
      note: "Resolve the row, verify its student identity, then locate the control inside that row."
    };
  }

  function describeElement(element) {
    const tag = element.localName.toLowerCase();
    const inputType = tag === "input" ? (element.getAttribute("type") || "text").toLowerCase() : null;

    let elementType = tag;
    if (tag === "input") elementType = inputType;
    if (tag === "button") elementType = "button";
    if (tag === "select") elementType = "dropdown";
    if (tag === "textarea") elementType = "textbox";
    if (tag === "a") elementType = "link";

    const label = element.getAttribute("aria-label")
      || element.getAttribute("placeholder")
      || element.innerText
      || element.value
      || "";

    return {
      elementType,
      tag,
      inputType,
      label: String(label).replace(/\s+/g, " ").trim().slice(0, 160),
      attributes: getStableAttributes(element),
      selector: buildElementSelector(element),
      rowContext: getRowContext(element)
    };
  }

  function getSelectionTarget(event) {
    const path = typeof event.composedPath === "function" ? event.composedPath() : [event.target];
    return path.find((item) => isElement(item) && item.matches(INTERACTIVE_SELECTOR))
      || path.find(isElement)
      || null;
  }

  function setHighlight(element) {
    if (highlightedElement === element) return;
    restoreHighlight();
    highlightedElement = element;
    previousOutline = {
      value: element.style.getPropertyValue("outline"),
      priority: element.style.getPropertyPriority("outline")
    };
    element.style.setProperty("outline", "3px solid #2563eb", "important");
  }

  function restoreHighlight() {
    if (!highlightedElement || !previousOutline) return;
    if (previousOutline.value) {
      highlightedElement.style.setProperty("outline", previousOutline.value, previousOutline.priority);
    } else {
      highlightedElement.style.removeProperty("outline");
    }
    highlightedElement = null;
    previousOutline = null;
  }

  function onPointerOver(event) {
    const element = getSelectionTarget(event);
    if (!isElement(element) || isExcluded(element, event)) return;
    setHighlight(element);
  }

  function onClick(event) {
    if (!active) return;

    const element = getSelectionTarget(event);
    if (!isElement(element) || isExcluded(element, event)) return;

    // Selection mode must not trigger the page control being inspected.
    event.preventDefault();
    event.stopPropagation();
    if (typeof event.stopImmediatePropagation === "function") {
      event.stopImmediatePropagation();
    }

    const details = describeElement(element);
    const callback = onSelect;
    stop();
    if (typeof callback === "function") callback(details);
  }

  function start(options = {}) {
    if (active) stop();

    onSelect = options.onSelect;
    excludedRoot = options.excludeRoot || null;
    active = true;

    document.addEventListener("pointerover", onPointerOver, true);
    document.addEventListener("click", onClick, true);

    previousCursor = {
      value: document.documentElement.style.getPropertyValue("cursor"),
      priority: document.documentElement.style.getPropertyPriority("cursor")
    };
    document.documentElement.style.setProperty("cursor", "crosshair");

    return true;
  }

  function stop() {
    if (!active) return;
    active = false;

    document.removeEventListener("pointerover", onPointerOver, true);
    document.removeEventListener("click", onClick, true);

    if (previousCursor && previousCursor.value) {
      document.documentElement.style.setProperty("cursor", previousCursor.value, previousCursor.priority);
    } else {
      document.documentElement.style.removeProperty("cursor");
    }
    previousCursor = null;

    restoreHighlight();
    onSelect = null;
    excludedRoot = null;
  }

  window.StudentFlowElementPicker = Object.freeze({
    start,
    stop,
    get isActive() {
      return active;
    }
  });
})();
