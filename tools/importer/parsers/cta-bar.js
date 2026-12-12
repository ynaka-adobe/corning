/* eslint-disable */
/* global WebImporter */

/**
 * Parser: cta-bar
 * Source shapes:
 *  - Corning careers (Phenom "find your fit" widget, phw-find-your-fit-view2):
 *      div > div[aria-live] > ... > div[data-ph-at-id="upload-resume-info"]
 *        h2 ("Get tailored job recommendations based on your interests.")
 *        button ("Get Started" - opens the Phenom resume-upload flow, no href)
 *    plus a hidden (display:none) post-login state ("Currently we dont have enough
 *    information ...") which is not authorable and is ignored.
 *  - Catalog mis-mapping on progress-report listings (crystal-clear): the selector points at
 *    the article-list pagination (div.cmp-article-list__pagination-pages). That is not a CTA
 *    bar; it is handed to the news-list-controls parser so the pagination is kept.
 * Output (blocks/cta-bar/README.md): one row, two cells: [heading/text] [button link(s)].
 */

import { absUrl, normText } from '../utils/corning-utils.js';
import newsListControlsParser from './news-list-controls.js';

const DEFAULT_CTA_URL = 'https://careers.corning.com/us/en/jointalentcommunity';

function isHidden(el, root) {
  let n = el;
  while (n && n !== root.parentElement) {
    const style = (n.getAttribute && n.getAttribute('style')) || '';
    if (/display\s*:\s*none/i.test(style) || (n.hasAttribute && n.hasAttribute('hidden'))) return true;
    n = n.parentElement;
  }
  return false;
}

/** Target for a href-less Phenom button: the talent community (profile / resume) page. */
function buttonTarget(document) {
  const a = [...document.querySelectorAll('a[href*="jointalentcommunity"]')]
    .find((l) => /^https?:/i.test(l.getAttribute('href') || ''));
  return a ? a.getAttribute('href') : DEFAULT_CTA_URL;
}

export default function parse(element, ctx) {
  const { document } = ctx;

  if (element.matches('.cmp-article-list__pagination-pages, .cmp-article-list__pagination, .cmp-article-list-load')
    || element.querySelector('.cmp-article-list__pagination-pages')) {
    newsListControlsParser(element, ctx);
    return;
  }

  // the visible state of the widget
  const scope = element.querySelector('[data-ph-at-id="upload-resume-info"]') || element;

  const textCell = [];
  const heading = [...scope.querySelectorAll('h1, h2, h3, h4, h5, h6')]
    .find((h) => normText(h.textContent) && !isHidden(h, element));
  if (heading) {
    const h = document.createElement(heading.tagName.toLowerCase());
    h.textContent = normText(heading.textContent);
    textCell.push(h);
  } else {
    const p = [...scope.querySelectorAll('p, [data-tag-type="p"]')]
      .find((x) => normText(x.textContent) && !isHidden(x, element));
    if (p) {
      const para = document.createElement('p');
      para.textContent = normText(p.textContent);
      textCell.push(para);
    }
  }

  const ctaCell = [];
  const seen = new Set();
  [...scope.querySelectorAll('a[href], button')].forEach((el) => {
    if (isHidden(el, element)) return;
    const label = normText(el.textContent);
    if (!label || seen.has(label)) return;
    const href = el.tagName === 'A' ? el.getAttribute('href') : '';
    const usable = href && !href.startsWith('#') && !/^javascript:/i.test(href);
    if (el.tagName === 'A' && !usable) return;
    seen.add(label);
    const a = document.createElement('a');
    a.href = usable ? absUrl(href) : buttonTarget(document);
    a.textContent = label;
    const title = el.getAttribute('aria-label');
    if (title && title !== label) a.title = title;
    const p = document.createElement('p');
    p.append(a);
    ctaCell.push(p);
  });

  const cells = [[textCell, ctaCell]];
  const block = WebImporter.Blocks.createBlock(document, { name: 'cta-bar', cells });
  element.replaceWith(block);
}
