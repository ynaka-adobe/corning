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
 * Tags paragraphs before the first heading as eyebrow (category) and after it as meta/text.
 * @param {Element} body
 */
function decorateBody(body) {
  const heading = body.querySelector('h1, h2, h3, h4, h5, h6');
  if (!heading) return;
  heading.classList.add('cards-article-card-title');
  let el = heading.previousElementSibling;
  while (el) {
    if (el.tagName === 'P') el.classList.add('cards-article-card-eyebrow');
    el = el.previousElementSibling;
  }
  el = heading.nextElementSibling;
  while (el) {
    if (el.tagName === 'P') el.classList.add('cards-article-card-meta');
    el = el.nextElementSibling;
  }
}

/**
 * Article teaser cards: image + optional category, headline, date or summary.
 * Options: alt (two-column grid with category), dark (dark three-column grid with summary).
 * @param {Element} block
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-article-card';
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      const isImage = div.querySelector('picture')
        && div.textContent.trim() === '';
      if (isImage) {
        div.className = 'cards-article-card-image';
      } else if (div.textContent.trim() === '' && !div.children.length) {
        div.remove();
      } else {
        div.className = 'cards-article-card-body';
        decorateBody(div);
      }
    });
    if (li.children.length) ul.append(li);
  });
  optimizeImages(ul);
  block.replaceChildren(ul);
}
