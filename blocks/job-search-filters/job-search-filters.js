/**
 * Job Search Filters block: collapsible facet groups with checkbox options.
 *
 * Authoring contract: one row per facet group.
 *   | Facet label | Options (list; "United States (707)" counts optional) |
 *   | Search placeholder (optional) | "open" (optional) |  (four cells in one row)
 * - An option authored as a link navigates to that URL when checked (no client filtering needed).
 * - A search placeholder adds a "search within" box that filters the visible options.
 * - "open" (or "expanded") in the 4th cell starts the group expanded; otherwise collapsed.
 *
 * Selections are mirrored to the URL query (`?<facet>=<value>`) and broadcast as a
 * `job-search:filter` CustomEvent on document: detail { filters: { facet: [values] } }.
 */

let instance = 0;

function slugify(text, fallback) {
  const slug = (text || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return slug || fallback;
}

function parseOption(item) {
  const link = item.querySelector('a[href]');
  const text = item.textContent.trim();
  const match = text.match(/^(.*?)\s*\((\d[\d,]*)\)\s*$/);
  return {
    label: match ? match[1] : text,
    count: match ? match[2] : '',
    href: link?.href || '',
  };
}

function readOptions(cell) {
  if (!cell) return [];
  let items = [...cell.querySelectorAll('li')];
  if (!items.length) items = [...cell.querySelectorAll('p')];
  if (!items.length && cell.textContent.trim()) {
    return cell.textContent.split(/\s*[,;\n]\s*/).filter(Boolean).map((t) => {
      const div = document.createElement('div');
      div.textContent = t;
      return parseOption(div);
    });
  }
  return items.map(parseOption).filter((o) => o.label);
}

function collectFilters(block) {
  const filters = {};
  block.querySelectorAll('.job-search-filters-group').forEach((group) => {
    const { facet } = group.dataset;
    filters[facet] = [...group.querySelectorAll('input[type="checkbox"]:checked')].map((i) => i.value);
  });
  return filters;
}

function syncUrl(filters) {
  if (!window.history.replaceState) return;
  const url = new URL(window.location.href);
  Object.entries(filters).forEach(([facet, values]) => {
    url.searchParams.delete(facet);
    values.forEach((v) => url.searchParams.append(facet, v));
  });
  window.history.replaceState({}, '', url.toString());
}

function emit(block) {
  const filters = collectFilters(block);
  syncUrl(filters);
  document.dispatchEvent(new CustomEvent('job-search:filter', { detail: { filters } }));
}

function setExpanded(toggle, panel, expanded) {
  toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
  panel.hidden = !expanded;
}

function buildGroup(row, index, block) {
  const cells = [...row.children];
  const [labelCell, optionsCell, searchCell, stateCell] = cells;
  const label = labelCell?.textContent.trim();
  if (!label) return null;
  const facet = slugify(label, `facet-${index}`);
  const baseId = `job-search-filters-${instance}-${facet}`;
  const params = new URLSearchParams(window.location.search);
  const preset = params.getAll(facet);
  const options = readOptions(optionsCell);

  const group = document.createElement('div');
  group.className = 'job-search-filters-group';
  group.dataset.facet = facet;

  const heading = document.createElement('h3');
  heading.className = 'job-search-filters-heading';
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'job-search-filters-toggle';
  toggle.id = `${baseId}-toggle`;
  toggle.setAttribute('aria-controls', `${baseId}-panel`);
  const toggleLabel = document.createElement('span');
  toggleLabel.textContent = label;
  const icon = document.createElement('span');
  icon.className = 'job-search-filters-toggle-icon';
  icon.setAttribute('aria-hidden', 'true');
  toggle.append(toggleLabel, icon);
  heading.append(toggle);

  const panel = document.createElement('div');
  panel.className = 'job-search-filters-panel';
  panel.id = `${baseId}-panel`;
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-labelledby', toggle.id);

  const placeholder = searchCell?.textContent.trim();
  const list = document.createElement('ul');
  list.className = 'job-search-filters-options';

  if (placeholder) {
    const search = document.createElement('div');
    search.className = 'job-search-filters-search';
    const input = document.createElement('input');
    input.type = 'search';
    input.placeholder = placeholder;
    input.setAttribute('aria-label', placeholder);
    input.addEventListener('input', () => {
      const term = input.value.trim().toLowerCase();
      list.querySelectorAll('li').forEach((li) => {
        li.hidden = term && !li.dataset.label.toLowerCase().includes(term);
      });
    });
    search.append(input);
    panel.append(search);
  }

  options.forEach((opt, i) => {
    const li = document.createElement('li');
    li.className = 'job-search-filters-option';
    li.dataset.label = opt.label;
    const id = `${baseId}-${i}`;
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.id = id;
    input.value = opt.label;
    input.checked = preset.includes(opt.label);
    const lbl = document.createElement('label');
    lbl.htmlFor = id;
    const text = document.createElement('span');
    text.className = 'job-search-filters-option-label';
    text.textContent = opt.label;
    lbl.append(text);
    if (opt.count) {
      const count = document.createElement('span');
      count.className = 'job-search-filters-option-count';
      count.textContent = `(${opt.count})`;
      lbl.append(' ', count);
    }
    input.addEventListener('change', () => {
      if (opt.href && input.checked) {
        window.location.href = opt.href;
        return;
      }
      emit(block);
    });
    li.append(input, lbl);
    list.append(li);
  });
  panel.append(list);

  const startOpen = /^(open|expanded|yes|true)$/i.test(stateCell?.textContent.trim() || '') || preset.length > 0;
  setExpanded(toggle, panel, startOpen);
  toggle.addEventListener('click', () => {
    setExpanded(toggle, panel, toggle.getAttribute('aria-expanded') !== 'true');
  });

  group.append(heading, panel);
  return group;
}

export default function decorate(block) {
  instance += 1;
  const wrapper = document.createElement('div');
  wrapper.className = 'job-search-filters-groups';
  [...block.children].forEach((row, i) => {
    const group = buildGroup(row, i, block);
    if (group) wrapper.append(group);
  });
  block.replaceChildren(wrapper);

  // announce URL-preset selections once listings are decorated
  if (block.querySelector('input[type="checkbox"]:checked')) {
    window.setTimeout(() => emit(block), 0);
  }
}
