/* eslint-disable */
/* global WebImporter */

/**
 * Parser: cards-event
 * Source (Corning): section.module-events-tile > ul#carouselItems.carousel (slick)
 *   > .slick-track > li.item (skip .slick-cloned)
 *   > .inner .item-date (h3 date, h4 > div venue / div city, country)
 *   > .inner .item-text (h2.visible-mobile + h2.visible-non-mobile title copies,
 *     div.visible-non-mobile description, a.cta Learn More)
 * Output (blocks/cards-event/README.md): one row per event.
 *   Cell 1: date heading + venue and location paragraphs.
 *   Cell 2: event title heading, description paragraph, Learn More link paragraph.
 */

import {
  dedupeResponsive, linkParagraph, linkedHeading, normText, hasRealText,
} from '../utils/corning-utils.js';

function dateCell(item, document) {
  const content = [];
  const date = item.querySelector('.item-date h3');
  if (date && hasRealText(date)) content.push(linkedHeading(normText(date.textContent), '', 3, document));
  const loc = item.querySelector('.item-date h4');
  if (loc) {
    const lines = [...loc.querySelectorAll(':scope > div')];
    const parts = lines.length ? lines : [loc];
    parts.forEach((d) => {
      // "Basel , Switzerland" -> "Basel, Switzerland"
      const text = normText(d.textContent).replace(/\s+,/g, ',');
      if (!text) return;
      const p = document.createElement('p');
      p.textContent = text;
      content.push(p);
    });
  }
  return content;
}

function bodyCell(item, document) {
  const content = [];
  const textEl = item.querySelector('.item-text');
  if (!textEl) return content;
  dedupeResponsive(textEl);

  const title = textEl.querySelector('h2, h3, h5');
  if (title && hasRealText(title)) {
    const titleLink = title.querySelector('a[href]');
    const href = titleLink ? titleLink.getAttribute('href') : '';
    content.push(linkedHeading(normText(title.textContent), href, 3, document));
  }

  [...textEl.children].forEach((child) => {
    if (child === title || /^H\d$/.test(child.tagName) || child.tagName === 'A') return;
    if (!hasRealText(child)) return;
    const p = document.createElement('p');
    p.textContent = normText(child.textContent);
    content.push(p);
  });

  [...textEl.querySelectorAll('a[href]')]
    .filter((a) => !a.closest('h1, h2, h3, h4, h5, h6') && hasRealText(a))
    .forEach((a) => content.push(linkParagraph(a, document)));
  return content;
}

export default function parse(element, { document }) {
  const cells = [];
  const items = [...element.querySelectorAll('li.item')]
    .filter((li) => !li.classList.contains('slick-cloned'));

  items.forEach((item) => {
    const date = dateCell(item, document);
    const body = bodyCell(item, document);
    if (!date.length && !body.length) return;
    cells.push([date.length ? date : '', body.length ? body : '']);
  });

  if (!cells.length) cells.push(['', '']);

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-event', cells });
  element.replaceWith(block);
}
