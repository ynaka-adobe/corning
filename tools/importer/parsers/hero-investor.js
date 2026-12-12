/* eslint-disable */
/* global WebImporter */

import { absUrl, normText } from '../utils/corning-utils.js';

/**
 * Parser: hero-investor
 * Source: Corning investor relations (Q4 "evergreen" site) title banner
 *   header#_ctrl0_EvergreenLayoutHeader > section.evergreen-section--banner
 *     .evergreen-page-title h1                       -> page title
 *     .module-stock-header a.module-stock-header_link -> stock quote bar
 *   The banner photo is a CSS custom property (--staticBannerBackgroundImage) in a <style> rule.
 * Output (blocks/hero-investor/README.md):
 *   Row 1 (optional): background image
 *   Row 2: heading (h1)
 *   Row 3 (optional): stock quote bar, one cell per item
 *     (exchange/ticker | price | change | delay/date note). Static authored text, no live feed.
 */

function findBannerImageUrl(element, document) {
  const re = /--staticBannerBackgroundImage\s*:\s*url\(\s*['"]?([^'")]+)['"]?\s*\)/i;
  // inline style on the banner header / ancestors
  let node = element;
  while (node && node.getAttribute) {
    const m = re.exec(node.getAttribute('style') || '');
    if (m) return m[1];
    node = node.parentElement;
  }
  const styles = [...document.querySelectorAll('style')];
  for (const s of styles) {
    const m = re.exec(s.textContent || '');
    if (m) return m[1];
  }
  return null;
}

function toHttps(url) {
  if (!url) return url;
  if (url.startsWith('//')) return `https:${url}`;
  return absUrl(url);
}

function para(document, text) {
  const p = document.createElement('p');
  p.textContent = text;
  return p;
}

export default function parse(element, { document }) {
  const cells = [];

  // Row 1: background image (optional)
  const bgUrl = toHttps(findBannerImageUrl(element, document));
  const existingImg = element.querySelector('picture, img');
  if (existingImg) {
    cells.push([[existingImg.closest('picture') || existingImg]]);
  } else if (bgUrl) {
    const img = document.createElement('img');
    img.src = bgUrl;
    img.alt = '';
    cells.push([[img]]);
  }

  // Row 2: heading
  const titleEl = element.querySelector('h1.evergreen-page-title, .evergreen-page-title h1, h1');
  const h1 = document.createElement('h1');
  h1.textContent = normText(titleEl ? titleEl.textContent : '');
  cells.push([[h1]]);

  // Row 3: stock quote bar
  const stock = element.querySelector('.module-stock-header');
  if (stock) {
    const items = [];
    const link = stock.querySelector('a.module-stock-header_link[href], a[href]');
    const ticker = normText((stock.querySelector('.module-stock-header_description1') || {}).textContent);
    if (ticker) {
      if (link) {
        const a = document.createElement('a');
        a.href = absUrl(link.getAttribute('href'));
        a.textContent = ticker;
        const p = document.createElement('p');
        p.append(a);
        items.push([p]);
      } else {
        items.push([para(document, ticker)]);
      }
    }
    const price = normText((stock.querySelector('.module-stock-header_stock-price') || {}).textContent);
    if (price) items.push([para(document, price)]);
    const change = normText((stock.querySelector('.module-stock-header_change') || {}).textContent);
    if (change) items.push([para(document, change)]);
    const note = stock.querySelector('.module-stock-header_description3');
    if (note) {
      const parts = [...note.children].map((c) => normText(c.textContent)).filter(Boolean);
      if (!parts.length && normText(note.textContent)) parts.push(normText(note.textContent));
      if (parts.length) items.push(parts.map((t) => para(document, t)));
    }
    if (items.length) cells.push(items);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-investor', cells });
  element.replaceWith(block);

  // The banner lives inside the Q4 site <header>, which the cleanup transformer removes after
  // parsing: move the block to the start of <main> so the hero survives.
  const header = block.closest('header');
  if (header) {
    const main = document.querySelector('main');
    if (main) main.prepend(block);
    else header.before(block);
  }
}
