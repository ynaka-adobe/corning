import { createOptimizedPicture } from '../../scripts/aem.js';

const VIDEO_URL = /(youtube\.com|youtu\.be|vimeo\.com|\.mp4(\?|#|$)|\.webm(\?|#|$))/i;

/**
 * Returns an embeddable URL/type for a video link, or null when unsupported.
 * @param {string} href
 */
function getVideoSource(href) {
  let url;
  try {
    url = new URL(href, window.location.href);
  } catch (e) {
    return null;
  }
  const host = url.hostname.replace(/^www\./, '');
  if (host === 'youtu.be' || host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
    let id = '';
    if (host === 'youtu.be') [, id] = url.pathname.split('/');
    else if (url.pathname.startsWith('/embed/')) [, , id] = url.pathname.split('/');
    else if (url.pathname.startsWith('/shorts/')) [, , id] = url.pathname.split('/');
    else id = url.searchParams.get('v') || '';
    return id ? { type: 'iframe', src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` } : null;
  }
  if (host.endsWith('vimeo.com')) {
    const id = url.pathname.split('/').filter(Boolean).pop();
    return id && /^\d+$/.test(id) ? { type: 'iframe', src: `https://player.vimeo.com/video/${id}` } : null;
  }
  if (/\.(mp4|webm)$/i.test(url.pathname)) return { type: 'video', src: url.href };
  return null;
}

function buildPlayer(source, title, autoplay) {
  if (source.type === 'iframe') {
    const iframe = document.createElement('iframe');
    const src = new URL(source.src);
    if (autoplay) src.searchParams.set('autoplay', '1');
    iframe.src = src.href;
    iframe.title = title || 'Video';
    iframe.loading = 'lazy';
    iframe.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    iframe.allowFullscreen = true;
    return iframe;
  }
  const video = document.createElement('video');
  video.controls = true;
  video.preload = 'metadata';
  video.playsInline = true;
  if (autoplay) video.autoplay = true;
  const sourceEl = document.createElement('source');
  sourceEl.src = source.src;
  sourceEl.type = source.src.toLowerCase().includes('.webm') ? 'video/webm' : 'video/mp4';
  video.append(sourceEl);
  if (title) video.setAttribute('aria-label', title);
  return video;
}

/**
 * Turns a cell holding a video link (optionally with a poster picture) into a player.
 * Returns true when the cell was converted.
 */
function decorateVideoCell(col) {
  const links = [...col.querySelectorAll('a[href]')].filter((a) => VIDEO_URL.test(a.href));
  if (links.length !== 1) return false;
  const link = links[0];
  const source = getVideoSource(link.href);
  if (!source) return false;

  // only treat as a video cell when nothing but the link and an optional poster is authored
  const clone = col.cloneNode(true);
  clone.querySelectorAll('a[href], picture').forEach((el) => el.remove());
  if (clone.textContent.trim()) return false;

  const title = link.title || (link.textContent.trim() !== link.href ? link.textContent.trim() : '');
  const poster = col.querySelector('picture');
  const wrapper = document.createElement('div');
  wrapper.className = 'columns-media-video';

  if (poster) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'columns-media-video-play';
    button.setAttribute('aria-label', title ? `Play video: ${title}` : 'Play video');
    button.append(poster);
    button.addEventListener('click', () => {
      wrapper.replaceChildren(buildPlayer(source, title, true));
      wrapper.classList.add('is-playing');
    }, { once: true });
    wrapper.append(button);
  } else if (source.type === 'iframe' && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        observer.disconnect();
        wrapper.append(buildPlayer(source, title, false));
      }
    }, { rootMargin: '200px' });
    observer.observe(wrapper);
  } else {
    wrapper.append(buildPlayer(source, title, false));
  }

  col.replaceChildren(wrapper);
  col.classList.add('columns-media-video-col');
  return true;
}

/**
 * loads and decorates the block
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const firstRow = block.firstElementChild;
  const cols = firstRow ? [...firstRow.children] : [];
  block.classList.add(`columns-media-${cols.length}-cols`);

  [...block.children].forEach((row) => {
    row.classList.add('columns-media-row');
    [...row.children].forEach((col) => {
      if (decorateVideoCell(col)) return;
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1 && !picWrapper.textContent.trim()) {
          // picture is the only content in the column
          picWrapper.classList.add('columns-media-img-col');
          return;
        }
      }
      if (!col.classList.contains('columns-media-img-col')) col.classList.add('columns-media-text-col');
    });
  });

  block.querySelectorAll('.columns-media-text-col').forEach((col) => {
    const title = col.querySelector('h1, h2, h3, h4, h5, h6');
    if (title) title.classList.add('columns-media-title');
    // a paragraph holding nothing but a single link is the call to action
    col.querySelectorAll('p').forEach((p) => {
      const links = p.querySelectorAll('a[href]');
      if (links.length === 1 && p.textContent.trim() === links[0].textContent.trim()) {
        p.classList.add('columns-media-cta');
      }
    });
  });

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
}
