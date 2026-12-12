/* eslint-disable */
/* global WebImporter */

/**
 * Shared helpers for Corning import parsers (all templates).
 * Pure DOM helpers: no site chrome removal (that lives in transformers).
 */

export const VIDEO_FILE_RE = /\.(mp4|webm|ogg|m3u8)(\?|#|$)/i;
const ORIGIN = 'https://www.corning.com';

export function absUrl(url) {
  if (!url) return url;
  try {
    return new URL(url, ORIGIN).href;
  } catch (e) {
    return url;
  }
}

export function hasRealText(el) {
  return !!el && el.textContent.replace(/ /g, ' ').trim().length > 0;
}

export function normText(s) {
  return (s || '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
}

/**
 * Corning renders the same text twice (desktop + device/tablet copies) and CTAs twice
 * (desktop-only + mobile-only). Keep one copy (desktop) of each.
 */
export function dedupeResponsive(root) {
  if (!root || !root.querySelectorAll) return;
  root.querySelectorAll('.visible-device, .visible-tablet, .visible-mobile, .hidden-desktop').forEach((el) => {
    const parent = el.parentElement;
    if (!parent) return;
    const desktop = [...parent.children].find((c) => c !== el
      && (c.classList.contains('visible-desktop') || c.classList.contains('visible-non-mobile')));
    if (desktop || !hasRealText(el)) el.remove();
  });
  root.querySelectorAll('a.mobile-only').forEach((a) => {
    const parent = a.parentElement;
    if (!parent) return;
    const desktop = [...parent.querySelectorAll('a.desktop-only')]
      .find((d) => d.getAttribute('href') === a.getAttribute('href'));
    if (desktop) a.remove();
  });
  root.querySelectorAll('.mobiletitle').forEach((el) => el.remove());
}

/** <p><a href>text</a></p> built from a source link (drops tracking classes, icons). */
export function linkParagraph(link, document) {
  const a = document.createElement('a');
  a.href = absUrl(link.getAttribute('href'));
  a.textContent = normText(link.textContent);
  const title = link.getAttribute('title');
  if (title) a.title = title;
  const p = document.createElement('p');
  p.append(a);
  return p;
}

function isUsableHref(href) {
  if (!href) return false;
  const h = href.trim();
  return h && h !== '#' && !h.startsWith('#') && !/^javascript:/i.test(h) && !/^https?:\/\/\s*$/i.test(h);
}

/** Resolves a video URL from Corning video markup (iframes, modal triggers, AEM video). */
export function findVideoUrl(root) {
  if (!root) return null;
  const iframe = root.querySelector('iframe[src*="youtube"], iframe[src*="youtu.be"], iframe[src*="vimeo"], iframe[src*="brightcove"], iframe[data-src]');
  if (iframe) {
    const src = iframe.getAttribute('src') || iframe.getAttribute('data-src');
    const yt = /youtube(?:-nocookie)?\.com\/embed\/([\w-]+)/.exec(src || '');
    if (yt) return `https://www.youtube.com/watch?v=${yt[1]}`;
    if (src) return absUrl(src);
  }
  const remote = root.querySelector('[data-load-remote]');
  if (remote) {
    const raw = remote.getAttribute('data-load-remote');
    try {
      const u = new URL(raw, ORIGIN);
      const type = u.searchParams.get('type');
      const id = u.searchParams.get('id');
      if (type === 'youtube' && id) return `https://www.youtube.com/watch?v=${id}`;
      if (type === 'brightcove' && id) {
        const acc = u.searchParams.get('accountId');
        const pid = u.searchParams.get('pid') || 'default';
        if (acc) return `https://players.brightcove.net/${acc}/${pid}_default/index.html?videoId=${id}`;
      }
      if (type === 'vimeo' && id) return `https://vimeo.com/${id}`;
    } catch (e) { /* ignore */ }
  }
  const aem = root.querySelector('[data-video-id*=".mp4"], [data-video-id*=".webm"]');
  if (aem) {
    const id = aem.getAttribute('data-video-id').replace(/-media$/, '');
    return absUrl(id);
  }
  const ytId = root.querySelector('[data-video-type="youtube"][data-video-id], [data-youtube-id]');
  if (ytId) {
    const id = ytId.getAttribute('data-video-id') || ytId.getAttribute('data-youtube-id');
    if (id && /^[\w-]{6,}$/.test(id)) return `https://www.youtube.com/watch?v=${id}`;
  }
  const video = root.querySelector('video source[src], video[src]');
  if (video) return absUrl(video.getAttribute('src'));
  const link = [...root.querySelectorAll('a[href]')].find((a) => VIDEO_FILE_RE.test(a.getAttribute('href'))
    || /youtube\.com\/watch|youtu\.be\//.test(a.getAttribute('href')));
  return link ? absUrl(link.getAttribute('href')) : null;
}

export function videoLink(url, document) {
  const a = document.createElement('a');
  a.href = url;
  a.textContent = url;
  return a;
}

/** First meaningful image (picture preferred) inside root, skipping icons/thumb navs. */
export function findImage(root) {
  if (!root) return null;
  const pics = [...root.querySelectorAll('picture')].filter((p) => p.querySelector('img'));
  if (pics.length) return pics[0];
  const imgs = [...root.querySelectorAll('img')].filter((img) => {
    const src = img.getAttribute('src') || '';
    return src && !src.startsWith('data:') && !img.closest('.flex-control-nav, .slick-dots');
  });
  return imgs[0] || null;
}

const BLOCK_TAGS = new Set(['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P', 'UL', 'OL', 'TABLE', 'BLOCKQUOTE', 'PRE', 'HR']);

/**
 * Generic content extraction in document order: headings, paragraphs, lists, tables,
 * blockquotes, CTA links (as link paragraphs), and optionally images/pictures.
 * Raw text directly inside a div becomes a paragraph. Returns new/moved nodes.
 * @param {Element} root
 * @param {Document} document
 * @param {{ images?: boolean, skip?: string }} opts
 */
export function extractContent(root, document, opts = {}) {
  const out = [];
  if (!root) return out;
  const { images = false, skip = '' } = opts;
  dedupeResponsive(root);

  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const t = normText(child.textContent);
        if (t && node.nodeType === 1 && !BLOCK_TAGS.has(node.tagName)) {
          const p = document.createElement('p');
          p.textContent = t;
          out.push(p);
        }
        return;
      }
      if (child.nodeType !== 1) return;
      const el = child;
      const tag = el.tagName;
      if (skip && el.matches(skip)) return;
      // embedded map widgets (Google Maps) carry keyboard-help tables and control text
      if (el.matches('.gm-style, .gmnoprint, .gm-style-cc, [class*="map-canvas"], [id*="map-canvas"]')) return;
      if (/^(SCRIPT|STYLE|NOSCRIPT|BUTTON|INPUT|SELECT|TEXTAREA|SVG|IFRAME|FORM|LABEL)$/.test(tag)) return;
      if (tag === 'PICTURE' || tag === 'IMG') {
        if (images) {
          const src = tag === 'IMG' ? el.getAttribute('src') : 'pic';
          if (src && !String(src).startsWith('data:')) out.push(el);
        }
        return;
      }
      if (tag === 'A' && el.querySelector('h1, h2, h3, h4, h5, h6, p, div, ul, ol')) {
        // block-level content wrapped in a link (whole-tile links): keep the content
        walk(el);
        return;
      }
      if (tag === 'A' && !el.closest('p, li, h1, h2, h3, h4, h5, h6, td, th')) {
        if (images && el.querySelector('img, picture') && !hasRealText(el)) {
          walk(el);
          return;
        }
        if (hasRealText(el) && isUsableHref(el.getAttribute('href'))) out.push(linkParagraph(el, document));
        return;
      }
      if (tag === 'TABLE') {
        out.push(el);
        return;
      }
      if (BLOCK_TAGS.has(tag)) {
        if (/^H[1-6]$/.test(tag)) {
          // headings that merely wrap empty paragraphs are authoring artefacts
          if (!hasRealText(el)) return;
          if (el.querySelector('p, div')) {
            const h = document.createElement(tag.toLowerCase());
            const links = [...el.querySelectorAll('a[href]')].filter((a) => hasRealText(a));
            if (links.length === 1 && normText(links[0].textContent) === normText(el.textContent)
              && isUsableHref(links[0].getAttribute('href'))) {
              const a = document.createElement('a');
              a.href = absUrl(links[0].getAttribute('href'));
              a.textContent = normText(links[0].textContent);
              h.append(a);
            } else {
              h.textContent = normText(el.textContent);
            }
            out.push(h);
            return;
          }
        }
        if (tag === 'P' || /^H[1-6]$/.test(tag)) {
          if (images && el.querySelector('img, picture')) {
            el.querySelectorAll('picture, img').forEach((m) => {
              if (m.tagName === 'IMG' && m.closest('picture')) return;
              out.push(m);
            });
          }
          if (!hasRealText(el)) return;
          // strip leftover icons/empty anchors
          el.querySelectorAll('a').forEach((a) => {
            if (!hasRealText(a) && !a.querySelector('img')) a.remove();
            else if (!isUsableHref(a.getAttribute('href'))) a.replaceWith(...a.childNodes);
            else if (a.getAttribute('href')) a.setAttribute('href', absUrl(a.getAttribute('href')));
          });
        } else if (!hasRealText(el) && !el.querySelector('img, picture')) {
          return;
        }
        out.push(el);
        return;
      }
      // inline-only container (text with <b>/<a>/<br>): one paragraph, inline markup kept
      if (/^(DIV|SPAN|SECTION|ARTICLE|ASIDE|B|STRONG|EM|I|FONT|CENTER)$/.test(tag) && hasRealText(el)
        && !el.querySelector('div, p, h1, h2, h3, h4, h5, h6, ul, ol, table, blockquote, img, picture, section, article, aside, form, iframe, video')) {
        const p = document.createElement('p');
        p.innerHTML = el.innerHTML.trim();
        p.querySelectorAll('a').forEach((a) => {
          if (!isUsableHref(a.getAttribute('href'))) a.replaceWith(...a.childNodes);
          else a.setAttribute('href', absUrl(a.getAttribute('href')));
        });
        p.querySelectorAll('span, font, i[class]').forEach((x) => {
          if (x.tagName === 'I' && !hasRealText(x)) x.remove();
          else if (x.tagName !== 'I') x.replaceWith(...x.childNodes);
        });
        if (hasRealText(p)) out.push(p);
        return;
      }
      walk(el);
    });
  };
  walk(root);
  return out;
}

/** Slugify text for fragment paths. */
export function slugify(text) {
  return normText(text).toLowerCase()
    .normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'item';
}

/** Page path (no extension, no trailing slash) from params.originalURL. */
export function pagePath(params, document) {
  try {
    const raw = (params && params.originalURL)
      || (document && document.location && /^https?:/.test(document.location.href) && document.location.href)
      || (document && /^https?:/.test(document.baseURI || '') && document.baseURI);
    const u = new URL(raw);
    return u.pathname.replace(/\/$/, '').replace(/\.html?$/, '') || '/index';
  } catch (e) {
    return '/index';
  }
}

/**
 * Extracts one Corning "cards" component card (div.cq-cards-card / div.card):
 * image, title, title href, default description, eyebrow/meta, CTA links.
 * Responsive truncated description copies (card-description--35/50/...) are ignored.
 */
export function extractCorningCard(card, document) {
  const result = {
    image: null, title: '', href: '', description: [], meta: [], ctas: [],
  };
  if (!card) return result;
  result.image = findImage(card.querySelector('.card__media, .card-image, .media') || card);
  const titleEl = card.querySelector('.card-title, .card__title, h1, h2, h3, h4, h5, h6');
  result.title = titleEl ? normText(titleEl.textContent) : '';
  // href: anchor wrapping the content/title, else wrapping the image
  const hrefEl = (titleEl && titleEl.closest('a[href]'))
    || card.querySelector('a.card__wrap[href]#cardDesc, a.card__wrap[href]')
    || card.querySelector('a[href]:not(.card__link)');
  result.href = hrefEl ? absUrl(hrefEl.getAttribute('href')) : '';
  const desc = card.querySelector('.card-description--default') || card.querySelector('.card-description');
  if (desc) result.description = extractContent(desc.cloneNode(true), document);
  card.querySelectorAll('.card-eyebrow, .card-date, .card-meta, .card__date, .card__eyebrow, .card-category').forEach((m) => {
    const t = normText(m.textContent);
    if (t) {
      const p = document.createElement('p');
      p.textContent = t;
      result.meta.push(p);
    }
  });
  card.querySelectorAll('.card-more a[href], a.card__link[href]').forEach((a) => {
    if (!result.ctas.some((c) => c.querySelector('a').getAttribute('href') === absUrl(a.getAttribute('href')))
      && hasRealText(a)) result.ctas.push(linkParagraph(a, document));
  });
  return result;
}

/** Heading element (given level) with optional link. */
export function linkedHeading(text, href, level, document) {
  const h = document.createElement(`h${level || 3}`);
  if (href) {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    h.append(a);
  } else {
    h.textContent = text;
  }
  return h;
}

/**
 * When a selector matches each card of a container separately, the first card parsed
 * collects its following sibling cards (and removes them) so one block holds the set.
 * Returns the list of card elements to render.
 */
export function collectSiblingCards(element, cardSelector) {
  if (!element.matches(cardSelector)) return [...element.querySelectorAll(cardSelector)];
  const cards = [element];
  let next = element.nextElementSibling;
  while (next) {
    const n = next.nextElementSibling;
    if (next.matches(cardSelector)) {
      cards.push(next);
    }
    next = n;
  }
  return cards;
}
