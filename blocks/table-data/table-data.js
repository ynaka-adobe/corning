/*
 * Table Data Block
 * Data/spec table. Each block row becomes a table row and each cell a table
 * cell; the first multi-cell row is the header. Single-cell rows in a
 * multi-column table are notes (intro text, headings, images) rendered
 * above or below the table.
 * Based on https://www.aem.live/developer/block-collection/table
 */

function isEmptyCell(cell) {
  return !cell.textContent.trim() && !cell.querySelector('picture, img');
}

// a cell whose whole text sits in strong/b (no headings, media or plain text)
function isBoldOnly(cell) {
  const text = cell.textContent.trim();
  if (!text || cell.querySelector('h1, h2, h3, h4, h5, h6, picture, img, a')) return false;
  const bold = [...cell.querySelectorAll('strong, b')]
    .filter((el) => !cell.contains(el.parentElement.closest('strong, b')))
    .map((el) => el.textContent).join('').trim();
  return bold.replace(/\s+/g, ' ') === text.replace(/\s+/g, ' ');
}

function buildCell(tag, cell, scope) {
  const el = document.createElement(tag);
  if (scope) el.setAttribute('scope', scope);
  // unwrap a lone paragraph so cells hold inline content
  const only = cell.children.length === 1 && cell.firstElementChild.tagName === 'P'
    && cell.textContent.trim() === cell.firstElementChild.textContent.trim()
    ? cell.firstElementChild : null;
  el.append(...(only ? only.childNodes : cell.childNodes));
  return el;
}

/**
 * loads and decorates the block
 * @param {Element} block The block element
 */
export default async function decorate(block) {
  const rows = [...block.children];
  const columns = Math.max(0, ...rows.map((row) => row.children.length));

  const before = document.createElement('div');
  before.className = 'table-data-intro';
  const after = document.createElement('div');
  after.className = 'table-data-notes';

  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const tbody = document.createElement('tbody');
  let headerDone = false;
  let seenTableRow = false;

  // default look: a leading single-cell row holding only bold text is the
  // table's header row (spec tables such as "TYPICAL PERFORMANCE AT 25°C")
  const isOption = block.classList.contains('shadow') || block.classList.contains('shadow-2');
  const firstRow = rows.find((row) => [...row.children].some((cell) => !isEmptyCell(cell)));
  const boldHeader = !isOption && columns > 1 && firstRow && firstRow.children.length === 1
    && isBoldOnly(firstRow.firstElementChild) ? firstRow : null;

  rows.forEach((row) => {
    const cells = [...row.children];
    if (row === boldHeader) {
      const tr = document.createElement('tr');
      tr.append(buildCell('th', cells[0], 'col'));
      for (let i = 1; i < columns; i += 1) tr.append(document.createElement('th'));
      thead.append(tr);
      headerDone = true;
      seenTableRow = true;
      return;
    }
    // single-cell rows in a multi-column table are notes, not data
    if (columns > 1 && cells.length <= 1) {
      if (cells.length && !isEmptyCell(cells[0])) {
        (seenTableRow ? after : before).append(...cells[0].childNodes);
      }
      return;
    }
    if (cells.every(isEmptyCell)) return;
    seenTableRow = true;

    const tr = document.createElement('tr');
    if (!headerDone) {
      cells.forEach((cell) => tr.append(buildCell('th', cell, 'col')));
      thead.append(tr);
      headerDone = true;
      return;
    }
    cells.forEach((cell) => tr.append(buildCell('td', cell)));
    // pad short rows so the grid stays rectangular
    for (let i = cells.length; i < columns; i += 1) tr.append(document.createElement('td'));
    tbody.append(tr);
  });

  if (thead.children.length) table.append(thead);
  table.append(tbody);

  const scroller = document.createElement('div');
  scroller.className = 'table-data-scroll';
  scroller.setAttribute('tabindex', '0');
  scroller.setAttribute('role', 'region');
  const label = before.querySelector('h1, h2, h3, h4, h5, h6');
  scroller.setAttribute('aria-label', label ? label.textContent.trim() : 'Data table');
  scroller.append(table);

  const content = [];
  if (before.childNodes.length) content.push(before);
  content.push(scroller);
  if (after.childNodes.length) content.push(after);
  block.replaceChildren(...content);
}
