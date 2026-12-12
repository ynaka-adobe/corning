/* eslint-disable */
/* global WebImporter */

/**
 * Parser: columns-text
 * Source shapes (Corning):
 *  - two-column layout: div.twocol > section.two-column-layout .row > div.col-sm-* (text components)
 *  - document links: div.document-row > div.document-col (icon + h3 > a + p)
 *  - expanding text tiles: div.item-wrapper > div.item (.item-text + .item-desc)
 *  - text-and-icon tabs: div.text-and-icon-component__tab (icon img + text). The template matches each tab;
 *    the first tab collects its sibling tabs so all tabs become the columns of one row.
 * Output (blocks/columns-text/README.md): rows of N cells (one per column); each cell holds
 *  heading/paragraphs/lists/links (icons option: the cell's icon picture first).
 */

import {
  dedupeResponsive, extractContent, findImage, normText, collectSiblingCards,
} from '../utils/corning-utils.js';

const TAB = '.text-and-icon-component__tab';

function uniqueNodes(nodes) {
  const seenHref = new Set();
  const seenText = new Set();
  return nodes.filter((n) => {
    const links = n.querySelectorAll ? [...n.querySelectorAll('a[href]')] : [];
    if (n.tagName === 'P' && links.length === 1 && normText(links[0].textContent) === normText(n.textContent)) {
      const href = links[0].getAttribute('href');
      if (seenHref.has(href)) return false;
      seenHref.add(href);
      return true;
    }
    const t = normText(n.textContent);
    if (!t) return !!(n.querySelector && n.querySelector('img, picture')) || /^(IMG|PICTURE)$/.test(n.tagName);
    if (seenText.has(t)) return false;
    seenText.add(t);
    return true;
  });
}

function cellContent(col, document, { icon = false, images = true } = {}) {
  dedupeResponsive(col);
  const out = [];
  if (icon) {
    const img = findImage(col.querySelector('[class*="__tab_icon"], [class*="icon"]') || col);
    if (img) out.push(img);
    const textRoot = col.querySelector('[class*="__tab_content"], [class*="__tab_text"]') || col;
    const clone = textRoot.cloneNode(true);
    clone.querySelectorAll('img, picture').forEach((n) => n.remove());
    out.push(...extractContent(clone, document));
  } else {
    out.push(...extractContent(col, document, { images }));
  }
  const unique = uniqueNodes(out);
  return unique.length ? unique : '';
}

export default function parse(element, { document }) {
  const cells = [];
  let option = null;

  if (element.matches(TAB) || element.querySelector(TAB)) {
    option = 'icons';
    const tabs = collectSiblingCards(element, TAB);
    cells.push(tabs.map((t) => cellContent(t, document, { icon: true })));
    if (element.matches(TAB)) tabs.slice(1).forEach((t) => t.remove());
  } else if (element.querySelector('.document-col') || element.matches('.document-row')) {
    const rows = element.matches('.document-row') ? [element] : [...element.querySelectorAll('.document-row')];
    rows.forEach((row) => {
      const cols = [...row.querySelectorAll(':scope > .document-col')];
      cells.push(cols.map((c) => cellContent(c, document, { images: false })));
    });
  } else if (element.querySelector('.item-wrapper > .item') || element.matches('.item-wrapper')) {
    const items = [...element.querySelectorAll('.item')].filter((i) => !i.parentElement.closest('.item'));
    cells.push(items.map((i) => {
      const clone = i.cloneNode(true);
      clone.querySelectorAll('.close-btn i, [class*="gradient"]').forEach((n) => n.remove());
      return cellContent(clone, document);
    }));
  } else {
    let rows = [...element.querySelectorAll('.row')].filter((r) => r.querySelector(':scope > [class*="col-"]'));
    rows = rows.filter((r) => !rows.some((o) => o !== r && o.contains(r)));
    if (!rows.length) rows = [element];
    rows.forEach((row) => {
      let cols = [...row.querySelectorAll(':scope > [class*="col-"]')];
      if (!cols.length) cols = [...row.children];
      cells.push(cols.map((c) => cellContent(c, document)));
    });
  }

  const rows = cells.filter((r) => r.length && r.some((c) => c));
  const max = rows.reduce((m, r) => Math.max(m, r.length), 0);
  rows.forEach((r) => { while (r.length < max) r.push(''); });
  if (!rows.length) rows.push(['']);

  const name = option ? `columns-text (${option})` : 'columns-text';
  const block = WebImporter.Blocks.createBlock(document, { name, cells: rows });
  element.replaceWith(block);
}
