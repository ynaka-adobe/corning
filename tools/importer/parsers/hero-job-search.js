/* eslint-disable */
/* global WebImporter */

/**
 * Parser: hero-job-search
 * Source shape (Corning careers, Phenom platform):
 *  section.phw-widget#mainbanner > div.phw-g-i-91149Q
 *    figure.phw-img-ctr > img                      (banner image)
 *    .phw-card-block > h1 (title, may contain <br>)
 *                    > div[data-map-id="description"] ("Join us.")
 *                    > section[data-component="global-search"] (Phenom search widget:
 *                        input[placeholder], button "Search"; the form has no action)
 * Output (blocks/hero-job-search/README.md; library Hero: image row + content row):
 *  Row 1 (optional): image
 *  Row 2: heading + optional text
 *  Row 3: search link (href = job search URL with empty `keywords=` param, text = button label)
 *         + plain-text paragraph with the input placeholder
 * Options: `light` (compact bar) when the banner has no image.
 */

import { absUrl, findImage, normText } from '../utils/corning-utils.js';

const DEFAULT_SEARCH = 'https://careers.corning.com/us/en/search-results';
const SEARCH_PARAM = 'keywords';

/** Phenom search-results URL: taken from a page link when present, else the Corning default. */
function searchUrl(document) {
  const link = [...document.querySelectorAll('a[href*="search-results"]')]
    .map((a) => a.getAttribute('href'))
    .find((href) => /^https?:\/\/careers\.corning\.com\/[a-z]{2}\/[a-z]{2}\/search-results/i.test(href || ''));
  let url;
  try {
    url = new URL(link || DEFAULT_SEARCH);
  } catch (e) {
    url = new URL(DEFAULT_SEARCH);
  }
  return `${url.origin}${url.pathname}?${SEARCH_PARAM}=`;
}

export default function parse(element, { document }) {
  const cells = [];
  const searchWidget = element.querySelector('[data-component="global-search"], form');

  // Row 1: banner image (figure.phw-img-ctr), never an image inside the search widget
  const figure = element.querySelector('figure.phw-img-ctr') || element.querySelector('figure');
  let image = findImage(figure || element);
  if (image && searchWidget && searchWidget.contains(image)) image = null;
  if (image) {
    if (image.tagName === 'IMG' && image.getAttribute('src')) {
      image.setAttribute('src', absUrl(image.getAttribute('src')));
    }
    cells.push([image]);
  }

  // Row 2: heading + description text
  const content = [];
  const heading = [...element.querySelectorAll('h1, h2, [data-component="card-title"]')]
    .find((h) => !(searchWidget && searchWidget.contains(h)) && normText(h.textContent));
  if (heading) {
    const h1 = document.createElement('h1');
    // keep the authored line break (e.g. "The company built on<br>breakthroughs")
    heading.childNodes.forEach((n) => {
      if (n.nodeType === 1 && n.tagName === 'BR') h1.append(document.createElement('br'));
      else if (normText(n.textContent)) h1.append(document.createTextNode(normText(n.textContent)));
    });
    content.push(h1);
  }
  element.querySelectorAll('[data-component="card-description"], [data-map-id="description"]').forEach((d) => {
    if (searchWidget && searchWidget.contains(d)) return;
    const t = normText(d.textContent);
    if (!t || content.some((c) => c.tagName === 'P' && c.textContent === t)) return;
    const p = document.createElement('p');
    p.textContent = t;
    content.push(p);
  });
  if (content.length) cells.push([content]);

  // Row 3: search link + placeholder text
  const scope = searchWidget || element;
  const input = scope.querySelector('input[placeholder], input[type="text"], input[type="search"]');
  if (searchWidget || input) {
    const button = scope.querySelector('button.phw-s-search-submit, button[type="submit"], button[aria-label="Search"]');
    const label = (button && normText(button.textContent)) || 'Search';
    const labelEl = scope.querySelector('label');
    const placeholder = (input && normText(input.getAttribute('placeholder')))
      || (labelEl && normText(labelEl.textContent)) || '';
    const a = document.createElement('a');
    a.href = searchUrl(document);
    a.textContent = label;
    const linkP = document.createElement('p');
    linkP.append(a);
    const row = [linkP];
    if (placeholder) {
      const p = document.createElement('p');
      p.textContent = placeholder;
      row.push(p);
    }
    cells.push([row]);
  }

  const name = image ? 'hero-job-search' : 'hero-job-search (light)';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
