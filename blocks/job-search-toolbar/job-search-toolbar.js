/**
 * Job Search Toolbar block: results summary + sort select.
 *
 * Authoring contract: a single row.
 *   | Results summary text | Sort options (list; first is default; items may be links) |
 *   | Sort label (optional) |  (three cells in one row)
 * - Sort options authored as links navigate to their URL when chosen.
 * - Plain-text options set `?sort=<value>` and dispatch `job-search:sort` on document
 *   (detail { sort }).
 * - The summary may contain `{visible}` / `{total}` tokens, which are filled from the
 *   `job-listing:update` event emitted by a job-listing block on the same page.
 */

let instance = 0;

function slugify(text) {
  return (text || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function readOptions(cell) {
  if (!cell) return [];
  let items = [...cell.querySelectorAll('li')];
  if (!items.length) items = [...cell.querySelectorAll('p')];
  if (!items.length) {
    return cell.textContent.split(/\s*[,;\n]\s*/).filter(Boolean)
      .map((label) => ({ label, value: slugify(label), href: '' }));
  }
  return items.map((item) => {
    const label = item.textContent.trim();
    return { label, value: slugify(label), href: item.querySelector('a[href]')?.href || '' };
  }).filter((o) => o.label);
}

export default function decorate(block) {
  instance += 1;
  const row = block.firstElementChild;
  const cells = row ? [...row.children] : [];
  const [summaryCell, sortCell, labelCell] = cells;

  const toolbar = document.createElement('div');
  toolbar.className = 'job-search-toolbar-inner';

  const summary = document.createElement('p');
  summary.className = 'job-search-toolbar-summary';
  summary.setAttribute('aria-live', 'polite');
  const template = summaryCell?.textContent.trim() || '';
  summary.textContent = template.replace(/\{(visible|total)\}/g, '').trim();
  toolbar.append(summary);

  const options = readOptions(sortCell);
  if (options.length) {
    const id = `job-search-toolbar-sort-${instance}`;
    const sort = document.createElement('div');
    sort.className = 'job-search-toolbar-sort';
    const label = document.createElement('label');
    label.htmlFor = id;
    const labelText = labelCell?.textContent.trim();
    label.textContent = labelText || 'Sort by';
    if (!labelText) label.classList.add('job-search-toolbar-sr-only');
    const select = document.createElement('select');
    select.id = id;
    const current = new URLSearchParams(window.location.search).get('sort');
    options.forEach((opt) => {
      const option = document.createElement('option');
      option.value = opt.value;
      option.textContent = opt.label;
      if (opt.href) option.dataset.href = opt.href;
      if (current === opt.value) option.selected = true;
      else if (opt.href && new URL(opt.href).href === window.location.href) option.selected = true;
      select.append(option);
    });
    select.addEventListener('change', () => {
      const chosen = select.selectedOptions[0];
      if (chosen?.dataset.href) {
        window.location.href = chosen.dataset.href;
        return;
      }
      if (window.history.replaceState) {
        const url = new URL(window.location.href);
        url.searchParams.set('sort', select.value);
        window.history.replaceState({}, '', url.toString());
      }
      document.dispatchEvent(new CustomEvent('job-search:sort', { detail: { sort: select.value } }));
    });
    sort.append(label, select);
    toolbar.append(sort);
  }

  if (/\{(visible|total)\}/.test(template)) {
    document.addEventListener('job-listing:update', (e) => {
      const { visible = 0, total = 0 } = e.detail || {};
      summary.textContent = template.replace(/\{visible\}/g, visible).replace(/\{total\}/g, total);
    });
  }

  block.replaceChildren(toolbar);
}
