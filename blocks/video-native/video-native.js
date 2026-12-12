/*
 * Video Native Block
 * Self-hosted HTML5 video player (mp4/webm) with native controls.
 * Based on https://www.aem.live/developer/block-collection/video
 */

const VIDEO_FILE = /\.(mp4|webm|ogg|mov|m4v)(\?|#|$)/i;

function videoType(href) {
  const ext = new URL(href, window.location.href).pathname.split('.').pop().toLowerCase();
  if (ext === 'mov') return 'video/quicktime';
  if (ext === 'm4v') return 'video/mp4';
  return `video/${ext}`;
}

/**
 * Collect the authored video source(s): links to video files, an authored
 * <video>/<source>, or a plain-text URL. Falls back to the first link.
 */
function findSources(block) {
  const links = [...block.querySelectorAll('a[href]')].map((a) => a.href);
  const fileLinks = links.filter((href) => VIDEO_FILE.test(href));
  if (fileLinks.length) return fileLinks;
  const authored = [...block.querySelectorAll('video[src], source[src]')].map((el) => el.src);
  if (authored.length) return authored;
  const text = block.textContent.trim().split(/\s+/).find((t) => /^https?:\/\/\S+$/.test(t)
    || (t.startsWith('/') && VIDEO_FILE.test(t)));
  if (text) return [text];
  return links.slice(0, 1);
}

function buildVideo(sources, poster, autoplay) {
  const video = document.createElement('video');
  video.setAttribute('controls', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('preload', poster ? 'none' : 'metadata');
  if (poster) video.setAttribute('poster', poster);
  if (autoplay) video.setAttribute('autoplay', '');
  sources.forEach((src) => {
    const source = document.createElement('source');
    source.src = src;
    source.type = videoType(src);
    video.append(source);
  });
  return video;
}

/**
 * loads and decorates the block
 * @param {Element} block The block element
 */
export default async function decorate(block) {
  const sources = findSources(block);
  const placeholder = block.querySelector('picture');
  const posterImg = placeholder && placeholder.querySelector('img');
  // any authored text (title/description) other than the source link itself
  const caption = [...block.querySelectorAll('h1, h2, h3, h4, h5, h6, p')]
    .filter((el) => !el.querySelector('a[href], picture') && el.textContent.trim()
      && !/^https?:\/\/\S+$/.test(el.textContent.trim()));
  const title = caption.length ? caption[0].textContent.trim() : 'Video';

  block.textContent = '';
  if (!sources.length) return;

  const media = document.createElement('div');
  media.className = 'video-native-media';
  block.append(media);

  if (caption.length) {
    const captionEl = document.createElement('div');
    captionEl.className = 'video-native-caption';
    captionEl.append(...caption);
    block.append(captionEl);
  }

  if (placeholder) {
    const poster = document.createElement('div');
    poster.className = 'video-native-placeholder';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'video-native-play';
    button.setAttribute('aria-label', `Play ${title}`);
    button.title = `Play ${title}`;
    poster.append(placeholder, button);
    poster.addEventListener('click', () => {
      const video = buildVideo(sources, posterImg ? posterImg.currentSrc || posterImg.src : '', true);
      if (title) video.setAttribute('aria-label', title);
      media.replaceChildren(video);
      video.focus();
    }, { once: true });
    media.append(poster);
    return;
  }

  // no poster: attach the native player when it nears the viewport
  const observer = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      observer.disconnect();
      const video = buildVideo(sources, '', false);
      if (title) video.setAttribute('aria-label', title);
      media.replaceChildren(video);
    }
  }, { rootMargin: '200px' });
  observer.observe(media);
}
