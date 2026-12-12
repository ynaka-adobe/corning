/* eslint-disable */
/* global WebImporter */

/**
 * Parser: job-listing
 * Source shape (Corning careers, Phenom "least applied jobs" widget):
 *  div.jobs-list > div.phw-grid-3[role="list"]
 *    div.jobs-list-item[role="listitem"] (one per job)
 *      .jw-job-info h3 > a[href=/job/...]                           title + job URL
 *      .job-field-block > span > span.job-location|job-category|job-reqId|job-type|job-descriptionTeaser
 *          > span[role="text"] > span.phw-visually-hidden ("Location: ") + value
 *      div[data-tag-type="p"].para-p                                 description
 *      div[role="list"] > div[role="listitem"] > a.phw-btn           "Apply Now" CTA
 *                                                 + button (save job, icon only)
 * Output (blocks/job-listing/README.md): one row per job, four cells:
 *   Title (h3 with job link) | Details (ul: location, category, job id) | Description | CTA link
 * Options: `light` (single-column list) when the source list is not a multi-column grid.
 */

import { absUrl, normText } from '../utils/corning-utils.js';

const DETAIL_FIELDS = [
  { cls: 'job-location', label: '' },
  { cls: 'job-category', label: '' },
  { cls: 'job-reqId', label: 'Job ID: ' },
  { cls: 'job-type', label: '' },
];

function fieldValue(item, cls) {
  const field = item.querySelector(`.${cls} [role="text"], .${cls}`);
  if (!field) return '';
  const clone = field.cloneNode(true);
  clone.querySelectorAll('.phw-visually-hidden, .sr-only, svg').forEach((n) => n.remove());
  return normText(clone.textContent);
}

export default function parse(element, { document }) {
  const list = element.matches('[role="list"], .phw-grid') ? element : (element.querySelector('[role="list"]') || element);
  let items = [...list.querySelectorAll('.jobs-list-item')];
  if (!items.length) {
    items = [...list.querySelectorAll(':scope > [role="listitem"]')].filter((i) => i.querySelector('h1, h2, h3, h4, a[href*="/job/"]'));
  }

  const cells = [];
  items.forEach((item) => {
    const titleLink = item.querySelector('.jw-job-info h3 a[href], h3 a[href], h2 a[href], a[href*="/job/"]');
    const titleEl = (titleLink && titleLink.closest('h1, h2, h3, h4, h5, h6')) || item.querySelector('h1, h2, h3, h4, h5, h6');
    const titleText = normText((titleLink || titleEl || {}).textContent || '');
    if (!titleText) return;

    const h3 = document.createElement('h3');
    if (titleLink) {
      const a = document.createElement('a');
      a.href = absUrl(titleLink.getAttribute('href'));
      a.textContent = titleText;
      h3.append(a);
    } else {
      h3.textContent = titleText;
    }

    const ul = document.createElement('ul');
    DETAIL_FIELDS.forEach(({ cls, label }) => {
      const value = fieldValue(item, cls);
      if (!value) return;
      const li = document.createElement('li');
      li.textContent = `${label}${value}`;
      ul.append(li);
    });
    const details = ul.children.length ? ul : '';

    let descText = '';
    const desc = item.querySelector('[data-tag-type="p"].para-p, .para-p, [data-tag-type="p"]');
    if (desc) descText = normText(desc.textContent);
    if (!descText) descText = fieldValue(item, 'job-descriptionTeaser');
    let description = '';
    if (descText) {
      description = document.createElement('p');
      description.textContent = descText;
    }

    let cta = '';
    const ctaLink = [...item.querySelectorAll('a[href]')]
      .find((a) => a !== titleLink && normText(a.textContent) && !a.closest('h1, h2, h3, h4, h5, h6'));
    if (ctaLink) {
      const a = document.createElement('a');
      a.href = absUrl(ctaLink.getAttribute('href'));
      a.textContent = normText(ctaLink.textContent);
      cta = document.createElement('p');
      cta.append(a);
    }

    cells.push([h3, details, description, cta]);
  });

  const isGrid = /phw-grid-[2-9]/.test(list.className || '') || /phw-grid-[2-9]/.test(element.className || '');
  const name = isGrid || !cells.length ? 'job-listing' : 'job-listing (light)';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
