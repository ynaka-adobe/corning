/* eslint-disable */
/* global WebImporter */

/**
 * Parser: carousel-hero
 * Source shapes (Corning):
 *  - div.gallery-container (flexslider): ul.slides > li (.image-info h3/p + img), thumbnail nav
 *  - div.visual > section.module-story-snippet-visual: slick .item (img + .item-text)
 *  - div.bannerstandard > section.module-story-banner-standard: slick .item (img.wallpaper + .item-text)
 * Output (blocks/carousel-hero/README.md): one row per slide,
 *  cell 1 = image, cell 2 = eyebrow? + heading + text + CTA links.
 * Option: `thumbnails` for flexslider galleries with thumbnail navigation.
 */

function dedupeResponsive(root) {
  root.querySelectorAll('.visible-device, .visible-tablet, .visible-mobile').forEach((el) => {
    const parent = el.parentElement;
    if (!parent) return;
    const desktop = [...parent.children].find((c) => c !== el
      && c.classList.contains('visible-desktop') && c.tagName === el.tagName);
    if (desktop || !el.textContent.trim()) el.remove();
  });
}

function cleanLink(link, document) {
  const a = document.createElement('a');
  a.href = link.getAttribute('href');
  a.textContent = link.textContent.replace(/\s+/g, ' ').trim();
  const p = document.createElement('p');
  p.append(a);
  return p;
}

function hasRealText(el) {
  return el.textContent.replace(/ /g, ' ').trim().length > 0;
}

function buildContent(textRoot, document) {
  const out = [];
  if (!textRoot) return out;
  dedupeResponsive(textRoot);
  const taken = [];
  textRoot.querySelectorAll('h1, h2, h3, h4, h5, h6, p, a[href]').forEach((node) => {
    if (taken.some((t) => t.contains(node))) return;
    const tag = node.tagName.toLowerCase();
    if (tag === 'a') {
      const href = node.getAttribute('href') || '';
      if (!hasRealText(node) || href === '#' || href.startsWith('javascript:')) return;
      out.push(cleanLink(node, document));
      taken.push(node);
      return;
    }
    if (!hasRealText(node)) return;
    // headings that only wrap paragraphs (authoring artefacts) are skipped above via text check
    const links = [...node.querySelectorAll('a[href]')];
    if (tag === 'p' && links.length
      && node.textContent.trim() === links.map((l) => l.textContent).join('').trim()) {
      links.forEach((l) => { if (hasRealText(l)) out.push(cleanLink(l, document)); });
      taken.push(node);
      return;
    }
    const isEyebrow = /^h[1-6]$/.test(tag) && node.closest('.heading')
      && textRoot.querySelector('.item-desc h1, .item-desc h2, .item-desc h3, .item-desc h4');
    const el = document.createElement(isEyebrow ? 'p' : tag);
    el.innerHTML = node.innerHTML.trim();
    out.push(el);
    taken.push(node);
  });
  return out;
}

function slideImage(slide) {
  return slide.querySelector(':scope > img, .item-inner > img, .img-wrapper img, img.wallpaper, picture, img');
}

export default function parse(element, { document }) {
  const cells = [];
  let option = null;

  const gallerySlides = [...element.querySelectorAll('ul.slides > li')]
    .filter((li) => !li.classList.contains('clone'));

  if (gallerySlides.length) {
    if (element.querySelector('.flex-control-thumbs, .flex-control-nav img')) option = 'thumbnails';
    gallerySlides.forEach((li) => {
      const img = li.querySelector(':scope > img, img');
      if (img && /^(undefined|null)?$/i.test((img.getAttribute('alt') || '').trim())) {
        const h = li.querySelector('.image-info h1, .image-info h2, .image-info h3, .image-info h4');
        img.setAttribute('alt', h ? h.textContent.trim() : '');
      }
      const content = buildContent(li.querySelector('.image-info') || li, document);
      const row = [];
      if (img) row.push(img);
      if (content.length) row.push(content);
      if (row.length) cells.push(row.length === 1 ? [row[0]] : row);
    });
  } else {
    let slides = [...element.querySelectorAll('.slick-slide')]
      .filter((s) => !s.classList.contains('slick-cloned'));
    if (!slides.length) slides = [...element.querySelectorAll('.carousel .item, .banner-item')];
    if (!slides.length) {
      // Phenom (careers) splide sliders: loop mode repeats every slide, so keep the first copy of each
      const seen = new Set();
      slides = [...element.querySelectorAll('.splide__slide, .phw-slider-slide')]
        .filter((s) => !s.classList.contains('splide__slide--clone'))
        .filter((s) => {
          const key = s.textContent.replace(/\s+/g, ' ').trim();
          if (!key || seen.has(key)) return false;
          seen.add(key);
          return true;
        });
    }
    if (!slides.length) slides = [element];
    slides.forEach((slide) => {
      const img = slideImage(slide);
      const isPhenom = slide.matches('.splide__slide, .phw-slider-slide');
      const content = buildContent(
        slide.querySelector('.item-text, .banner-item__content, .inner.container') || (isPhenom ? slide : null),
        document,
      );
      if (isPhenom) {
        // Phenom slides keep their quote in a plain text div, which buildContent doesn't collect
        slide.querySelectorAll('div').forEach((d) => {
          if (d.querySelector('div, p, h1, h2, h3, h4, h5, h6, ul, ol, img')) return;
          const text = d.textContent.replace(/\s+/g, ' ').trim();
          if (!text || content.some((n) => n.textContent.includes(text))) return;
          const p = document.createElement('p');
          p.textContent = text;
          content.push(p);
        });
      }
      const row = [];
      if (img) row.push(img);
      if (content.length) row.push(content);
      if (row.length) cells.push(row.length === 1 ? [row[0]] : row);
    });
  }

  // keep a uniform 2-column table when some slides have both image and content
  const maxCols = cells.reduce((m, r) => Math.max(m, r.length), 0);
  if (maxCols === 2) {
    cells.forEach((r) => {
      if (r.length === 1) {
        const only = r[0];
        const isImg = only && only.tagName && /^(IMG|PICTURE)$/.test(only.tagName);
        if (isImg) r.push('');
        else r.unshift('');
      }
    });
  }
  if (!cells.length) cells.push(['']);

  const name = option ? `carousel-hero (${option})` : 'carousel-hero';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
