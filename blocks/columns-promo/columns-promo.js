import { createOptimizedPicture } from '../../scripts/aem.js';

const HEADING = 'h1, h2, h3, h4, h5, h6';

function optimizeImages(block) {
  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
}

function wrap(className, nodes) {
  const div = document.createElement('div');
  div.className = className;
  div.append(...nodes);
  return div;
}

/**
 * image option: content before the picture is the column title, the picture
 * becomes the card background and content after it is overlaid on the card.
 * @param {Element} cell
 */
function decorateImageCell(cell) {
  const children = [...cell.children];
  const picIdx = children.findIndex((el) => el.matches('picture') || el.querySelector('picture'));
  if (picIdx < 0) return;
  const before = children.slice(0, picIdx);
  const picHolder = children[picIdx];
  const after = children.slice(picIdx + 1);

  // a picture inside a paragraph may share it with text/links; split them
  const picture = picHolder.matches('picture') ? picHolder : picHolder.querySelector('picture');
  const media = wrap('columns-promo-media', [picture]);
  if (picHolder !== picture && picHolder.textContent.trim()) after.unshift(picHolder);

  const card = wrap('columns-promo-card', [media]);
  if (after.length) card.append(wrap('columns-promo-overlay', after));

  cell.replaceChildren();
  if (before.length) cell.append(wrap('columns-promo-title', before));
  cell.append(card);
}

/**
 * shadow-blue option: leading content (date / location) becomes a banner header,
 * the rest is the card body. With two or more headings the header ends before
 * the second heading; with one heading it is whatever precedes that heading;
 * without a heading the first element is the header.
 * @param {Element} cell
 */
function decorateBannerCell(cell) {
  const children = [...cell.children];
  if (children.length < 2) return;
  const headingIdx = children
    .map((el, i) => (el.matches(HEADING) ? i : -1))
    .filter((i) => i >= 0);
  let split;
  if (headingIdx.length >= 2) [, split] = headingIdx;
  else if (headingIdx.length === 1) [split] = headingIdx;
  else split = 1;
  if (split <= 0) return;
  const header = wrap('columns-promo-header', children.slice(0, split));
  const body = wrap('columns-promo-body', children.slice(split));
  cell.replaceChildren(header, body);
}

/**
 * loads and decorates the block
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const firstRow = block.firstElementChild;
  if (!firstRow) return;
  const colCount = firstRow.children.length;
  block.classList.add(`columns-promo-${colCount}-cols`);
  block.style.setProperty('--columns-promo-cols', colCount);

  optimizeImages(block);

  const isImage = block.classList.contains('image');
  const isBanner = block.classList.contains('shadow-blue');

  [...block.children].forEach((row) => {
    row.classList.add('columns-promo-row');
    [...row.children].forEach((cell) => {
      cell.classList.add('columns-promo-item');
      if (!cell.textContent.trim() && !cell.querySelector('picture')) {
        cell.classList.add('columns-promo-empty');
        return;
      }

      const pics = cell.querySelectorAll('picture');
      if (pics.length === 1 && !cell.textContent.trim()) {
        cell.classList.add('columns-promo-img-col');
        return;
      }

      if (isImage) decorateImageCell(cell);
      else if (isBanner) decorateBannerCell(cell);

      // paragraphs that hold only a link become link rows (styled as boxes in shadow)
      cell.querySelectorAll('p, li').forEach((el) => {
        const a = el.querySelector(':scope > a, :scope > strong > a, :scope > em > a');
        if (a && el.textContent.trim() === a.textContent.trim()) el.classList.add('columns-promo-link');
      });
    });
  });
}
