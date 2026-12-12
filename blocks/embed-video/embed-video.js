/*
 * Embed Video Block
 * One or more embedded videos (YouTube, Vimeo, or hosted video files),
 * each with optional heading/text above and caption below.
 * Based on https://www.aem.live/developer/block-collection/embed
 */

const VIDEO_FILE = /\.(mp4|webm|ogg|mov)(\?|#|$)/i;
const VIDEO_HOSTS = ['youtube', 'youtu.be', 'vimeo'];

function isVideoUrl(href) {
  return VIDEO_HOSTS.some((host) => href.includes(host)) || VIDEO_FILE.test(href);
}

function toUrl(href) {
  try {
    return new URL(href, window.location.href);
  } catch (e) {
    return null;
  }
}

function wrapIframe(src, title, allow) {
  const wrapper = document.createElement('div');
  wrapper.className = 'embed-video-frame';
  const iframe = document.createElement('iframe');
  iframe.src = src;
  iframe.title = title;
  iframe.setAttribute('allow', allow);
  iframe.setAttribute('allowfullscreen', '');
  iframe.setAttribute('loading', 'lazy');
  wrapper.append(iframe);
  return wrapper;
}

function embedYoutube(url, autoplay, title) {
  const usp = new URLSearchParams(url.search);
  let vid = usp.get('v') || '';
  if (url.hostname.includes('youtu.be')) [, vid] = url.pathname.split('/');
  if (!vid && url.pathname.startsWith('/embed/')) [, , vid] = url.pathname.split('/');
  if (!vid && url.pathname.startsWith('/shorts/')) [, , vid] = url.pathname.split('/');
  const suffix = autoplay ? '&mute=1&autoplay=1' : '';
  const src = vid
    ? `https://www.youtube.com/embed/${encodeURIComponent(vid)}?rel=0${suffix}`
    : url.href;
  return wrapIframe(
    src,
    title || 'Content from YouTube',
    'autoplay; fullscreen; picture-in-picture; encrypted-media; accelerometer; gyroscope',
  );
}

function embedVimeo(url, autoplay, title) {
  const id = url.pathname.split('/').filter(Boolean).pop();
  const suffix = autoplay ? '?muted=1&autoplay=1' : '';
  return wrapIframe(
    `https://player.vimeo.com/video/${encodeURIComponent(id)}${suffix}`,
    title || 'Content from Vimeo',
    'autoplay; fullscreen; picture-in-picture',
  );
}

function embedFile(url, autoplay, title) {
  const wrapper = document.createElement('div');
  wrapper.className = 'embed-video-frame';
  const video = document.createElement('video');
  video.setAttribute('controls', '');
  video.setAttribute('preload', 'metadata');
  video.setAttribute('playsinline', '');
  if (title) video.setAttribute('aria-label', title);
  if (autoplay) {
    video.muted = true;
    video.setAttribute('autoplay', '');
  }
  const source = document.createElement('source');
  source.src = url.href;
  const ext = url.pathname.split('.').pop().toLowerCase();
  source.type = `video/${ext === 'mov' ? 'quicktime' : ext}`;
  video.append(source);
  wrapper.append(video);
  return wrapper;
}

function buildPlayer(href, autoplay, title) {
  const url = toUrl(href);
  if (!url) return null;
  if (href.includes('youtube') || href.includes('youtu.be')) return embedYoutube(url, autoplay, title);
  if (href.includes('vimeo')) return embedVimeo(url, autoplay, title);
  if (VIDEO_FILE.test(href)) return embedFile(url, autoplay, title);
  return wrapIframe(url.href, title || `Content from ${url.hostname}`, 'encrypted-media; fullscreen');
}

function loadPlayer(media, href, autoplay, title) {
  if (media.dataset.loaded === 'true') return;
  const player = buildPlayer(href, autoplay, title);
  if (!player) return;
  media.replaceChildren(player);
  media.dataset.loaded = 'true';
}

/**
 * Find the video link in a row: prefer a link that points at a known video
 * host / file, otherwise the last link in the row. Plain-text URLs are
 * accepted as well (authors sometimes paste the URL unlinked).
 */
function findVideoSource(row) {
  const links = [...row.querySelectorAll('a[href]')];
  const videoLink = links.find((a) => isVideoUrl(a.href));
  if (videoLink) return { href: videoLink.href, el: videoLink };
  const textNode = [...row.querySelectorAll('p, div')]
    .find((el) => !el.children.length && /^https?:\/\/\S+$/.test(el.textContent.trim()));
  if (textNode) return { href: textNode.textContent.trim(), el: textNode };
  if (links.length === 1 && links[0].textContent.trim() === links[0].href) {
    return { href: links[0].href, el: links[0] };
  }
  return null;
}

/** Top-level content element (direct child of a cell) that holds `el`. */
function topLevel(el, row) {
  if (el.parentElement === row) return el;
  let node = el;
  while (node.parentElement && node.parentElement.parentElement !== row) {
    node = node.parentElement;
  }
  return node;
}

function decorateItem(row) {
  const source = findVideoSource(row);
  if (!source) return null;

  const item = document.createElement('div');
  item.className = 'embed-video-item';

  const placeholder = row.querySelector('picture');
  const sourceEl = topLevel(source.el, row);

  // flatten the row's cells into an ordered list of content nodes
  // (a cell holding only text is kept whole)
  const nodes = [...row.children]
    .flatMap((cell) => (cell.children.length ? [...cell.childNodes] : [cell]))
    .filter((n) => n.textContent.trim()
      || (n.nodeType === Node.ELEMENT_NODE && n.querySelector('picture, img')));

  const head = document.createElement('div');
  head.className = 'embed-video-head';
  const caption = document.createElement('div');
  caption.className = 'embed-video-caption';

  let seenSource = false;
  nodes.forEach((node) => {
    if (node === sourceEl || (node.contains && node.contains(source.el))) {
      seenSource = true;
      return;
    }
    const holdsPoster = placeholder && (node === placeholder || node.contains?.(placeholder));
    if (holdsPoster) return;
    (seenSource ? caption : head).append(node);
  });

  const heading = head.querySelector('h1, h2, h3, h4, h5, h6')
    || head.querySelector('p, strong');
  const title = heading ? heading.textContent.trim() : (source.el.title || '');

  const media = document.createElement('div');
  media.className = 'embed-video-media';
  media.dataset.loaded = 'false';
  // video hosts/files play at 16:9; any other URL is an embedded page (fixed height)
  media.dataset.type = isVideoUrl(source.href) ? 'video' : 'page';

  if (placeholder) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'embed-video-play';
    const label = title ? `Play video: ${title}` : 'Play video';
    button.setAttribute('aria-label', label);
    button.title = label;
    const poster = document.createElement('div');
    poster.className = 'embed-video-placeholder';
    poster.append(placeholder, button);
    poster.addEventListener('click', () => loadPlayer(media, source.href, true, title));
    media.append(poster);
  } else {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        observer.disconnect();
        loadPlayer(media, source.href, false, title);
      }
    }, { rootMargin: '200px' });
    observer.observe(media);
  }

  if (head.childNodes.length) item.append(head);
  item.append(media);
  if (caption.childNodes.length) item.append(caption);
  return item;
}

/**
 * loads and decorates the block
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const items = [...block.children].map((row) => {
    const item = decorateItem(row);
    if (!item) {
      // no video link: keep the row as plain content
      row.className = 'embed-video-text';
      return row;
    }
    return item;
  });

  block.replaceChildren(...items);
  const count = items.filter((el) => el.classList.contains('embed-video-item')).length;
  if (count > 1) block.classList.add('embed-video-multi');
}
