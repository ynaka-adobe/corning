export default async function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row, index) => {
    const cells = [...row.children];

    if (index === 0) {
      // Featured tile: first cell = image, second cell = text content
      if (cells.length >= 2) {
        const textCell = cells[1];
        const paragraphs = textCell.querySelectorAll('p');
        if (paragraphs.length > 0) {
          paragraphs[0].classList.add('date');
        }
      }
    } else {
      // Article tiles: single cell with text content
      const textCell = cells[0];
      if (textCell) {
        const paragraphs = textCell.querySelectorAll('p');
        if (paragraphs.length > 0) {
          paragraphs[0].classList.add('date');
        }
      }
    }
  });

  // Add arrow to "Read More" links
  block.querySelectorAll('a').forEach((a) => {
    const text = a.textContent.trim();
    if (text === 'Read More') {
      a.textContent = 'Read More >';
    }
  });
}
