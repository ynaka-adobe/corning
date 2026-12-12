/* eslint-disable */
/* global WebImporter */

/**
 * Parser: cards-news
 * Source (Corning story snippet multi-tile / newsroom):
 *  div.story-wrapper > div.featured (.featured-image img + .featured-item h3/p.credit/p/a.cta)
 *  + article > div.story-row > div.story-item (h3, p.credit date, p.title summary, a.cta)
 * Output (blocks/cards-news/README.md): one row per news item, first row = featured item;
 *  cell 1 = image (featured only, optional), cell 2 = headline, date, summary, Read More link.
 */

import { dedupeResponsive, extractContent, findImage } from '../utils/corning-utils.js';

export default function parse(element, { document }) {
  dedupeResponsive(element);
  const cells = [];

  const featured = element.querySelector('.featured');
  if (featured) {
    const img = findImage(featured.querySelector('.featured-image') || featured);
    const featuredText = (featured.querySelector('.featured-item') || featured).cloneNode(true);
    featuredText.querySelectorAll('article, .story-row, .story-item, .featured-image').forEach((n) => n.remove());
    const text = extractContent(featuredText, document);
    if (img || text.length) cells.push([img || '', text.length ? text : '']);
  }

  const items = [...element.querySelectorAll('.story-item')];
  items.forEach((item) => {
    const img = findImage(item.querySelector('.story-image, .item-image') || document.createElement('div'));
    const text = extractContent(item, document);
    if (text.length || img) cells.push([img || '', text.length ? text : '']);
  });

  if (!cells.length) cells.push(['', '']);
  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-news', cells });
  element.replaceWith(block);
}
