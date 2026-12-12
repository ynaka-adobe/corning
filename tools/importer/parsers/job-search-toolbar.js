/* eslint-disable */
/* global WebImporter */

/**
 * Parser: job-search-toolbar
 * Source shape (Corning careers locations, Phenom search-results header):
 *  div > div.phw-d-flex
 *    div[data-ph-at-id="total-jobs-info"][data-ph-at-starting-job-number-text]
 *        [data-ph-at-ending-job-number-text][data-ph-at-total-jobs-text]
 *      span "Showing " | span "1" | span "-" "10" | span[of-text] "of" + span "1306" | span[countLabel] "results"
 *      (spans carry no separating whitespace, so the summary is rebuilt from its parts)
 *    div > ... > select#sortselect[aria-label="Sort by"] > option "Most Relevant" | "Most Recent"
 *        + a[href="javascript:void(0)"] "Filter" (mobile facet toggle, not authorable)
 * Output (blocks/job-search-toolbar/README.md): one row, three cells:
 *   Results summary | Sort options (ul; first is default) | visible sort label (optional)
 */

import { normText } from '../utils/corning-utils.js';

function partText(root, atId) {
  const el = root.querySelector(`[data-ph-at-id="${atId}"]`);
  return el ? normText(el.textContent) : '';
}

function summaryText(info) {
  if (!info) return '';
  const start = info.getAttribute('data-ph-at-starting-job-number-text');
  const end = info.getAttribute('data-ph-at-ending-job-number-text');
  const total = info.getAttribute('data-ph-at-total-jobs-text') || partText(info, 'search-page-top-job-count');
  if (start && end && total) {
    const first = info.querySelector(':scope > span');
    const showing = first && !first.querySelector('[data-ph-at-id]') ? normText(first.textContent) : 'Showing';
    const hyphen = partText(info, 'hyphen-text') || '-';
    const of = partText(info, 'of-text') || 'of';
    const label = partText(info, 'countLabel') || 'results';
    return normText(`${showing} ${start}${hyphen}${end} ${of} ${total} ${label}`);
  }
  // fallback: join the leaf spans with spaces
  const leaves = [...info.querySelectorAll('span')].filter((s) => !s.children.length)
    .map((s) => normText(s.textContent)).filter(Boolean);
  return normText(leaves.join(' ')) || normText(info.textContent);
}

export default function parse(element, { document }) {
  const info = element.querySelector('[data-ph-at-id="total-jobs-info"]')
    || element.querySelector('[data-ph-at-total-jobs-text]');
  const summary = summaryText(info);

  const select = element.querySelector('select[data-ph-at-id="sortby-drop-down"], select#sortselect, select');
  const ul = document.createElement('ul');
  if (select) {
    [...select.querySelectorAll('option')].forEach((opt) => {
      const text = normText(opt.textContent);
      if (!text) return;
      const li = document.createElement('li');
      li.textContent = text;
      ul.append(li);
    });
  }

  // visible label only (the Phenom select is labelled by aria-label, which the block defaults to)
  let sortLabel = '';
  if (select && select.id) {
    const lbl = element.querySelector(`label[for="${select.id}"]`);
    if (lbl && !lbl.closest('.phw-visually-hidden, .sr-only')) sortLabel = normText(lbl.textContent);
  }

  let summaryCell = '';
  if (summary) {
    summaryCell = document.createElement('p');
    summaryCell.textContent = summary;
  }

  const cells = [[summaryCell, ul.children.length ? ul : '', sortLabel]];
  const block = WebImporter.Blocks.createBlock(document, { name: 'job-search-toolbar', cells });
  element.replaceWith(block);
}
