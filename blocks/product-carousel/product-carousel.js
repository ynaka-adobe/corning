export default async function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 2) return;

  // First row is the header (eyebrow + title)
  const headerRow = rows[0];
  const headerCell = headerRow.querySelector('div');
  const headerP = headerCell?.querySelector('p');
  const headerH2 = headerCell?.querySelector('h2');

  // Build header
  const header = document.createElement('div');
  header.className = 'product-carousel-header';

  if (headerP) {
    const eyebrow = document.createElement('p');
    eyebrow.className = 'product-carousel-eyebrow';
    eyebrow.textContent = headerP.textContent;
    header.appendChild(eyebrow);
  }

  if (headerH2) {
    const title = document.createElement('h2');
    title.className = 'product-carousel-title';
    title.textContent = headerH2.textContent;
    header.appendChild(title);
  }

  // Remaining rows are carousel items (image cell + text cell)
  const cards = rows.slice(1).map((row) => {
    const cells = [...row.children];
    const card = document.createElement('div');
    card.className = 'carousel-card';

    // Image cell
    const imgCell = cells[0];
    const picture = imgCell?.querySelector('picture');
    if (picture) {
      card.appendChild(picture);
    }

    // Text cell
    const textCell = cells[1];
    if (textCell) {
      const content = document.createElement('div');
      content.className = 'carousel-card-content';
      content.innerHTML = textCell.innerHTML;
      card.appendChild(content);
    }

    return card;
  });

  // Build carousel track
  const trackWrapper = document.createElement('div');
  trackWrapper.className = 'carousel-track-wrapper';

  const track = document.createElement('div');
  track.className = 'carousel-track';
  cards.forEach((card) => track.appendChild(card));
  trackWrapper.appendChild(track);

  // Navigation
  const nav = document.createElement('div');
  nav.className = 'carousel-nav';

  const prevBtn = document.createElement('button');
  prevBtn.textContent = '‹';
  prevBtn.setAttribute('aria-label', 'Previous');

  const nextBtn = document.createElement('button');
  nextBtn.textContent = '›';
  nextBtn.setAttribute('aria-label', 'Next');

  nav.appendChild(prevBtn);
  nav.appendChild(nextBtn);

  // Carousel state
  let currentIndex = 0;

  function getVisibleCount() {
    const w = window.innerWidth;
    if (w >= 1100) return 4;
    if (w >= 900) return 3;
    if (w >= 600) return 2;
    return 1;
  }

  function updateCarousel() {
    const visibleCount = getVisibleCount();
    const maxIndex = Math.max(0, cards.length - visibleCount);
    currentIndex = Math.min(currentIndex, maxIndex);

    const gap = 16;
    const cardWidth = (trackWrapper.offsetWidth - gap * (visibleCount - 1)) / visibleCount;
    const offset = currentIndex * (cardWidth + gap);
    track.style.transform = `translateX(-${offset}px)`;

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= maxIndex;
  }

  prevBtn.addEventListener('click', () => {
    currentIndex = Math.max(0, currentIndex - 1);
    updateCarousel();
  });

  nextBtn.addEventListener('click', () => {
    const visibleCount = getVisibleCount();
    const maxIndex = Math.max(0, cards.length - visibleCount);
    currentIndex = Math.min(maxIndex, currentIndex + 1);
    updateCarousel();
  });

  // Replace block content
  block.textContent = '';
  block.appendChild(header);
  block.appendChild(trackWrapper);
  block.appendChild(nav);

  // Initialize
  updateCarousel();
  window.addEventListener('resize', updateCarousel);
}
