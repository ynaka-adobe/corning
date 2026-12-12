/* eslint-disable */
/* global WebImporter */

/**
 * Parser: columns-form
 * Source (Corning Marketo layouts): div.inline-headingdesc > div.marketo__content > .row > .col-*
 *  columns: [image] | text (intro, notes) | the column holding div.marketo-form > form.
 *  The thank-you text lives in the sibling .post-submission container.
 * Output (blocks/columns-form/README.md): one row with 2-3 cells: [image] | text | form cell.
 *  columns-form.js loads the form cell from a fragment link, so the form (a form block built by
 *  the form parser, plus its confirmation) goes to its own fragment document via
 *  params.fragments ({ element, path }) and the cell holds the fragment link.
 * Option: light for the light Marketo layout (layout--03).
 */

import {
  dedupeResponsive, extractContent, findImage, slugify, pagePath,
} from '../utils/corning-utils.js';
import parseForm from './form.js';

const FORM_SEL = '.marketo-form, form';

function fragmentPathFor(formEl, params, document) {
  const f = formEl.matches('form') ? formEl : formEl.querySelector('form');
  const id = f && (f.getAttribute('data-marketo-formid') || (/mktoForm_(\d+)/.exec(f.id || '') || [])[1]);
  const base = id ? `/fragments/forms/marketo-${id}` : `/fragments/forms${pagePath(params || {}, document)}/${slugify(f && f.id ? f.id : 'form')}`;
  return (WebImporter.FileUtils && WebImporter.FileUtils.sanitizePath)
    ? WebImporter.FileUtils.sanitizePath(base) : base;
}

export default function parse(element, { document, params }) {
  dedupeResponsive(element);
  let cols = [...element.querySelectorAll('.row > [class*="col-"]')];
  cols = cols.filter((c) => !cols.some((o) => o !== c && o.contains(c)));
  if (!cols.length) cols = [...element.children];

  const fragmentsList = params && Array.isArray(params.fragments) ? params.fragments : null;
  const cells = [];

  cols.forEach((col) => {
    const formEl = col.querySelector(FORM_SEL);
    if (formEl) {
      const outer = col.querySelector('.marketo-form') || formEl;
      // text around the form in the same column stays in a text cell before the form cell
      const textClone = col.cloneNode(true);
      textClone.querySelectorAll(FORM_SEL).forEach((n) => n.remove());
      const text = extractContent(textClone, document, { images: true });
      if (text.length) cells.push(text);

      // build the form block inside a fragment holder
      const holder = document.createElement('div');
      holder.className = 'marketo baseComponent';
      holder.append(outer.cloneNode(true));
      const container = element.closest('.marketo, .container, #post-submission') || element.parentElement;
      const post = container && container.querySelector('.post-submission');
      if (post) holder.append(post.cloneNode(true));
      const fragment = document.createElement('div');
      fragment.append(holder);
      try {
        parseForm(holder, { document, params });
      } catch (e) { /* keep raw holder */ }

      const path = fragmentPathFor(outer, params, document);
      if (fragmentsList) {
        fragmentsList.push({ element: fragment, path });
        const a = document.createElement('a');
        a.href = path;
        a.textContent = path;
        cells.push([a]);
      } else {
        // no fragment support in this run: keep the form inline so nothing is lost
        cells.push([...fragment.childNodes]);
      }
      return;
    }
    const content = [];
    const onlyImage = col.querySelector('img, picture') && !col.textContent.trim();
    if (onlyImage) {
      const img = findImage(col);
      if (img) content.push(img);
    } else {
      content.push(...extractContent(col, document, { images: true }));
    }
    cells.push(content.length ? content : '');
  });

  if (!cells.length) cells.push('');
  const row = cells.slice(0, 3);
  if (cells.length > 3) {
    // more than 3 columns: merge the extra text columns into the text cell before the form
    const extra = cells.slice(2, -1).flat().filter(Boolean);
    row.splice(0, row.length, cells[0], [...[].concat(cells[1] || []), ...extra], cells[cells.length - 1]);
  }

  const option = element.closest('[class*="layout--03"]') ? 'light' : null;
  const name = option ? `columns-form (${option})` : 'columns-form';
  const block = WebImporter.Blocks.createBlock(document, { name, cells: [row] });
  element.replaceWith(block);
}
