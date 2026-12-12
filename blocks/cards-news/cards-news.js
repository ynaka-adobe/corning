import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Optimizes same-origin, non-SVG images; external or SVG images keep the authored picture.
 * @param {Element} root
 */
function optimizeImages(root) {
  root.querySelectorAll('picture > img').forEach((img, i) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    const width = i === 0 ? '1200' : '750';
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width }]));
  });
}

/**
 * News cards: the first card is featured (image as background with text overlay),
 * the remaining cards are listed beside it.
 * Contract: one row per news item. Cell 1: image (optional). Cell 2: headline, date/type,
 * summary, Read More link.
 * @param {Element} block
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-news-card';
    [...row.children].forEach((cell) => {
      const hasPicture = !!cell.querySelector('picture');
      const hasText = !!cell.textContent.trim();
      if (hasPicture && !hasText) {
        cell.className = 'cards-news-card-image';
      } else if (!hasPicture && !hasText) {
        return;
      } else {
        cell.className = 'cards-news-card-body';
        const textParas = [];
        cell.querySelectorAll('p').forEach((p) => {
          const links = p.querySelectorAll('a');
          if (links.length === 1 && p.textContent.trim() === links[0].textContent.trim()) {
            p.classList.add('cards-news-card-cta');
          } else if (!p.querySelector('picture')) {
            textParas.push(p);
          }
        });
        // a short leading paragraph with digits is the date line; the rest is the summary
        const [firstPara] = textParas;
        if (firstPara && /\d/.test(firstPara.textContent) && firstPara.textContent.trim().length <= 40) {
          firstPara.classList.add('cards-news-card-date');
          textParas.shift();
        }
        textParas.forEach((p) => p.classList.add('cards-news-card-summary'));
      }
      li.append(cell);
    });
    if (li.children.length) ul.append(li);
  });

  const first = ul.firstElementChild;
  if (first) {
    first.classList.add('cards-news-card-featured');
    if (first.querySelector('.cards-news-card-image')) first.classList.add('has-image');
    // featured card spans as many rows as there are listed items beside it
    ul.style.setProperty('--cards-news-rows', Math.max(ul.children.length - 1, 1));
  }
  optimizeImages(ul);
  block.replaceChildren(ul);
}
