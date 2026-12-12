/* eslint-disable */
/* global WebImporter */

/**
 * Parser: search-resource-library
 * Source (Corning life-sciences resource library, React "fusion" search app):
 *   div#resource-library-page.search-page
 *     .facet-container h2                         -> "Refine By"
 *     form.product-search input.product-search__input[placeholder]
 *     .sort-by-selection__label-text              -> "Sort By"
 *     select.sort-by-selection__select option     -> Relevance / date / Title
 *     span.product-listing-page__total-results    -> " items found" (count is runtime)
 *   The results grid and the share-by-email modal (.can-close-bg form) are runtime
 *   React UI and are not authored.
 * Output (blocks/search-resource-library/README.md, custom fork of library "search";
 * the README key/value contract supersedes the library single-URL row):
 *   Title | heading;  Placeholder | text;  Sort | options list;  Sort label | text;
 *   Results label | text.  (No results / Source rows have no source equivalent.)
 */

import { normText } from '../utils/corning-utils.js';

export default function parse(element, { document }) {
  const root = element.matches('#resource-library-page, .search-page')
    ? element
    : (element.querySelector('#resource-library-page, .search-page') || element);
  const cells = [];

  const titleEl = root.querySelector('.facet-container h2, .facet-container h3, .fusion-results-wrapper__sidebar h2');
  const title = titleEl ? normText(titleEl.textContent) : '';
  if (title) {
    const h = document.createElement('h2');
    h.textContent = title;
    cells.push(['Title', h]);
  }

  const input = root.querySelector('form.product-search input[placeholder], input.product-search__input');
  const placeholder = input ? normText(input.getAttribute('placeholder')) : '';
  if (placeholder) cells.push(['Placeholder', placeholder]);

  const select = root.querySelector('select.sort-by-selection__select, .sort-by-selection select');
  const options = select
    ? [...select.querySelectorAll('option')].map((o) => normText(o.textContent)).filter(Boolean)
    : [];
  if (options.length) {
    const ul = document.createElement('ul');
    options.forEach((label) => {
      const li = document.createElement('li');
      li.textContent = label;
      ul.append(li);
    });
    cells.push(['Sort', ul]);
  }

  const sortLabelEl = root.querySelector('.sort-by-selection__label-text');
  const sortLabel = sortLabelEl ? normText(sortLabelEl.textContent) : '';
  if (sortLabel) cells.push(['Sort label', sortLabel]);

  const totalEl = root.querySelector('.product-listing-page__total-results');
  // drop the runtime count (digits) so only the label remains
  const resultsLabel = totalEl ? normText(totalEl.textContent.replace(/[\d,.]+/g, ' ')) : '';
  if (resultsLabel) cells.push(['Results label', resultsLabel]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'search-resource-library', cells });
  element.replaceWith(block);
}
