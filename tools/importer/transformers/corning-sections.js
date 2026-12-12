/* eslint-disable */
/* global WebImporter */

/**
 * Corning section transformer (generic, driven by payload.template.sections).
 *
 * beforeTransform: walks sections in reverse and inserts an <hr> section break at the
 * start of every non-first section that is present on the page, while parser targets
 * still exist. Handles nested section selectors (e.g. main-content `div.content`
 * contains the page-banner element): when a section element contains the previous
 * section's element, the break goes right after the previous section's element.
 * Styled sections get a temporary data-excat-section-id marker on their <hr>; a styled
 * first section gets a temporary marked <hr> that is removed in afterTransform.
 *
 * afterTransform: inserts a Section Metadata block (style) for styled sections after the
 * marker (or the surviving section element), then clears the temporary markers.
 */

const MARKER = 'data-excat-section-id';
const FIRST_MARKER = 'data-excat-section-first';

function findSectionElement(root, section) {
  const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
  for (const sel of selectors) {
    if (!sel) continue;
    try {
      const el = root.querySelector(sel);
      if (el) return el;
    } catch (e) { /* invalid selector, try next */ }
  }
  return null;
}

export default function transform(hookName, element, payload) {
  const template = payload.template || {};
  const sections = Array.isArray(template.sections) ? template.sections : [];
  if (sections.length < 2) return;
  const document = payload.document || element.ownerDocument;

  if (hookName === 'beforeTransform') {
    // Resolve elements up front so later insertions don't affect lookup.
    const found = sections
      .map((section) => ({ section, el: findSectionElement(element, section) }))
      .filter(({ el }) => el);

    for (let i = found.length - 1; i >= 0; i -= 1) {
      const { section, el } = found[i];
      const isFirst = i === 0;
      if (isFirst && !section.style) continue;

      const hr = document.createElement('hr');
      if (section.style) hr.setAttribute(MARKER, section.id);
      if (isFirst) hr.setAttribute(FIRST_MARKER, '');

      const prev = !isFirst ? found[i - 1].el : null;
      if (prev && el.contains(prev)) {
        // Nested: the later section wraps the earlier one; break after the earlier one.
        prev.after(hr);
      } else if (prev && prev.contains(el)) {
        // Earlier section wraps this one: break right before this element.
        el.before(hr);
      } else {
        el.before(hr);
      }
    }
  }

  if (hookName === 'afterTransform') {
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      const marker = element.querySelector(`hr[${MARKER}="${section.id}"]`);
      if (section.style) {
        const anchor = marker || findSectionElement(element, section);
        if (anchor) {
          const meta = WebImporter.Blocks.createBlock(document, {
            name: 'Section Metadata',
            cells: { style: section.style },
          });
          anchor.after(meta);
        }
      }
      if (marker) {
        // The first section's temporary <hr> must not open an empty section.
        if (marker.hasAttribute(FIRST_MARKER)) marker.remove();
        else marker.removeAttribute(MARKER);
      }
    }
  }
}
