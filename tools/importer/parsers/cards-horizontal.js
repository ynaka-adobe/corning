/* eslint-disable */
/* global WebImporter */

/**
 * Parser: cards-horizontal
 * Source (Corning "cards" component, horizontal layout):
 *  div.cards-wrap > ... div.cards__container--horizontal > div.cq-cards-card > div.card.card--horizontal
 *  (a#cardImage picture + a#cardDesc .card-title / .card-description--default)
 *  The template also matches single cards (div.cq-cards-card); the first card then collects its
 *  sibling cards so the set becomes one block.
 * Output (blocks/cards-horizontal/README.md):
 *  optional first row: block title heading; then one row per card:
 *  cell 1 = image (may be empty), cell 2 = linked title heading + description paragraphs.
 * Option: heading-left when the cards sit in a two-column layout.
 */

import {
  extractCorningCard, linkedHeading, collectSiblingCards, normText,
} from '../utils/corning-utils.js';

const CARD = '.cq-cards-card';

export default function parse(element, { document }) {
  const cells = [];

  const titleEl = element.matches(CARD) ? null
    : element.querySelector('.legacy-header .title, .cards__title, .cards-title');
  if (titleEl && normText(titleEl.textContent)) {
    const h = document.createElement('h2');
    h.textContent = normText(titleEl.textContent);
    cells.push([h]);
  }

  // Phenom (careers) category grid: div.phw-grid > div.phw-card-block > a (figure img + title span + count span).
  const phenomCards = [...element.querySelectorAll('.phw-card-block')].filter((c) => c.querySelector('a[href]'));
  if (phenomCards.length) {
    phenomCards.forEach((c) => {
      const a = c.querySelector('a[href]');
      const img = c.querySelector('img');
      const spans = [...a.querySelectorAll('span')].map((sp) => normText(sp.textContent)).filter(Boolean);
      const text = [];
      if (spans[0]) text.push(linkedHeading(spans[0], a.getAttribute('href'), 3, document));
      spans.slice(1).forEach((t) => { const p = document.createElement('p'); p.textContent = t; text.push(p); });
      if (!img && !text.length) return;
      cells.push([img || '', text.length ? text : '']);
    });
    element.replaceWith(WebImporter.Blocks.createBlock(document, { name: 'cards-horizontal', cells }));
    return;
  }

  let cards = collectSiblingCards(element, CARD);
  if (!cards.length) cards = [...element.querySelectorAll('.card')];
  if (!cards.length) cards = [element];

  cards.forEach((cardEl) => {
    const card = extractCorningCard(cardEl, document);
    const text = [];
    if (card.meta.length) text.push(...card.meta);
    if (card.title) text.push(linkedHeading(card.title, card.href, 3, document));
    text.push(...card.description);
    card.ctas.forEach((c) => {
      if (c.querySelector('a').getAttribute('href') !== card.href) text.push(c);
    });
    if (!card.image && !text.length) return;
    cells.push([card.image || '', text.length ? text : '']);
  });

  // sibling cards now live in this block
  if (element.matches(CARD)) cards.slice(1).forEach((c) => c.remove());
  if (!cells.length) cells.push(['', '']);

  const option = element.closest('.two-column-layout, .twocol') ? 'heading-left' : null;
  const name = option ? `cards-horizontal (${option})` : 'cards-horizontal';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
