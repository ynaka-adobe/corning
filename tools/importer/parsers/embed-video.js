/* eslint-disable */
/* global WebImporter */

/**
 * Parser: embed-video
 * Source shapes (Corning):
 *  - div.video.baseComponent > .web-article-video (.video iframe YouTube/Vimeo/Brightcove, .video-title, .video-caption)
 *  - two-column layouts holding several video components (side by side)
 *  - div.openmodule.baseComponent > section.open-module (.heading + iframe embedding an interactive page)
 *  - video modal triggers (data-load-remote / data-video-id) and <video> elements
 * Output (blocks/embed-video/README.md): one row per video; the cell holds optional heading/intro,
 *  the video link, optional caption; an optional poster image.
 * Option: side-by-side-2 when several videos sit next to each other in a column layout.
 */

import {
  dedupeResponsive, extractContent, findVideoUrl, absUrl, findImage,
} from '../utils/corning-utils.js';

function videoItems(element) {
  const sel = '.web-article-video, .open-module, .video-modal, [data-load-remote], video';
  let items = [...element.querySelectorAll(sel)];
  if (element.matches(sel)) items.unshift(element);
  items = items.filter((it) => !items.some((o) => o !== it && o.contains(it)));
  if (!items.length) {
    const iframes = [...element.querySelectorAll('iframe[src]')];
    items = iframes.length ? iframes : [element];
  }
  return items;
}

function itemUrl(item) {
  const url = findVideoUrl(item.tagName === 'IFRAME' ? item.parentElement || item : item);
  if (url) return url;
  const iframe = item.tagName === 'IFRAME' ? item : item.querySelector('iframe[src], iframe[data-src]');
  if (iframe) return absUrl(iframe.getAttribute('src') || iframe.getAttribute('data-src'));
  return null;
}

export default function parse(element, { document }) {
  dedupeResponsive(element);
  const cells = [];
  const items = videoItems(element);

  items.forEach((item) => {
    const url = itemUrl(item);
    if (!url) return;
    const content = [];
    const heading = item.querySelector('.heading') || (item.closest('.open-module') || {}).querySelector?.('.heading');
    if (heading) content.push(...extractContent(heading.cloneNode(true), document));
    const title = item.querySelector('.video-title');
    if (title) content.push(...extractContent(title.cloneNode(true), document));
    const poster = findImage(item.querySelector('.video-poster, .poster, .item-image') || document.createElement('div'));
    if (poster) content.push(poster);
    const p = document.createElement('p');
    const a = document.createElement('a');
    a.href = url;
    a.textContent = url;
    p.append(a);
    content.push(p);
    const caption = item.querySelector('.video-caption');
    if (caption) content.push(...extractContent(caption.cloneNode(true), document));
    cells.push([content]);
  });

  if (!cells.length) cells.push(['']);
  const inColumns = !!element.querySelector('.two-column-layout [class*="col-"], .row > [class*="col-"]')
    || !!element.closest('.two-column-layout');
  const option = cells.length > 1 && inColumns ? 'side-by-side-2' : null;
  const name = option ? `embed-video (${option})` : 'embed-video';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
