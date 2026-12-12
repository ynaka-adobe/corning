/* eslint-disable */
/* global WebImporter */

/**
 * Parser: job-search-filters
 * Source shape (Corning careers locations, Phenom search-results facet panel):
 *  div (facet area)
 *    div[data-ph-at-id="facet-<key>"] (one per facet: category, country, state, city, locationCategory)
 *      h3 > button[data-ph-at-id="facet-heading-link"][aria-expanded] > span   facet label
 *      div#<Label>Body > div > div[style="display:none" when collapsed]
 *        input[type=search][data-ph-at-id="facet-textbox"][placeholder]           "Search in ..."
 *        fieldset > legend.phw-visually-hidden (label) + ul[data-ph-at-id="facet-results-list"]
 *          li[data-ph-at-id="facet-results-item"]
 *            input[type=checkbox][data-ph-at-text][data-ph-at-count]
 *            label: "Name " + span "(count)" + span.phw-visually-hidden "jobs"
 * Output (blocks/job-search-filters/README.md): one row per facet, four cells:
 *   Facet label | Options (ul of "Name (count)") | search placeholder (optional) | "open" (optional)
 * Options stay plain text (the block filters client-side); Phenom checkboxes have no URLs.
 */

import { normText } from '../utils/corning-utils.js';

function cleanText(el) {
  if (!el) return '';
  const clone = el.cloneNode(true);
  clone.querySelectorAll('.phw-visually-hidden, .sr-only, svg').forEach((n) => n.remove());
  return normText(clone.textContent);
}

/** Smallest ancestor of `node` (inside root) that is a whole facet group. */
function facetGroup(node, root) {
  const keyed = node.closest('[data-ph-at-id^="facet-"][data-ph-at-text]:not(button):not(input)');
  if (keyed && root.contains(keyed) && keyed.querySelector('[data-ph-at-id="facet-results-list"], fieldset ul')) return keyed;
  let n = node;
  while (n && n !== root && n.parentElement && n.parentElement !== root) {
    if (n.querySelector('[data-ph-at-id="facet-heading-link"], h3') && n.querySelector('ul')) return n;
    n = n.parentElement;
  }
  return n || node;
}

function optionText(li) {
  const box = li.querySelector('input[type="checkbox"][data-ph-at-text]');
  if (box) {
    const name = normText(box.getAttribute('data-ph-at-text'));
    const count = normText(box.getAttribute('data-ph-at-count'));
    if (name) return count ? `${name} (${count})` : name;
  }
  return cleanText(li.querySelector('label') || li);
}

export default function parse(element, { document }) {
  // one fieldset (legend + option list) per facet
  let lists = [...element.querySelectorAll('ul[data-ph-at-id="facet-results-list"]')];
  if (!lists.length) lists = [...element.querySelectorAll('fieldset ul')];

  const cells = [];
  const seen = new Set();
  lists.forEach((list) => {
    const group = facetGroup(list, element);
    if (seen.has(group)) return;
    seen.add(group);

    const toggle = group.querySelector('[data-ph-at-id="facet-heading-link"], h1 button, h2 button, h3 button, h4 button');
    const heading = group.querySelector('h1, h2, h3, h4, h5, h6');
    const legend = group.querySelector('fieldset legend');
    const label = cleanText(toggle) || cleanText(heading) || cleanText(legend)
      || normText(toggle && toggle.getAttribute('aria-label'));
    if (!label) return;

    const ul = document.createElement('ul');
    const items = [...list.querySelectorAll(':scope > li')];
    items.forEach((li) => {
      const text = optionText(li);
      if (!text) return;
      const item = document.createElement('li');
      item.textContent = text;
      ul.append(item);
    });

    const search = group.querySelector('input[type="search"][placeholder], input[data-ph-at-id="facet-textbox"][placeholder]');
    const placeholder = search ? normText(search.getAttribute('placeholder')) : '';
    const expanded = toggle && toggle.getAttribute('aria-expanded') === 'true';

    cells.push([label, ul.children.length ? ul : '', placeholder, expanded ? 'open' : '']);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'job-search-filters', cells });
  element.replaceWith(block);
}
