/* eslint-disable */
/* global WebImporter */

/**
 * Parser: tabs-content
 * Source (Corning story tabs): div.tabs.story > nav ul > li (tab labels; desktop/device copies)
 *   + sibling div.carousel.tabs-carousel > .tab-pane (one pane per tab, same order).
 * Output (blocks/tabs-content/README.md): one row per tab, cell 1 = label, cell 2 = panel.
 * Panels hold blocks (image/text pairs, forms), so each panel goes to its own fragment
 * document (params.fragments: { element, path }) and the cell holds the fragment link.
 * Story panes (.item-image + .item-text) become a columns-media block in the fragment
 * (same structure as the columns-media parser); other panes keep their default content.
 * The consumed pane carousel is removed so it is not imported twice.
 * Tabs without a matching pane, but with a real link, become link-only nav rows.
 */

import {
  dedupeResponsive, extractContent, normText, slugify, pagePath, absUrl,
} from '../utils/corning-utils.js';
import { paneRow, paneOption } from './columns-media.js';
import parseForm from './form.js';

const FORM_SELECTOR = 'div.marketo.baseComponent, div.marketo-form, form';

function tabLabel(li) {
  const links = [...li.querySelectorAll('a')];
  const desktop = links.find((a) => a.classList.contains('visible-desktop')) || links[0] || li;
  return normText(desktop.textContent);
}

function buildPanelFragment(pane, document, params) {
  const wrapper = document.createElement('div');
  const isStory = pane.querySelector('.item-image') && pane.querySelector('.item-text, article');
  if (isStory) {
    const cells = [paneRow(pane, document)];
    const option = paneOption(pane, [pane]);
    const name = option ? `columns-media (${option})` : 'columns-media';
    wrapper.append(WebImporter.Blocks.createBlock(document, { name, cells }));
    return wrapper;
  }
  // generic pane: forms become form blocks, the rest stays default content
  dedupeResponsive(pane);
  const holder = document.createElement('div');
  holder.append(...pane.childNodes);
  wrapper.append(holder);
  let forms = [...holder.querySelectorAll(FORM_SELECTOR)];
  forms = forms.filter((f) => !forms.some((o) => o !== f && o.contains(f)));
  forms.forEach((f) => {
    try { parseForm(f, { document, params }); } catch (e) { /* keep raw content */ }
  });
  const blocks = [...holder.querySelectorAll('table')];
  const content = extractContent(holder, document, { images: true });
  wrapper.replaceChildren(...content);
  // extractContent keeps tables (block tables included) in document order
  if (!content.length && blocks.length) wrapper.append(...blocks);
  return wrapper;
}

export default function parse(element, { document, params }) {
  const root = element.closest('.tabs') || element.parentElement || element;
  const items = [...element.querySelectorAll('li')].filter((li) => normText(li.textContent));
  const carousel = root.querySelector(':scope > .tabs-carousel, .tabs-carousel');
  const panes = carousel
    ? [...carousel.querySelectorAll('.tab-pane')].filter((p) => !p.classList.contains('slick-cloned'))
    : [];

  const base = pagePath(params || {}, document);
  const fragmentsList = params && Array.isArray(params.fragments) ? params.fragments : null;
  const used = new Set();
  const cells = [];

  items.forEach((li, i) => {
    const label = tabLabel(li);
    const pane = panes[i];
    if (pane) {
      let slug = slugify(label);
      while (used.has(slug)) slug = `${slug}-${i + 1}`;
      used.add(slug);
      const rawPath = `/fragments/tabs${base}/${slug}`;
      const path = (WebImporter.FileUtils && WebImporter.FileUtils.sanitizePath)
        ? WebImporter.FileUtils.sanitizePath(rawPath) : rawPath;
      const fragment = buildPanelFragment(pane, document, params);
      if (fragmentsList) fragmentsList.push({ element: fragment, path });
      const a = document.createElement('a');
      a.href = path;
      a.textContent = path;
      cells.push([label, a]);
    } else {
      const link = [...li.querySelectorAll('a[href]')]
        .find((x) => x.getAttribute('href') && !x.getAttribute('href').startsWith('#'));
      if (link) {
        const a = document.createElement('a');
        a.href = absUrl(link.getAttribute('href'));
        a.textContent = label;
        cells.push([a, '']);
      } else {
        cells.push([label, '']);
      }
    }
  });

  if (!cells.length) cells.push(['', '']);

  // panes now live in fragments: drop the source carousel so it is not imported again
  if (carousel && panes.length && fragmentsList) carousel.remove();

  const block = WebImporter.Blocks.createBlock(document, { name: 'tabs-content', cells });
  element.replaceWith(block);
}
