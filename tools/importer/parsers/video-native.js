/* eslint-disable */
/* global WebImporter */

/**
 * Parser: video-native
 * Source (Corning): div.video.baseComponent > .web-article-video
 *   > .video[data-attribute="aemvideo"] > video > source[src] (self-hosted .mp4/.webm)
 *   + optional .video-title / .video-caption text and video[poster].
 * Output (blocks/video-native/README.md): one row, one cell holding the optional
 *   poster image, optional title, the video file link, optional caption/description.
 */

import {
  dedupeResponsive, extractContent, findVideoUrl, findImage, absUrl, videoLink, VIDEO_FILE_RE,
} from '../utils/corning-utils.js';

function nativeVideoUrl(root) {
  const sources = [...root.querySelectorAll('video source[src], video[src], embed[src]')]
    .map((el) => el.getAttribute('src'))
    .filter((src) => src && VIDEO_FILE_RE.test(src));
  if (sources.length) return absUrl(sources[0]);
  return findVideoUrl(root);
}

export default function parse(element, { document }) {
  dedupeResponsive(element);
  const content = [];

  // optional poster: <video poster> or an authored poster/placeholder image
  const video = element.querySelector('video');
  const posterSrc = video && video.getAttribute('poster');
  if (posterSrc) {
    const img = document.createElement('img');
    img.src = absUrl(posterSrc);
    img.alt = '';
    content.push(img);
  } else {
    const poster = findImage(element.querySelector('.video-poster, .poster, .video') || document.createElement('div'));
    if (poster) content.push(poster);
  }

  const title = element.querySelector('.video-title');
  if (title) content.push(...extractContent(title.cloneNode(true), document));

  const url = nativeVideoUrl(element);
  if (url) {
    const p = document.createElement('p');
    p.append(videoLink(url, document));
    content.push(p);
  }

  const caption = element.querySelector('.video-caption');
  if (caption) content.push(...extractContent(caption.cloneNode(true), document));

  const cells = [[content.length ? content : '']];
  const block = WebImporter.Blocks.createBlock(document, { name: 'video-native', cells });
  element.replaceWith(block);
}
