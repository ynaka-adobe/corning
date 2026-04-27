export default async function decorate(block) {
  const rows = [...block.children];

  // Create carousel track
  const track = document.createElement('div');
  track.className = 'banner-track';

  rows.forEach((row) => {
    const cells = [...row.children];
    const slide = document.createElement('div');
    slide.className = 'banner-slide';

    // First cell: image
    const imgCell = cells[0];
    if (imgCell) {
      const picture = imgCell.querySelector('picture');
      if (picture) slide.appendChild(picture);
    }

    // Second cell: text overlay
    const textCell = cells[1];
    if (textCell) {
      const overlay = document.createElement('div');
      overlay.className = 'banner-overlay';
      overlay.innerHTML = textCell.innerHTML;
      slide.appendChild(overlay);
    }

    track.appendChild(slide);
  });

  // Clear original content and build carousel
  block.textContent = '';
  block.appendChild(track);

  // Navigation dots
  const dots = document.createElement('div');
  dots.className = 'banner-dots';
  const slideCount = rows.length;

  for (let i = 0; i < slideCount; i += 1) {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dots.appendChild(dot);
  }
  block.appendChild(dots);

  // Arrow navigation
  const arrows = document.createElement('div');
  arrows.className = 'banner-arrows';
  const prevBtn = document.createElement('button');
  prevBtn.className = 'banner-prev';
  prevBtn.setAttribute('aria-label', 'Previous slide');
  prevBtn.textContent = '\u276E';
  const nextBtn = document.createElement('button');
  nextBtn.className = 'banner-next';
  nextBtn.setAttribute('aria-label', 'Next slide');
  nextBtn.textContent = '\u276F';
  arrows.appendChild(prevBtn);
  arrows.appendChild(nextBtn);
  block.appendChild(arrows);

  // Carousel logic
  let current = 0;

  function goToSlide(index) {
    current = (index + slideCount) % slideCount;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.querySelectorAll('button').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  prevBtn.addEventListener('click', () => goToSlide(current - 1));
  nextBtn.addEventListener('click', () => goToSlide(current + 1));

  dots.querySelectorAll('button').forEach((dot, i) => {
    dot.addEventListener('click', () => goToSlide(i));
  });

  // Auto-advance every 5 seconds
  let timer = setInterval(() => goToSlide(current + 1), 5000);

  block.addEventListener('mouseenter', () => clearInterval(timer));
  block.addEventListener('mouseleave', () => {
    timer = setInterval(() => goToSlide(current + 1), 5000);
  });
}
