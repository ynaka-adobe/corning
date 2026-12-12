/* eslint-disable */
/* global WebImporter */

/**
 * Parser: news-list-controls
 * Source shapes (Corning news listings):
 *  - filter bar: div.col-sm-12 > section.search-news
 *      div.filter-title ("Filter News"), select#select-month / select#select-year
 *      (first option = placeholder "Month"/"Year"), button#clear-btn ("Clear").
 *    Its sibling section.horizontal_group (items per page) is absorbed into the same block.
 *  - items per page alone: section.horizontal_group > .dropdown > span.pagetext + select
 *  - pagination: div.cmp-article-list__pagination-pages > button.cmp-article-list__pagination-page
 *      (2..n numbered buttons, active one has --active; optional span ellipsis). The prev/next
 *      arrow buttons next to it (sr-only text) are dropped.
 * Output (blocks/news-list-controls/README.md): one row per control, first cell = type:
 *   Title | text;  Filter | label | options;  Clear | text;
 *   Per Page | label | options (bold = default);  Pagination | page numbers (bold = current).
 * Rows are padded to 3 cells.
 */

import { normText } from '../utils/corning-utils.js';

const WIDTH = 3;

function row(document, type, ...rest) {
  const cells = [type, ...rest];
  while (cells.length < WIDTH) cells.push('');
  return cells;
}

function optionList(document, items, selectedLabel) {
  const ul = document.createElement('ul');
  items.forEach((label) => {
    const li = document.createElement('li');
    if (selectedLabel && label === selectedLabel) {
      const b = document.createElement('strong');
      b.textContent = label;
      li.append(b);
    } else {
      li.textContent = label;
    }
    ul.append(li);
  });
  return ul;
}

/** Splits a <select> into placeholder label + real options. */
function readSelect(select) {
  const options = [...select.querySelectorAll('option')]
    .map((o) => ({
      label: normText(o.textContent),
      value: o.hasAttribute('value') ? o.getAttribute('value').trim() : null,
      selected: o.hasAttribute('selected'),
    }))
    .filter((o) => o.label);
  let placeholder = '';
  if (options.length) {
    const first = options[0];
    // placeholder: explicit empty value, or a non-numeric value equal to its label (value="month")
    if (first.value === '' || (first.value !== null && !/^\d+$/.test(first.label)
      && first.value.toLowerCase() === first.label.toLowerCase())) {
      placeholder = first.label;
      options.shift();
    }
  }
  const selected = options.find((o) => o.selected);
  return { placeholder, options: options.map((o) => o.label), selected: selected ? selected.label : '' };
}

function filterRows(document, section) {
  const rows = [];
  const title = section.querySelector('.filter-title, h1, h2, h3, h4, h5, h6');
  if (title && normText(title.textContent)) rows.push(row(document, 'Title', normText(title.textContent)));
  section.querySelectorAll('select').forEach((select) => {
    const { placeholder, options } = readSelect(select);
    if (!options.length) return;
    const label = placeholder || normText((select.id || 'Filter').replace(/^select-/, '').replace(/[-_]/g, ' '));
    rows.push(row(document, 'Filter', label, optionList(document, options)));
  });
  const clear = section.querySelector('button#clear-btn, button[type="clear"], button.filter-button, button[type="reset"]');
  if (clear && normText(clear.textContent)) rows.push(row(document, 'Clear', normText(clear.textContent)));
  return rows;
}

function perPageRows(document, section) {
  const select = section.querySelector('select');
  if (!select) return [];
  const { placeholder, options, selected } = readSelect(select);
  if (!options.length) return [];
  const labelEl = section.querySelector('.pagetext, label');
  const label = (labelEl && normText(labelEl.textContent)) || placeholder || 'Items Per Page:';
  return [row(document, 'Per Page', label, optionList(document, options, selected || options[0]))];
}

function paginationRows(document, pages) {
  const items = [];
  let current = '';
  [...pages.querySelectorAll('button, a')].forEach((b) => {
    if (b.matches('[class*="pagination-arrow"]')) return;
    const label = normText(b.textContent);
    if (!/^\d+$/.test(label) || items.includes(label)) return;
    items.push(label);
    if (b.matches('[class*="--active"], [aria-current="page"]') || (b.hasAttribute('disabled') && !current)) current = label;
  });
  if (!items.length) return [];
  return [row(document, 'Pagination', optionList(document, items, current || items[0]))];
}

export default function parse(element, { document }) {
  const rows = [];

  if (element.matches('section.search-news') || element.querySelector('section.search-news')) {
    const search = element.matches('section.search-news') ? element : element.querySelector('section.search-news');
    rows.push(...filterRows(document, search));
    // absorb the sibling items-per-page control into the same block
    const group = [...(search.parentElement ? search.parentElement.children : [])]
      .find((c) => c !== search && c.matches('section.horizontal_group'))
      || element.querySelector('section.horizontal_group');
    if (group) {
      rows.push(...perPageRows(document, group));
      if (group !== element && !element.contains(group)) group.remove();
    }
  } else if (element.matches('section.horizontal_group') || element.querySelector('section.horizontal_group')) {
    const group = element.matches('section.horizontal_group') ? element : element.querySelector('section.horizontal_group');
    rows.push(...perPageRows(document, group));
  }

  const pages = element.matches('.cmp-article-list__pagination-pages')
    ? element : element.querySelector('.cmp-article-list__pagination-pages');
  if (pages) {
    rows.push(...paginationRows(document, pages));
    // prev/next arrows sit beside the page list; they only carry sr-only text
    const wrap = pages.parentElement;
    if (wrap && pages === element) {
      [...wrap.children].forEach((c) => {
        if (c !== element && c.matches('[class*="pagination-arrow"]')) c.remove();
      });
    }
  }

  if (!rows.length) return;
  const block = WebImporter.Blocks.createBlock(document, { name: 'news-list-controls', cells: rows });
  element.replaceWith(block);
}
