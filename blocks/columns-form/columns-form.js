import { createOptimizedPicture } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * Returns the fragment path when a cell holds nothing but a single same-site link
 * (e.g. /fragments/forms/newsletter), otherwise null.
 * @param {Element} cell
 * @returns {string|null}
 */
function getFragmentPath(cell) {
  const links = cell.querySelectorAll('a[href]');
  if (links.length !== 1) return null;
  const link = links[0];
  if (cell.textContent.trim() !== link.textContent.trim()) return null;
  if (cell.querySelector('picture, img, form')) return null;
  const url = new URL(link.href, window.location.href);
  if (url.origin !== window.location.origin) return null;
  if (/\.(json|pdf|html?)$/i.test(url.pathname)) return null;
  return url.pathname;
}

/**
 * Picks the column that holds the form: an explicit form / form block,
 * else a fragment-link-only cell, else the last column.
 * @param {Element[]} cols
 * @returns {Element|null}
 */
function findFormCol(cols) {
  if (cols.length < 2) return null;
  return cols.find((col) => col.querySelector('form, .form'))
    || cols.find((col) => getFragmentPath(col))
    || cols[cols.length - 1];
}

function optimizeImages(block) {
  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
}

/**
 * loads and decorates the block
 * @param {Element} block The block element
 */
export default async function decorate(block) {
  const firstRow = block.firstElementChild;
  if (!firstRow) return;
  block.classList.add(`columns-form-${firstRow.children.length}-cols`);

  optimizeImages(block);

  const pending = [];
  [...block.children].forEach((row) => {
    row.classList.add('columns-form-row');
    const cols = [...row.children];
    const formCol = findFormCol(cols);

    cols.forEach((col) => {
      if (col === formCol) {
        col.classList.add('columns-form-form-col');
        const path = getFragmentPath(col);
        if (path) {
          pending.push(loadFragment(path).then((fragment) => {
            if (fragment) col.replaceChildren(...fragment.childNodes);
          }).catch(() => { /* keep authored link as fallback */ }));
        }
        return;
      }
      const pic = col.querySelector('picture');
      const onlyPicture = pic && col.textContent.trim() === ''
        && col.querySelectorAll('picture').length === 1;
      if (onlyPicture) {
        col.classList.add('columns-form-img-col');
      } else if (col.textContent.trim() === '' && !pic) {
        col.classList.add('columns-form-empty-col');
      } else {
        col.classList.add('columns-form-text-col');
      }
    });
  });

  await Promise.all(pending);
}
