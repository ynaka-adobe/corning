/* eslint-disable */
/* global WebImporter */

/**
 * Parser: callout
 * Source shapes (Corning):
 *  - story snippet cards item: div.item > .item-text (h3 > a > p.title, p, CTA)
 *  - related-content featured item: div.featured > div.item (.item-image img + .item-text)
 *  - aside sidebar: div.storyasidesidebar (aside .rte-content)
 *  - "cards" component card: div.cq-cards-card (.card__media + .card-title/.card-description/.card-more)
 * Output (blocks/callout/README.md): optional image row (cell with only the image),
 *  then a body row (heading, text, links) in source order.
 * Options: notice (grey aside), blue (cards on a blue/grey-blue background), dark (dark item).
 */

import {
  dedupeResponsive, extractContent, extractCorningCard, linkedHeading, findImage, findVideoUrl,
} from '../utils/corning-utils.js';

function detectOption(element) {
  const ctx = element.closest('[class*="background--"], [class*="cards__background--"]');
  const cls = `${element.className} ${ctx ? ctx.className : ''} ${(element.querySelector('section') || {}).className || ''}`;
  if (/cards__background--(?!none)[a-zA-Z]+/.test(cls) && /blue/i.test(cls)) return 'blue';
  if (/background--(gray|grey|light)/i.test(cls) || element.matches('.storyasidesidebar, :has(> .module-story-aside-sidebar)')) {
    if (element.querySelector('.module-story-aside-sidebar.background--gray, .background--gray, .background--grey')
      || /background--(gray|grey)/.test(cls)) return 'notice';
  }
  if (/(^|\s)(dark|background--dark)(\s|$)/.test(element.className) || element.querySelector(':scope > .item.dark')) return 'dark';
  return null;
}

export default function parse(element, { document }) {
  dedupeResponsive(element);
  const cells = [];
  let image = null;
  let body = [];

  const cardEl = element.matches('.cq-cards-card, .card') ? element : element.querySelector('.cq-cards-card');
  if (cardEl) {
    const card = extractCorningCard(cardEl, document);
    image = card.image;
    body.push(...card.meta);
    if (card.title) body.push(linkedHeading(card.title, card.href, 3, document));
    body.push(...card.description);
    card.ctas.forEach((c) => body.push(c));
  } else {
    const media = element.querySelector('.item-image');
    if (media) image = findImage(media);
    const video = media ? findVideoUrl(media) : null;
    const textRoot = element.querySelector('.item-text') || element.querySelector('.rte-content, aside') || element;
    body = extractContent(textRoot, document);
    if (video && !body.some((n) => n.querySelector && n.querySelector(`a[href="${video}"]`))) {
      const p = document.createElement('p');
      const a = document.createElement('a');
      a.href = video;
      a.textContent = video;
      p.append(a);
      body.push(p);
    }
    if (!image && !media) {
      const img = findImage(textRoot === element ? element : element);
      // keep inline images that are not part of the text flow
      if (img && !textRoot.contains(img)) image = img;
    }
  }

  if (image) cells.push([image]);
  if (body.length) cells.push([body]);
  if (!cells.length) cells.push(['']);

  const option = detectOption(element);
  const name = option ? `callout (${option})` : 'callout';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
