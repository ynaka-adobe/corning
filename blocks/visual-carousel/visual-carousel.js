export default async function decorate(block) {
  const rows = [...block.children];

  // Build carousel track
  const track = document.createElement('div');
  track.className = 'carousel-track';

  rows.forEach((row) => {
    const cells = [...row.children];
    const card = document.createElement('div');
    card.className = 'carousel-card';

    // Cell 0 = image, Cell 1 = text content
    if (cells[0]) {
      const imgContainer = document.createElement('div');
      imgContainer.className = 'card-image';
      const pic = cells[0].querySelector('picture');
      if (pic) {
        imgContainer.appendChild(pic);
      }
      card.appendChild(imgContainer);
    }

    if (cells[1]) {
      const textContainer = document.createElement('div');
      textContainer.className = 'card-text';

      const h3 = cells[1].querySelector('h3');
      if (h3) textContainer.appendChild(h3);

      const paragraphs = [...cells[1].querySelectorAll('p')];
      paragraphs.forEach((p) => {
        const link = p.querySelector('a');
        if (link && p.children.length === 1 && p.children[0] === link) {
          // This is the "Learn More" link
          const linkDiv = document.createElement('div');
          linkDiv.className = 'card-link';
          linkDiv.appendChild(link);
          textContainer.appendChild(linkDiv);
        } else {
          textContainer.appendChild(p);
        }
      });

      card.appendChild(textContainer);
    }

    track.appendChild(card);
  });

  // Clear block and build new structure
  block.textContent = '';

  // Add prev/next buttons
  const prevBtn = document.createElement('button');
  prevBtn.className = 'carousel-nav prev';
  prevBtn.setAttribute('aria-label', 'Previous');
  prevBtn.innerHTML = '‹';

  const nextBtn = document.createElement('button');
  nextBtn.className = 'carousel-nav next';
  nextBtn.setAttribute('aria-label', 'Next');
  nextBtn.innerHTML = '›';

  block.appendChild(prevBtn);
  block.appendChild(track);
  block.appendChild(nextBtn);

  // Scroll behavior
  const scrollAmount = 300;

  prevBtn.addEventListener('click', () => {
    track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });
}
