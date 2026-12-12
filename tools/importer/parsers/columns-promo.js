/* eslint-disable */
/* global WebImporter */

/**
 * Parser: columns-promo
 * Source (Corning events tile): section.module-events-tile > ul.carousel > li.item (not .slick-cloned)
 *   .item-date (h3 date, h4 location lines) + .item-text (h2 title [mobile/non-mobile copies], text, a.cta)
 *  Generic fallback: column layouts (.row > .col-*) or list items become promo cells.
 * Output (blocks/columns-promo/README.md): rows of 2-4 cells, one promo per cell
 *  (shadow-blue: banner header = date heading + location text, then title heading, text, link).
 */

import { dedupeResponsive, extractContent, normText } from '../utils/corning-utils.js';

const MAX_COLS = 4;

function eventCell(item, document) {
  dedupeResponsive(item);
  const out = [];
  const date = item.querySelector('.item-date');
  if (date) {
    const day = date.querySelector('h1, h2, h3');
    if (day && normText(day.textContent)) {
      const h = document.createElement('h3');
      h.textContent = normText(day.textContent);
      out.push(h);
    }
    const loc = date.querySelector('h4, h5, h6, p');
    if (loc) {
      const lines = [...loc.querySelectorAll(':scope > div, :scope > span')].map((d) => normText(d.textContent)).filter(Boolean);
      const p = document.createElement('p');
      if (lines.length) {
        lines.forEach((l, i) => {
          if (i) p.append(document.createElement('br'));
          p.append(l.replace(/\s+,/g, ','));
        });
      } else {
        p.textContent = normText(loc.textContent).replace(/\s+,/g, ',');
      }
      if (normText(p.textContent)) out.push(p);
    }
  }
  const text = item.querySelector('.item-text') || item;
  const content = extractContent(text, document);
  out.push(...content);
  return out.length ? out : '';
}

export default function parse(element, { document }) {
  let option = null;
  let promos = [];

  const items = [...element.querySelectorAll('li.item, .slick-slide')]
    .filter((li) => !li.classList.contains('slick-cloned'))
    .filter((li, i, arr) => !arr.some((o) => o !== li && o.contains(li)));

  if (items.length) {
    if (element.closest('.module-events-tile') || element.querySelector('.item-date')) option = 'shadow-blue';
    promos = items.map((it) => eventCell(it, document));
  } else {
    let cols = [...element.querySelectorAll('.row > [class*="col-"]')];
    if (!cols.length) cols = [...element.querySelectorAll(':scope > ul > li, :scope > li')];
    if (!cols.length) cols = [...element.children];
    promos = cols.map((c) => {
      dedupeResponsive(c);
      const content = extractContent(c, document, { images: true });
      return content.length ? content : '';
    });
  }

  promos = promos.filter((p) => p);
  const cells = [];
  // columns per row: up to 4, picking the width that leaves the fewest empty spacer cells
  let perRow = Math.min(MAX_COLS, promos.length);
  if (promos.length > MAX_COLS) {
    perRow = [4, 3, 2].reduce((best, c) => {
      const pad = (c - (promos.length % c)) % c;
      const bestPad = (best - (promos.length % best)) % best;
      return pad < bestPad ? c : best;
    }, MAX_COLS);
  }
  for (let i = 0; i < promos.length; i += perRow) cells.push(promos.slice(i, i + perRow));
  const width = cells.reduce((m, r) => Math.max(m, r.length), 0);
  cells.forEach((r) => { while (r.length < width) r.push(''); });
  if (!cells.length) cells.push(['']);

  const name = option ? `columns-promo (${option})` : 'columns-promo';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
