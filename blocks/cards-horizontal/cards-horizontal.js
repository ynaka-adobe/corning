import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Optimizes same-origin, non-SVG images; external or SVG images keep the authored picture.
 * @param {Element} root
 */
function optimizeImages(root) {
  root.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
}

/**
 * A row is a block heading when it has a single cell holding only headings
 * (and optionally a short intro paragraph) and no image.
 * @param {Element} row
 */
function isHeadingRow(row) {
  if (row.children.length !== 1) return false;
  const cell = row.firstElementChild;
  if (cell.querySelector('picture')) return false;
  const kids = [...cell.children];
  return kids.length > 0 && /^H[1-6]$/.test(kids[0].tagName)
    && kids.every((k) => /^H[1-6]$/.test(k.tagName) || (k.tagName === 'P' && !k.querySelector('a')));
}

/**
 * Horizontal cards: image on the left, linked title + text on the right.
 * Contract: one row per card. Cell 1: image (may be empty). Cell 2: title + text.
 * Optional first row with a single heading cell becomes the block heading.
 * Options: grey (compact thumbnail/logo cards), heading-left (heading column beside the cards).
 * @param {Element} block
 */
export default function decorate(block) {
  const rows = [...block.children];
  let header;
  if (rows.length > 1 && isHeadingRow(rows[0])) {
    header = rows.shift().firstElementChild;
    header.className = 'cards-horizontal-heading';
  }

  const ul = document.createElement('ul');
  rows.forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-horizontal-card';
    const cells = [...row.children];
    cells.forEach((cell, i) => {
      const hasPicture = !!cell.querySelector('picture');
      const isEmpty = !cell.textContent.trim() && !hasPicture;
      if ((hasPicture && !cell.textContent.trim()) || (cells.length > 1 && i === 0 && isEmpty)) {
        cell.className = 'cards-horizontal-card-image';
        if (isEmpty) cell.classList.add('is-empty');
      } else if (isEmpty) {
        return;
      } else {
        cell.className = 'cards-horizontal-card-body';
      }
      li.append(cell);
    });
    if (li.children.length) ul.append(li);
  });
  optimizeImages(ul);

  if (header) {
    block.replaceChildren(header, ul);
    block.classList.add('has-heading');
  } else {
    block.replaceChildren(ul);
  }
}
