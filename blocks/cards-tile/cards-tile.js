import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Optimizes same-origin, non-SVG images; keeps the authored picture otherwise.
 * @param {Element} root container to scan
 */
function optimizeImages(root) {
  root.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
}

/**
 * True when a cell holds only a picture (optionally wrapped in a paragraph or link).
 * @param {Element} cell
 */
function isImageCell(cell) {
  return !!cell.querySelector('picture') && cell.textContent.trim() === '';
}

/**
 * Marks body paragraphs: a link-only paragraph is the CTA; any text paragraph that
 * follows the summary or the CTA is the longer (expanded) description.
 * @param {Element} body
 */
function markParagraphs(body) {
  let seenText = false;
  let seenCta = false;
  body.querySelectorAll(':scope > p').forEach((p) => {
    const link = p.querySelector('a[href]');
    if (link && p.textContent.trim() === link.textContent.trim()) {
      p.classList.add('cards-tile-card-cta');
      seenCta = true;
    } else if (seenText || seenCta) {
      p.classList.add('cards-tile-card-more');
    } else if (p.textContent.trim() !== '') {
      seenText = true;
    }
  });
}

/**
 * cards-tile: image tiles with heading/text/link content.
 * Each row is one tile: [image] [heading, text, link/button].
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const ul = document.createElement('ul');

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-tile-card';
    const cells = [...row.children];

    cells.forEach((cell) => {
      if (isImageCell(cell)) {
        cell.className = 'cards-tile-card-image';
      } else if (cell.textContent.trim() !== '' || cell.children.length) {
        cell.className = 'cards-tile-card-body';
      } else {
        return; // drop empty cells
      }
      li.append(cell);
    });

    if (!li.children.length) return;
    if (li.querySelector('.cards-tile-card-image')) li.classList.add('has-image');

    // A tile with a single link becomes fully clickable (stretched link).
    const body = li.querySelector('.cards-tile-card-body');
    if (body) markParagraphs(body);
    const links = body ? [...body.querySelectorAll('a[href]')] : [];
    if (links.length === 1) {
      li.classList.add('is-linked');
      links[0].classList.add('cards-tile-card-link');
    }

    ul.append(li);
  });

  optimizeImages(ul);
  ul.style.setProperty('--cards-tile-count', ul.children.length || 1);
  block.replaceChildren(ul);
}
