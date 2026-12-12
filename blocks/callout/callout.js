import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Optimizes same-origin, non-SVG images; keeps the authored picture otherwise.
 * @param {Element} root container to scan
 * @param {boolean} eager load eagerly
 */
function optimizeImages(root, eager) {
  root.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, eager, [{ width: '1200' }]));
  });
}

/**
 * callout: a single highlighted box (heading, text, link) with an optional image.
 * Authored as one or more rows; a cell holding only a picture becomes the media,
 * every other cell's content is merged into the body in authored order.
 * Options: notice (slim strip), dark (image as background, dark overlay panel),
 * blue (image on top, coloured panel).
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const media = document.createElement('div');
  media.className = 'callout-media';
  const body = document.createElement('div');
  body.className = 'callout-body';

  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      const hasPicture = !!cell.querySelector('picture');
      if (hasPicture && cell.textContent.trim() === '') {
        media.append(...cell.querySelectorAll('picture'));
      } else {
        body.append(...cell.childNodes);
      }
    });
  });

  // wrap stray text nodes so the body only holds elements
  [...body.childNodes].forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.textContent.trim()) {
        const p = document.createElement('p');
        p.textContent = node.textContent.trim();
        node.replaceWith(p);
      } else {
        node.remove();
      }
    }
  });

  const children = [];
  if (media.children.length) {
    block.classList.add('has-media');
    optimizeImages(media, false);
    children.push(media);
  }
  if (body.children.length) children.push(body);
  block.replaceChildren(...children);
}
