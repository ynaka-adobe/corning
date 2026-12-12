/* eslint-disable */
/* global WebImporter */

/**
 * Parser: cards-teaser
 * Source shapes (Corning):
 *  - story snippets multimedia carousel: div.carousel > .slick-track > div.item (not .slick-cloned)
 *    (.item-image img?, .item-text h2 [desktop/device copies], p, a.cta)
 *  - "cards" component: div.cards-wrap > .cards__container > div.cq-cards-card
 *    (.card__media picture, .card-title, .card-description--default, .card-more)
 *  - accordion lists (ul.accordion > li.accordion-item): one text-only card per item
 * Output (blocks/cards-teaser/README.md): one row per card,
 *  cell 1 = image (empty for text-only), cell 2 = heading, text paragraphs, link paragraph.
 */

import {
  dedupeResponsive, extractContent, extractCorningCard, linkedHeading, findImage,
  linkParagraph, normText,
} from '../utils/corning-utils.js';

function carouselRow(item, document) {
  dedupeResponsive(item);
  const img = findImage(item.querySelector('.item-image, .img-wrapper') || item);
  const text = extractContent(item.querySelector('.item-text') || item, document);
  return [img || '', text.length ? text : ''];
}

function cardRow(cardEl, document) {
  const card = extractCorningCard(cardEl, document);
  const text = [...card.meta];
  if (card.title) text.push(linkedHeading(card.title, card.ctas.length ? '' : card.href, 3, document));
  text.push(...card.description);
  if (card.ctas.length) {
    text.push(...card.ctas);
  } else if (card.href) {
    const more = cardEl.querySelector('.card-more');
    if (more && normText(more.textContent)) {
      const a = document.createElement('a');
      a.setAttribute('href', card.href);
      a.textContent = normText(more.textContent);
      text.push(linkParagraph(a, document));
      // title link is redundant when the CTA carries the href
      const h = text.find((n) => /^H\d$/.test(n.tagName));
      if (h && h.querySelector('a')) h.textContent = h.textContent;
    }
  }
  return [card.image || '', text.length ? text : ''];
}

export default function parse(element, { document }) {
  const cells = [];

  const cards = [...element.querySelectorAll('.cq-cards-card')];
  const slides = [...element.querySelectorAll('.slick-slide, .carousel .item, :scope > .item')]
    .filter((s) => !s.classList.contains('slick-cloned'));
  const accordion = [...element.querySelectorAll('li.accordion-item')];

  if (cards.length) {
    cards.forEach((c) => cells.push(cardRow(c, document)));
  } else if (slides.length) {
    const seen = new Set();
    slides.forEach((s) => {
      if ([...seen].some((x) => x.contains(s))) return;
      seen.add(s);
      cells.push(carouselRow(s, document));
    });
  } else if (accordion.length) {
    // intro content before the list becomes a text-only first card
    const list = accordion[0].closest('ul, ol');
    const intro = [];
    let node = list ? list.previousElementSibling : null;
    while (node) {
      intro.unshift(node);
      node = node.previousElementSibling;
    }
    const introContent = intro.flatMap((n) => {
      const wrap = document.createElement('div');
      wrap.append(n);
      return extractContent(wrap, document);
    });
    if (introContent.length) cells.push(['', introContent]);
    accordion.forEach((li) => {
      const title = li.querySelector('.accordion-item-title');
      const body = li.querySelector('.accordion-item-content') || li;
      const text = [];
      if (title) text.push(linkedHeading(normText(title.textContent), '', 3, document));
      text.push(...extractContent(body, document));
      cells.push(['', text]);
    });
  } else {
    const img = findImage(element);
    const text = extractContent(element, document);
    cells.push([img || '', text.length ? text : '']);
  }

  // drop rows with no content at all
  const rows = cells.filter((r) => r.some((c) => c && (typeof c !== 'string' || c.trim())));
  if (!rows.length) rows.push(['', '']);

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-teaser', cells: rows });
  element.replaceWith(block);
}
