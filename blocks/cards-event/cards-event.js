/**
 * Event cards: a date banner (date heading + venue/location lines) above a body
 * (event title, description, "Learn More" link).
 * Contract: one row per event. Cell 1: date banner. Cell 2: body.
 * A row with a single cell is treated as body only.
 * @param {Element} block
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-event-list';
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-event-card';
    const cells = [...row.children].filter((cell) => cell.textContent.trim() || cell.querySelector('picture'));
    cells.forEach((cell, i) => {
      if (cells.length > 1 && i === 0) {
        cell.className = 'cards-event-card-date';
      } else {
        cell.className = 'cards-event-card-body';
        cell.querySelectorAll('p').forEach((p) => {
          const links = p.querySelectorAll('a');
          if (links.length === 1 && p.textContent.trim() === links[0].textContent.trim()) {
            p.classList.add('cards-event-card-cta');
          }
        });
      }
      li.append(cell);
    });
    if (li.children.length) ul.append(li);
  });
  block.replaceChildren(ul);
}
