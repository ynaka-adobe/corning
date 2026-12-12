const VIDEO_RE = /\.(mp4|webm|ogg|m3u8)(\?|#|$)/i;

function isVideoLink(a) {
  try {
    const url = new URL(a.href, window.location.href);
    return VIDEO_RE.test(url.pathname) || VIDEO_RE.test(a.href);
  } catch {
    return false;
  }
}

/**
 * Builds a muted, looping background video with a pause/play toggle.
 * @param {string} src video source URL
 * @param {Element|null} poster optional picture used as poster/fallback
 * @returns {Element} media wrapper
 */
function buildVideo(src, poster) {
  const media = document.createElement('div');
  media.className = 'hero-banner-media';

  const video = document.createElement('video');
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('preload', 'metadata');
  video.setAttribute('aria-hidden', 'true');
  const posterImg = poster?.querySelector('img');
  if (posterImg) video.poster = posterImg.currentSrc || posterImg.src;
  const source = document.createElement('source');
  source.src = src;
  video.append(source);
  media.append(video);

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'hero-banner-video-toggle';
  const setState = (playing) => {
    toggle.setAttribute('aria-label', playing ? 'Pause background video' : 'Play background video');
    toggle.classList.toggle('is-paused', !playing);
  };
  toggle.addEventListener('click', () => {
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  });
  video.addEventListener('play', () => setState(true));
  video.addEventListener('pause', () => setState(false));
  setState(false);
  media.append(toggle);

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    video.autoplay = true;
    video.setAttribute('autoplay', '');
    video.play().catch(() => setState(false));
  }
  return media;
}

/**
 * loads and decorates the block
 * Rows: [optional media row: picture or video link] + content row
 * (eyebrow, heading, text, CTA links). Picture and text may also share one cell.
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const isVideo = block.classList.contains('video');

  // locate media: first picture, and (for any option) a link pointing at a video file
  const picture = block.querySelector('picture');
  const videoLink = [...block.querySelectorAll('a[href]')].find(isVideoLink);

  const content = document.createElement('div');
  content.className = 'hero-banner-content';

  // move every non-media node into the content wrapper, preserving order
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      [...cell.childNodes].forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE && !node.textContent.trim()) return;
        if (node.nodeType === Node.ELEMENT_NODE) {
          if (node === picture || node.contains(picture)) {
            // keep any text that shares the paragraph with the picture
            if (picture && node !== picture) {
              picture.remove();
              if (node.textContent.trim()) content.append(node);
            }
            return;
          }
          if (videoLink && (node === videoLink || node.contains(videoLink))) {
            videoLink.remove();
            if (node.textContent.trim()) content.append(node);
            return;
          }
        }
        content.append(node);
      });
    });
  });

  let media = null;
  if (videoLink && (isVideo || !picture)) {
    media = buildVideo(videoLink.href, picture);
    block.classList.add('has-video');
  } else if (picture) {
    media = document.createElement('div');
    media.className = 'hero-banner-media';
    media.append(picture);
    const img = picture.querySelector('img');
    if (img) {
      img.loading = 'eager';
      img.setAttribute('fetchpriority', 'high');
    }
  }

  // first paragraph before the heading (short, no links) becomes an eyebrow
  const heading = content.querySelector('h1, h2, h3, h4, h5, h6');
  if (heading) {
    const prev = heading.previousElementSibling;
    if (prev && prev.tagName === 'P' && !prev.querySelector('a, picture')) {
      prev.classList.add('hero-banner-eyebrow');
    }
  }

  // CTA links get grouped together
  const ctaParas = [...content.querySelectorAll(':scope > p')].filter((p) => {
    const links = p.querySelectorAll('a');
    return links.length && [...links].map((a) => a.textContent).join('').trim() === p.textContent.trim();
  });
  if (ctaParas.length) {
    const actions = document.createElement('div');
    actions.className = 'hero-banner-actions';
    ctaParas[0].before(actions);
    ctaParas.forEach((p) => actions.append(p));
  }

  block.replaceChildren();
  if (media) block.append(media);
  else block.classList.add('no-image');

  if (content.textContent.trim() || content.querySelector('img, picture')) {
    const inner = document.createElement('div');
    inner.className = 'hero-banner-inner';
    inner.append(content);
    block.append(inner);
  } else {
    block.classList.add('no-content');
  }
}
