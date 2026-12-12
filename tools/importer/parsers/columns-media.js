/* eslint-disable */
/* global WebImporter */

/**
 * Parser: columns-media
 * Source shapes (Corning):
 *  - div.tabs.story > div.carousel.tabs-carousel: .tab-pane (.item-image img | video modal + article .item-text)
 *  - div.twocol > section.two-column-layout: .col-sm-* columns, one text column + one video/image column
 * Output (blocks/columns-media/README.md): one row per media/text pair, 2 cells
 *  (media cell: picture or video link [+ poster]; text cell: heading, text, links), source order kept.
 */

import {
  dedupeResponsive, extractContent, findImage, findVideoUrl, videoLink,
} from '../utils/corning-utils.js';

/** Builds [mediaCell, textCell] (source order) for one Corning tab pane. */
export function paneRow(pane, document) {
  dedupeResponsive(pane);
  const mediaRoot = pane.querySelector('.item-image') || pane;
  const media = [];
  const video = findVideoUrl(mediaRoot);
  const img = findImage(mediaRoot);
  if (img) media.push(img);
  if (video) media.push(videoLink(video, document));
  const textRoot = pane.querySelector('article .item-text, .item-text, article');
  const text = extractContent(textRoot, document);
  const mediaFirst = !mediaRoot.className.match(/right/i);
  const mediaCell = media.length ? media : '';
  const textCell = text.length ? text : '';
  return mediaFirst ? [mediaCell, textCell] : [textCell, mediaCell];
}

export function paneOption(element, panes) {
  const hasVideo = panes.some((p) => findVideoUrl(p.querySelector('.item-image') || p));
  if (hasVideo) return 'image';
  const tabs = element.closest ? element.closest('[data-tabs-type="wallpapers"]') : null;
  const right = panes.some((p) => /right/i.test((p.querySelector('.item-image') || {}).className || ''));
  if ((tabs || element.matches('[data-tabs-type="wallpapers"]')) && right) return 'background-image';
  return null;
}

function columnHasMedia(col) {
  return !!(findVideoUrl(col) || col.querySelector('picture, img'));
}

export default function parse(element, { document }) {
  const cells = [];
  let option = null;

  const panes = [...element.querySelectorAll('.tab-pane')]
    .filter((p) => !p.classList.contains('slick-cloned'));

  if (panes.length) {
    panes.forEach((pane) => cells.push(paneRow(pane, document)));
    option = paneOption(element, panes);
  } else {
    // two-column layouts: pair columns per .row
    const rows = [...element.querySelectorAll('.row')].filter((r) => r.querySelector(':scope > [class*="col-"]'));
    // Phenom (careers) widgets: the columns are the children of the card grid, not of the widget
    const phenomGrid = rows.length ? null : element.querySelector('.phw-card-block.phw-grid');
    const rowEls = rows.length ? rows : [phenomGrid || element];
    rowEls.forEach((row) => {
      let cols = [...row.querySelectorAll(':scope > [class*="col-"]')];
      if (!cols.length) cols = [...row.children];
      if (!cols.length) return;
      const out = cols.map((col) => {
        dedupeResponsive(col);
        const video = findVideoUrl(col);
        if (video || (columnHasMedia(col) && !col.querySelector('h1, h2, h3, h4, h5, h6, p'))) {
          const media = [];
          const img = findImage(col);
          if (img) media.push(img);
          if (video) media.push(videoLink(video, document));
          return { media: true, cell: media.length ? media : '' };
        }
        const text = extractContent(col, document, { images: true });
        return { media: false, cell: text.length ? text : '' };
      });
      cells.push(out.map((o) => o.cell));
      if (!option) option = out[0] && !out[0].media ? 'borderless-2' : 'borderless-4';
    });
  }

  // uniform column count
  const max = cells.reduce((m, r) => Math.max(m, r.length), 0);
  cells.forEach((r) => { while (r.length < max) r.push(''); });
  if (!cells.length) cells.push(['']);

  const name = option ? `columns-media (${option})` : 'columns-media';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
