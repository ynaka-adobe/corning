import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * loads and decorates the block
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const firstRow = block.firstElementChild;
  const cols = firstRow ? [...firstRow.children] : [];
  block.classList.add(`columns-text-${cols.length}-cols`);

  const isIcons = block.classList.contains('icons');

  [...block.children].forEach((row) => {
    row.classList.add('columns-text-row');
    [...row.children].forEach((col) => {
      col.classList.add('columns-text-col');
      if (!col.textContent.trim() && !col.querySelector('picture, img')) {
        col.classList.add('columns-text-empty');
      }
      if (isIcons) {
        // the first picture in a column is its icon
        const pic = col.querySelector('picture');
        if (pic) {
          const holder = pic.parentElement !== col && pic.parentElement.children.length === 1
            && !pic.parentElement.textContent.trim() ? pic.parentElement : pic;
          holder.classList.add('columns-text-icon');
          col.prepend(holder);
        }
      }
    });
  });

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
}
