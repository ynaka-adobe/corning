/* eslint-disable */
/* global WebImporter */

/**
 * Parser: cards-article
 * Source (Corning Progress Report related articles):
 *  div.grid-container ... div.cmp-related-articles > .cmp-related-articles__posts > .teaser > div.article-teaser
 *   (.article-teaser__image img, .article-teaser__info [pubDate, category], h4.article-teaser__title,
 *    optional .article-teaser__description, empty overlay a.article-teaser__action-link)
 * The importer drops the empty overlay link before parsing, so the title link is rebuilt from the
 * overlay href when present, else from the article path in the teaser image URL (/_jcr_content/...).
 * Output (blocks/cards-article/README.md): one row per card: cell 1 image,
 *  cell 2 category paragraph, linked headline, date / summary paragraph.
 * Options: dark (dark grid background), alt (two-column sticky grid layout).
 */

import { findImage, normText, absUrl, linkedHeading, extractContent } from '../utils/corning-utils.js';

function articleHref(teaser, img) {
  const link = teaser.querySelector('a.article-teaser__action-link[href], .article-teaser__title a[href], a[href]');
  if (link) return absUrl(link.getAttribute('href'));
  const src = img && (img.getAttribute('src') || (img.querySelector && img.querySelector('img') && img.querySelector('img').getAttribute('src')));
  const m = /^(.*?)\/_jcr_content\//.exec(src || '');
  return m ? absUrl(m[1]) : '';
}

function detectOption(element) {
  const grid = element.matches('.grid-container') ? element : (element.closest('.grid-container') || element.querySelector('.grid-container'));
  const cls = grid ? grid.className : element.className;
  if (/background--?dark|cmp-grid-container--background-(black|dark|navy|blue)/.test(cls)) return 'dark';
  if (/cmp-grid-container--2col|left-sticky/.test(cls)) return 'alt';
  return null;
}

export default function parse(element, { document }) {
  const cells = [];
  const teasers = [...element.querySelectorAll('.article-teaser')];
  const items = teasers.length ? teasers : [...element.querySelectorAll('.teaser, .cmp-teaser')];

  items.forEach((teaser) => {
    const img = findImage(teaser.querySelector('.article-teaser__image, .cmp-teaser__image') || teaser);
    const href = articleHref(teaser, img);
    const text = [];
    const category = teaser.querySelector('.article-teaser__category');
    if (category && normText(category.textContent)) {
      const p = document.createElement('p');
      p.textContent = normText(category.textContent);
      text.push(p);
    }
    const title = teaser.querySelector('.article-teaser__title, .cmp-teaser__title, h1, h2, h3, h4, h5, h6');
    if (title && normText(title.textContent)) text.push(linkedHeading(normText(title.textContent), href, 3, document));
    const date = teaser.querySelector('.article-teaser__pubDate');
    if (date && normText(date.textContent)) {
      const p = document.createElement('p');
      p.textContent = normText(date.textContent);
      text.push(p);
    }
    const desc = teaser.querySelector('.article-teaser__description, .cmp-teaser__description');
    if (desc) text.push(...extractContent(desc.cloneNode(true), document));
    if (img || text.length) cells.push([img || '', text.length ? text : '']);
  });

  if (!cells.length) cells.push(['', '']);
  const option = detectOption(element);
  const name = option ? `cards-article (${option})` : 'cards-article';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
