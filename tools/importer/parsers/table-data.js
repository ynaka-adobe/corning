/* eslint-disable */
/* global WebImporter */

/**
 * Parser: table-data
 * Source (Corning): rich-text tables (div.rte-reset > table) and table components (div.table ... table).
 * Output (blocks/table-data/README.md): one row per table row, one cell per column
 *  (first multi-cell row = header); intro/footnote content around the table as single-cell rows.
 * colspan is expanded with empty cells so every row has the same column count.
 */

import { extractContent, absUrl, hasRealText } from '../utils/corning-utils.js';

function cellNodes(td, document) {
  const clone = td.cloneNode(true);
  // drop empty paragraphs (&nbsp; spacers) and tracking-only markup
  clone.querySelectorAll('p, span, div').forEach((n) => {
    if (!hasRealText(n) && !n.querySelector('img, picture, a[href]')) n.remove();
  });
  clone.querySelectorAll('a[href]').forEach((a) => a.setAttribute('href', absUrl(a.getAttribute('href'))));
  clone.querySelectorAll('[style], [class], [width], [height], [valign], [align]').forEach((n) => {
    ['style', 'class', 'width', 'height', 'valign', 'align'].forEach((at) => n.removeAttribute(at));
  });
  if (!hasRealText(clone) && !clone.querySelector('img, picture')) return '';
  const nodes = [...clone.childNodes].filter((n) => n.nodeType === 1 || (n.nodeType === 3 && n.textContent.trim()));
  return nodes.length ? nodes : '';
}

function tableRows(table, document) {
  const rows = [];
  [...table.rows].forEach((tr) => {
    const row = [];
    [...tr.cells].forEach((td) => {
      row.push(cellNodes(td, document));
      const span = parseInt(td.getAttribute('colspan') || '1', 10);
      for (let i = 1; i < span && i < 20; i += 1) row.push('');
    });
    if (row.some((c) => c)) rows.push(row);
  });
  return rows;
}

export default function parse(element, { document }) {
  const cells = [];
  const tables = element.tagName === 'TABLE' ? [element] : [...element.querySelectorAll('table')]
    .filter((t) => !t.parentElement.closest('table'));

  if (element.tagName === 'TABLE' || !tables.length) {
    tables.forEach((t) => cells.push(...tableRows(t, document)));
  } else {
    // keep surrounding content in order: content before/between/after tables as single-cell rows
    const markerName = 'excat-table-marker';
    const scratch = element.cloneNode(true);
    const scratchTables = [...scratch.querySelectorAll('table')].filter((t) => !t.parentElement.closest('table'));
    scratchTables.forEach((t, i) => {
      const m = document.createElement(markerName);
      m.setAttribute('data-i', String(i));
      t.replaceWith(m);
    });
    // segment k = content between marker k-1 and marker k (segment 0 = before the first table)
    const segment = (k) => {
      const copy = scratch.cloneNode(true);
      const marks = [...copy.querySelectorAll(markerName)];
      const cut = (m, dir) => {
        let node = m;
        while (node && node !== copy) {
          const sib = dir === 'after' ? 'nextSibling' : 'previousSibling';
          while (node[sib]) node[sib].remove();
          node = node.parentNode;
        }
      };
      if (k < marks.length) cut(marks[k], 'after');
      if (k > 0) cut(marks[k - 1], 'before');
      copy.querySelectorAll(markerName).forEach((m) => m.remove());
      return extractContent(copy, document, { images: true });
    };
    tables.forEach((t, k) => {
      segment(k).forEach((n) => cells.push([n]));
      cells.push(...tableRows(t, document));
    });
    segment(tables.length).forEach((n) => cells.push([n]));
  }

  // uniform width for multi-cell rows; single-cell content rows stay single
  const max = cells.reduce((m, r) => Math.max(m, r.length), 0);
  cells.forEach((r) => {
    if (r.length > 1) while (r.length < max) r.push('');
  });
  if (!cells.length) cells.push(['']);

  const block = WebImporter.Blocks.createBlock(document, { name: 'table-data', cells });
  element.replaceWith(block);
}
