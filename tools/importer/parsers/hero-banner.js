/* eslint-disable */
/* global WebImporter */

import carouselHeroParse from './carousel-hero.js';

/**
 * Parser: hero-banner
 * Handles Corning page banners:
 *  - div.bannerContainer > div.banner > div.banner-item (figure picture + .banner-item__content)
 *  - div.bannerstandard > section.module-story-banner-standard (slick .item, img.wallpaper)
 *  - div.visual > section.module-story-snippet-visual (slick .item, img.wallpaper, .item-text)
 * Output (blocks/hero-banner/README.md):
 *  Row 1 (optional): media (picture | video link)
 *  Row 2: content (eyebrow? + heading + text? + CTA links?)
 * Option class derived from source layout classes.
 */

const VIDEO_RE = /\.(mp4|webm|ogg|m3u8)(\?|#|$)/i;

function dedupeResponsive(root) {
  // Corning renders the same text twice (desktop + device/tablet); keep the desktop copy.
  root.querySelectorAll('.visible-device, .visible-tablet, .visible-mobile').forEach((el) => {
    const parent = el.parentElement;
    if (!parent) return;
    const desktop = [...parent.children].find((c) => c !== el
      && c.classList.contains('visible-desktop') && c.tagName === el.tagName);
    if (desktop || !el.textContent.trim()) el.remove();
  });
}

function findFirstItem(element) {
  return element.querySelector('.banner-item')
    || element.querySelector('.slick-slide:not(.slick-cloned)')
    || element.querySelector('.item:not(.slick-cloned)')
    || element;
}

function findMedia(item, document) {
  const picture = item.querySelector('figure picture, .banner-item__media picture, picture');
  if (picture) return picture;
  const img = item.querySelector('img.wallpaper, .img-wrapper img, .item-inner > img, img');
  return img || null;
}

function findVideoUrl(item) {
  const src = item.querySelector('video source[src], video[src]');
  if (src) return src.getAttribute('src');
  const dataEl = item.querySelector('[data-video-src], [data-video], [data-src*=".mp4"]');
  if (dataEl) {
    const v = dataEl.getAttribute('data-video-src') || dataEl.getAttribute('data-video') || dataEl.getAttribute('data-src');
    if (v && VIDEO_RE.test(v)) return v;
  }
  const link = [...item.querySelectorAll('a[href]')].find((a) => VIDEO_RE.test(a.getAttribute('href')));
  return link ? link.getAttribute('href') : null;
}

function buildContent(item, document) {
  const content = [];
  const textRoot = item.querySelector('.banner-item__content, .item-text, .inner.container') || item;
  dedupeResponsive(textRoot);

  const nodes = textRoot.querySelectorAll('h1, h2, h3, h4, h5, h6, p, a.cta, a[class*="cta"]');
  const seen = new Set();
  nodes.forEach((node) => {
    if (seen.has(node)) return;
    // skip elements nested inside an already-taken element
    if ([...seen].some((s) => s.contains(node))) return;
    if (node.closest('figure, picture')) return;
    const tag = node.tagName.toLowerCase();
    if (tag === 'a') {
      if (!node.textContent.trim()) return;
      const p = document.createElement('p');
      const a = document.createElement('a');
      a.href = node.getAttribute('href');
      a.textContent = node.textContent.trim();
      p.append(a);
      content.push(p);
      seen.add(node);
      return;
    }
    if (!node.textContent.trim()) return;
    if (tag === 'p' && node.querySelector('a') && node.textContent.trim() === [...node.querySelectorAll('a')].map((a) => a.textContent).join('').trim()) {
      // CTA paragraph: rebuild clean links
      node.querySelectorAll('a').forEach((link) => {
        if (!link.textContent.trim()) return;
        const p = document.createElement('p');
        const a = document.createElement('a');
        a.href = link.getAttribute('href');
        a.textContent = link.textContent.trim();
        p.append(a);
        content.push(p);
        seen.add(link);
      });
      seen.add(node);
      return;
    }
    // story-snippet label (.heading .title) above the real heading becomes an eyebrow paragraph
    const isEyebrow = /^h[1-6]$/.test(tag) && node.closest('.heading')
      && textRoot.querySelector('.item-desc h1, .item-desc h2, .item-desc h3, .item-desc h4');
    const el = document.createElement(isEyebrow ? 'p' : tag);
    el.innerHTML = node.innerHTML.trim();
    content.push(el);
    seen.add(node);
  });
  return content;
}

function detectOption(element, item, hasVideo, content) {
  if (hasVideo) return 'video';
  const hasText = content.some((el) => el.textContent.trim());
  if (!hasText) return null;
  const hasCta = content.some((el) => el.tagName === 'P' && el.querySelector('a'));

  const bc = item.querySelector('.banner-item__content');
  if (bc) {
    const cls = bc.className;
    const panel = /background--(?!none)[a-z]+/.test(cls);
    const center = /horizontal--center/.test(cls);
    const darkText = /text--dark/.test(cls);
    if (panel) return center ? 'text-box' : 'text-box-left';
    if (center) return null;
    if (darkText) return 'left-light';
    return hasCta ? 'left-cta' : 'left';
  }

  const align = item.querySelector('.leftAlign, .centerAlign, .rightAlign');
  if (align) {
    // Title banners mark their text colour on the align wrapper ("centerAlign black" = dark text).
    const dark = align.classList.contains('black');
    if (align.classList.contains('centerAlign')) return dark ? 'dark-text' : null;
    const base = hasCta ? 'left-cta' : 'left';
    return dark ? `${base}, dark-text` : base;
  }
  return null;
}

export default function parse(element, ctx) {
  const { document } = ctx;
  // A banner with several real slides is a carousel: hand it to the carousel-hero parser so no
  // slide is dropped (8 of 207 catalog hero banners on content-page-hero).
  const slides = [...element.querySelectorAll('.banner-item')].filter((el) => !el.closest('.slick-cloned'));
  if (slides.length > 1) return carouselHeroParse(element, ctx);
  const item = findFirstItem(element);
  const media = findMedia(item, document);
  const videoUrl = findVideoUrl(item);
  const content = buildContent(item, document);

  const cells = [];
  const mediaCell = [];
  if (media) mediaCell.push(media);
  if (videoUrl) {
    const a = document.createElement('a');
    a.href = videoUrl;
    a.textContent = videoUrl;
    mediaCell.push(a);
  }
  if (mediaCell.length) cells.push([mediaCell]);
  if (content.length) cells.push([content]);
  if (!cells.length) cells.push(['']);

  const option = detectOption(element, item, !!videoUrl, content);
  const name = option ? `hero-banner (${option})` : 'hero-banner';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
