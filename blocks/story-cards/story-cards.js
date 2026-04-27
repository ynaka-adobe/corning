export default async function decorate(block) {
  const rows = [...block.children];
  if (rows.length === 0) return;

  // Activate the first slide
  rows[0].classList.add('active');

  // Fix image cells: ensure <picture> fills the cell properly
  rows.forEach((row) => {
    const cells = [...row.children];
    if (cells.length >= 2) {
      const imgCell = cells[0];
      const picture = imgCell.querySelector('picture');
      if (picture) {
        // Unwrap any <p> that EDS wraps around images
        const pWrap = picture.closest('p');
        if (pWrap && pWrap.parentElement === imgCell) {
          imgCell.replaceChild(picture, pWrap);
        }
      }
    }
  });

  // Create dot navigation
  if (rows.length > 1) {
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'carousel-dots';

    rows.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });

    block.appendChild(dotsContainer);

    // Prev / Next arrows
    const prev = document.createElement('button');
    prev.className = 'carousel-nav prev';
    prev.setAttribute('aria-label', 'Previous slide');
    prev.textContent = '\u276E';
    prev.addEventListener('click', () => {
      const current = getCurrentIndex();
      goToSlide(current > 0 ? current - 1 : rows.length - 1);
    });

    const next = document.createElement('button');
    next.className = 'carousel-nav next';
    next.setAttribute('aria-label', 'Next slide');
    next.textContent = '\u276F';
    next.addEventListener('click', () => {
      const current = getCurrentIndex();
      goToSlide(current < rows.length - 1 ? current + 1 : 0);
    });

    block.appendChild(prev);
    block.appendChild(next);

    // Auto-advance every 6 seconds
    let autoplay = setInterval(() => {
      const current = getCurrentIndex();
      goToSlide(current < rows.length - 1 ? current + 1 : 0);
    }, 6000);

    // Pause on hover
    block.addEventListener('mouseenter', () => clearInterval(autoplay));
    block.addEventListener('mouseleave', () => {
      autoplay = setInterval(() => {
        const current = getCurrentIndex();
        goToSlide(current < rows.length - 1 ? current + 1 : 0);
      }, 6000);
    });
  }

  function getCurrentIndex() {
    return rows.findIndex((r) => r.classList.contains('active'));
  }

  function goToSlide(index) {
    rows.forEach((r) => r.classList.remove('active'));
    rows[index].classList.add('active');
    const dots = block.querySelectorAll('.carousel-dots button');
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
  }
}
