/* eslint-disable */
/* global WebImporter */

/**
 * Parser: cards-tile
 * Source shapes (Corning):
 *  - product tiles visual: div.story-wrapper > article > .story-row > div.story-item (img + h3 > a)
 *  - secondary story visual carousel: div.carousel > .slick-slide (not cloned): .item-image img + .item-text h2/p
 *  - collapsed/expanding tiles: div.item-wrapper > div.item (img, .item-text h3/p/CTA, .item-desc detail copy)
 *  - "cards" component full cards (often in a two-column layout): div.cq-cards-card > .card--full
 * Output (blocks/cards-tile/README.md): one row per tile; cell 1 image (optional),
 *  cell 2 heading, optional description, optional link/button.
 * Options: shadow (full cards), stats (image carousel tiles), alt-3 (story snippet expanding tiles),
 *  alt-5 (product expanding tiles); product tile grids use the default.
 */

import {
  dedupeResponsive, extractContent, extractCorningCard, linkedHeading, findImage, normText,
} from '../utils/corning-utils.js';

function uniqueNodes(nodes) {
  const seenText = new Set();
  const seenHref = new Set();
  return nodes.filter((n) => {
    const links = n.querySelectorAll ? [...n.querySelectorAll('a[href]')] : [];
    const isLinkPara = n.tagName === 'P' && links.length === 1 && normText(links[0].textContent) === normText(n.textContent);
    if (isLinkPara) {
      const href = links[0].getAttribute('href');
      if (seenHref.has(href)) return false;
      seenHref.add(href);
      return true;
    }
    const key = `${n.tagName}:${normText(n.textContent)}`;
    const keyText = normText(n.textContent);
    if (!keyText && !(n.querySelector && n.querySelector('img, picture'))) return false;
    if (seenText.has(keyText)) return false;
    seenText.add(keyText);
    return !!key;
  });
}

function tileRow(tile, document) {
  if (tile.matches('.cq-cards-card, .card')) {
    const card = extractCorningCard(tile, document);
    const text = [...card.meta];
    if (card.title) text.push(linkedHeading(card.title, card.ctas.length ? '' : card.href, 3, document));
    text.push(...card.description, ...card.ctas);
    return [card.image || '', text.length ? uniqueNodes(text) : ''];
  }
  dedupeResponsive(tile);
  const img = findImage(tile.querySelector('.img-wrapper, .item-image, :scope > a, :scope > img') || tile);
  const textRoot = tile.cloneNode(true);
  textRoot.querySelectorAll('.img-wrapper, .item-image, .close-btn i, [class*="gradient"]').forEach((n) => n.remove());
  // images are handled in cell 1
  textRoot.querySelectorAll('img, picture').forEach((n) => n.remove());
  let text = extractContent(textRoot, document);
  text = uniqueNodes(text);
  return [img || '', text.length ? text : ''];
}

function detectOption(element, tiles) {
  if (tiles.some((t) => t.querySelector('.card--full') || t.matches('.card--full'))) return 'shadow';
  if (element.querySelector('.item-desc') || element.matches('.item-wrapper')) {
    return element.querySelector('[class*="Product Tiles"]') ? 'alt-5' : 'alt-3';
  }
  if (tiles.some((t) => t.classList.contains('slick-slide'))) return 'stats';
  return null;
}

export default function parse(element, { document }) {
  let tiles = [...element.querySelectorAll('.cq-cards-card')];
  if (!tiles.length) tiles = [...element.querySelectorAll('.story-item')];
  if (!tiles.length) tiles = [...element.querySelectorAll('.slick-slide')].filter((s) => !s.classList.contains('slick-cloned'));
  if (!tiles.length) tiles = [...element.querySelectorAll('.item-wrapper > .item, .tilesVisual .item, .carousel .item')];
  if (!tiles.length) tiles = [element];
  // ignore nested matches
  tiles = tiles.filter((t) => !tiles.some((o) => o !== t && o.contains(t)));

  const option = detectOption(element, tiles);
  const cells = tiles.map((t) => tileRow(t, document))
    .filter((r) => r[0] || (r[1] && r[1].length));
  if (!cells.length) cells.push(['', '']);

  const name = option ? `cards-tile (${option})` : 'cards-tile';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
