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
 * Marks link-only paragraphs as card CTAs so they can be pinned to the card bottom.
 * @param {Element} body
 */
function decorateCtas(body) {
  body.querySelectorAll(':scope > p').forEach((p) => {
    const links = p.querySelectorAll('a');
    if (links.length && [...links].map((a) => a.textContent).join('').trim() === p.textContent.trim()) {
      p.classList.add('cards-teaser-card-cta');
    }
  });
  const ctas = body.querySelectorAll('.cards-teaser-card-cta');
  if (ctas.length) ctas[0].classList.add('cards-teaser-card-cta-first');
}

/**
 * Teaser cards: optional image, heading, text and a "Learn More"/"Watch Now" link or button.
 * Contract: one row per card. Cell 1: image (optional; omit or leave empty for text cards).
 * Cell 2: heading, text paragraphs, link/button paragraph.
 * Options: centered, centered-2, grey, light, dark, alt-2.
 * @param {Element} block
 */
export default function decorate(block) {
  const headingFirst = block.classList.contains('alt-2');
  const ul = document.createElement('ul');
  ul.className = 'cards-teaser-list';
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-teaser-card';
    [...row.children].forEach((cell) => {
      const hasPicture = !!cell.querySelector('picture');
      const hasText = !!cell.textContent.trim();
      if (hasPicture && !hasText) {
        cell.className = 'cards-teaser-card-image';
      } else if (!hasPicture && !hasText) {
        return;
      } else {
        cell.className = 'cards-teaser-card-body';
        decorateCtas(cell);
      }
      li.append(cell);
    });
    if (headingFirst) {
      // alt-2: heading sits above the image
      const heading = li.querySelector('.cards-teaser-card-body > :is(h1, h2, h3, h4, h5, h6)');
      if (heading && li.querySelector('.cards-teaser-card-image')) {
        heading.classList.add('cards-teaser-card-title');
        li.prepend(heading);
      }
    }
    if (li.children.length) ul.append(li);
  });
  optimizeImages(ul);
  block.replaceChildren(ul);
}
