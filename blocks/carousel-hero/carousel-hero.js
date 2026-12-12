/**
 * carousel-hero
 * Authored contract: one row per slide.
 *   Cell 1: image (optional)
 *   Cell 2: content - optional eyebrow paragraph, heading, text, CTA link(s)
 * A row with a single cell is treated as image-only if it holds a picture,
 * otherwise as content-only.
 * Options (block classes): thumbnails, product-image, image-left, dark,
 * dark-grey, grey-light-image, grey-image. Unknown classes are ignored.
 */

const LABELS = {
  region: 'Carousel',
  controls: 'Carousel Slide Controls',
  prev: 'Previous Slide',
  next: 'Next Slide',
  show: 'Show Slide',
  of: 'of',
  caption: 'Toggle caption',
};

let carouselId = 0;

function getSlides(block) {
  return [...block.querySelectorAll('.carousel-hero-slide')];
}

function updateActiveSlide(block, slideIndex) {
  block.dataset.activeSlide = slideIndex;

  getSlides(block).forEach((slide, idx) => {
    const active = idx === slideIndex;
    slide.setAttribute('aria-hidden', String(!active));
    slide.classList.toggle('is-active', active);
    slide.querySelectorAll('a, button').forEach((el) => {
      if (active) el.removeAttribute('tabindex');
      else el.setAttribute('tabindex', '-1');
    });
  });

  block.querySelectorAll('.carousel-hero-slide-indicator button, .carousel-hero-thumbnail button')
    .forEach((button) => {
      const target = parseInt(button.closest('[data-target-slide]').dataset.targetSlide, 10);
      if (target === slideIndex) {
        button.setAttribute('aria-current', 'true');
        button.parentElement.classList.add('is-active');
      } else {
        button.removeAttribute('aria-current');
        button.parentElement.classList.remove('is-active');
      }
    });

  const activeThumb = block.querySelector('.carousel-hero-thumbnail.is-active');
  const thumbList = block.querySelector('.carousel-hero-thumbnails');
  if (activeThumb && thumbList) {
    thumbList.scrollTo({ top: activeThumb.offsetTop - thumbList.offsetTop, behavior: 'smooth' });
  }
}

export function showSlide(block, slideIndex = 0) {
  const slides = getSlides(block);
  if (!slides.length) return;
  let realIndex = slideIndex;
  if (slideIndex < 0) realIndex = slides.length - 1;
  if (slideIndex >= slides.length) realIndex = 0;
  const activeSlide = slides[realIndex];
  block.querySelector('.carousel-hero-slides').scrollTo({
    top: 0,
    left: activeSlide.offsetLeft,
    behavior: 'smooth',
  });
  updateActiveSlide(block, realIndex);
}

function bindEvents(block) {
  block.querySelectorAll('[data-target-slide] > button').forEach((button) => {
    button.addEventListener('click', () => {
      showSlide(block, parseInt(button.parentElement.dataset.targetSlide, 10));
    });
  });

  block.querySelector('.slide-prev')?.addEventListener('click', () => {
    showSlide(block, parseInt(block.dataset.activeSlide, 10) - 1);
  });
  block.querySelector('.slide-next')?.addEventListener('click', () => {
    showSlide(block, parseInt(block.dataset.activeSlide, 10) + 1);
  });

  const slideObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        updateActiveSlide(block, parseInt(entry.target.dataset.slideIndex, 10));
      }
    });
  }, { root: block.querySelector('.carousel-hero-slides'), threshold: 0.5 });
  getSlides(block).forEach((slide) => slideObserver.observe(slide));
}

function decorateContent(content) {
  // first short paragraph before the heading acts as an eyebrow
  const heading = content.querySelector('h1, h2, h3, h4, h5, h6');
  if (heading) {
    const prev = heading.previousElementSibling;
    if (prev && prev.tagName === 'P' && !prev.querySelector('a, picture')) {
      prev.classList.add('carousel-hero-eyebrow');
    }
  }
  content.querySelectorAll('p').forEach((p) => {
    if (p.querySelector('a') && p.textContent.trim() === p.querySelector('a').textContent.trim()) {
      p.classList.add('carousel-hero-cta');
    }
  });
}

function createSlide(row, slideIndex, id) {
  const slide = document.createElement('li');
  slide.dataset.slideIndex = slideIndex;
  slide.id = `carousel-hero-${id}-slide-${slideIndex}`;
  slide.classList.add('carousel-hero-slide');

  const cells = [...row.querySelectorAll(':scope > div')];
  let imageCell;
  let contentCell;
  if (cells.length === 1) {
    const only = cells[0];
    const onlyPicture = only.querySelector('picture')
      && !only.textContent.trim();
    if (onlyPicture) imageCell = only;
    else contentCell = only;
  } else {
    [imageCell, contentCell] = cells;
    cells.slice(2).forEach((extra) => contentCell.append(...extra.childNodes));
  }

  if (imageCell) {
    imageCell.classList.add('carousel-hero-slide-image');
    slide.append(imageCell);
  }
  if (contentCell && contentCell.textContent.trim()) {
    contentCell.classList.add('carousel-hero-slide-content');
    decorateContent(contentCell);
    slide.append(contentCell);
  } else {
    slide.classList.add('carousel-hero-slide-image-only');
  }

  const heading = slide.querySelector('h1, h2, h3, h4, h5, h6');
  if (heading) {
    if (!heading.id) heading.id = `${slide.id}-title`;
    slide.setAttribute('aria-labelledby', heading.id);
  }
  return slide;
}

function buildThumbnails(slides) {
  const list = document.createElement('ol');
  list.classList.add('carousel-hero-thumbnails');
  slides.forEach((slide, idx) => {
    const item = document.createElement('li');
    item.classList.add('carousel-hero-thumbnail');
    item.dataset.targetSlide = idx;
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', `${LABELS.show} ${idx + 1} ${LABELS.of} ${slides.length}`);
    const img = slide.querySelector('.carousel-hero-slide-image img');
    if (img) {
      const thumb = document.createElement('img');
      thumb.src = img.currentSrc || img.src;
      thumb.alt = '';
      thumb.loading = 'lazy';
      button.append(thumb);
    }
    item.append(button);
    list.append(item);
  });
  return list;
}

function addCaptionToggles(slides) {
  slides.forEach((slide) => {
    const content = slide.querySelector('.carousel-hero-slide-content');
    if (!content) return;
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.classList.add('carousel-hero-caption-toggle');
    toggle.setAttribute('aria-label', LABELS.caption);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      content.classList.toggle('is-expanded', !expanded);
    });
    content.prepend(toggle);
  });
}

export default async function decorate(block) {
  carouselId += 1;
  const id = carouselId;
  block.id = `carousel-hero-${id}`;
  block.setAttribute('role', 'region');
  block.setAttribute('aria-roledescription', LABELS.region);

  const rows = [...block.querySelectorAll(':scope > div')];
  const isSingleSlide = rows.length < 2;
  const hasThumbnails = block.classList.contains('thumbnails');

  const container = document.createElement('div');
  container.classList.add('carousel-hero-slides-container');
  const slidesWrapper = document.createElement('ul');
  slidesWrapper.classList.add('carousel-hero-slides');

  const slides = rows.map((row, idx) => {
    const slide = createSlide(row, idx, id);
    slidesWrapper.append(slide);
    row.remove();
    return slide;
  });
  container.append(slidesWrapper);
  block.append(container);

  if (hasThumbnails) addCaptionToggles(slides);

  if (!isSingleSlide) {
    if (hasThumbnails) {
      block.append(buildThumbnails(slides));
    } else {
      const nav = document.createElement('nav');
      nav.setAttribute('aria-label', LABELS.controls);
      nav.classList.add('carousel-hero-controls');

      const prev = document.createElement('button');
      prev.type = 'button';
      prev.className = 'slide-prev';
      prev.setAttribute('aria-label', LABELS.prev);

      const next = document.createElement('button');
      next.type = 'button';
      next.className = 'slide-next';
      next.setAttribute('aria-label', LABELS.next);

      const indicators = document.createElement('ol');
      indicators.classList.add('carousel-hero-slide-indicators');
      slides.forEach((slide, idx) => {
        const li = document.createElement('li');
        li.classList.add('carousel-hero-slide-indicator');
        li.dataset.targetSlide = idx;
        li.innerHTML = `<button type="button" aria-label="${LABELS.show} ${idx + 1} ${LABELS.of} ${slides.length}"></button>`;
        indicators.append(li);
      });

      nav.append(prev, indicators, next);
      block.append(nav);
    }
  }

  updateActiveSlide(block, 0);
  if (!isSingleSlide) bindEvents(block);
}
