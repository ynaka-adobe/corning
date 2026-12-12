import { createOptimizedPicture, decorateIcons } from '../../scripts/aem.js';

/**
 * Search Resource Library block (forked from the boilerplate `search` block).
 *
 * Authoring contract: key/value rows (first cell = key, second cell = value), all optional.
 *   | Title         | Refine By |
 *   | Placeholder   | e.g. Product Number |
 *   | Sort          | Relevance, Newest, Title A-Z (list or comma separated) |
 *   | Sort label    | Sort By |
 *   | Results label | items found |
 *   | No results    | No results found. |
 *   | Source        | link to a same-origin index JSON (defaults to /query-index.json) |
 * A single-cell row holding a heading is used as the title.
 *
 * With an authored Source the full index is listed on load; otherwise the default
 * query-index is fetched on the first search. Search terms sync to `?q=`.
 */

const PAGE_SIZE = 24;
const { searchParams } = new URL(window.location.href);

function readList(cell) {
  if (!cell) return [];
  const items = [...cell.querySelectorAll('li')];
  if (items.length) return items.map((li) => li.textContent.trim()).filter(Boolean);
  return cell.textContent.split(/\s*[,;\n]\s*/).map((t) => t.trim()).filter(Boolean);
}

function readConfig(block) {
  const config = {
    title: null,
    placeholder: 'Search...',
    sortOptions: [],
    sortLabel: 'Sort By',
    resultsLabel: 'items found',
    noResults: 'No results found.',
    source: '',
    sourceAuthored: false,
  };
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const link = row.querySelector('a[href]');
    if (cells.length === 1) {
      const heading = cells[0].querySelector('h1, h2, h3, h4, h5, h6');
      if (heading) config.title = heading;
      else if (link) {
        config.source = link.href;
        config.sourceAuthored = true;
      }
      return;
    }
    const key = cells[0].textContent.trim().toLowerCase().replace(/[^a-z]+/g, ' ').trim();
    const valueCell = cells[1];
    const value = valueCell?.textContent.trim() || '';
    if (/^(title|heading)$/.test(key)) {
      config.title = valueCell.querySelector('h1, h2, h3, h4, h5, h6') || value;
    } else if (/placeholder/.test(key)) {
      config.placeholder = value || config.placeholder;
    } else if (/^sort( by)? label$/.test(key)) {
      config.sortLabel = value || config.sortLabel;
    } else if (/^sort/.test(key)) {
      config.sortOptions = readList(valueCell);
    } else if (/results? label|count label|found/.test(key)) {
      config.resultsLabel = value;
    } else if (/no results|empty/.test(key)) {
      config.noResults = value || config.noResults;
    } else if (/source|index|data|url/.test(key) && link) {
      config.source = link.href;
      config.sourceAuthored = true;
    }
  });
  if (!config.source) config.source = `${window.hlx?.codeBasePath || ''}/query-index.json`;
  return config;
}

function sortMode(label) {
  const l = (label || '').toLowerCase();
  if (/z\s*-?\s*a|descending/.test(l)) return 'title-desc';
  if (/a\s*-?\s*z|title|name|alpha/.test(l)) return 'title-asc';
  if (/old/.test(l)) return 'oldest';
  if (/new|date|recent|latest/.test(l)) return 'newest';
  return 'relevance';
}

let cache = null;
async function fetchData(source) {
  if (cache && cache.source === source) return cache.data;
  try {
    const url = new URL(source, window.location.href);
    if (url.origin !== window.location.origin) return [];
    const resp = await fetch(url.href);
    if (!resp.ok) return [];
    const json = await resp.json();
    const data = Array.isArray(json?.data) ? json.data : [];
    cache = { source, data };
    return data;
  } catch (e) {
    return [];
  }
}

function filterData(terms, data) {
  if (!terms.length) return data.map((result, i) => ({ result, score: i }));
  const hits = [];
  data.forEach((result, i) => {
    const title = (result.title || '').toLowerCase();
    const meta = `${result.description || ''} ${result.tags || ''} ${(result.path || '').split('/').pop()}`.toLowerCase();
    const inTitle = terms.every((t) => title.includes(t));
    const inAll = terms.every((t) => title.includes(t) || meta.includes(t));
    if (inTitle) hits.push({ result, score: i });
    else if (inAll) hits.push({ result, score: data.length + i });
  });
  return hits.sort((a, b) => a.score - b.score);
}

function timestamp(r) {
  const v = r.lastModified || r.date || r.publishDate || 0;
  const n = Number(v);
  if (!Number.isNaN(n) && n > 0) return n;
  const d = Date.parse(v);
  return Number.isNaN(d) ? 0 : d;
}

function sortResults(hits, mode) {
  const list = hits.map((h) => h.result);
  const byTitle = (a, b) => (a.title || '').localeCompare(b.title || '');
  if (mode === 'title-asc') return list.sort(byTitle);
  if (mode === 'title-desc') return list.sort((a, b) => byTitle(b, a));
  if (mode === 'newest') return list.sort((a, b) => timestamp(b) - timestamp(a));
  if (mode === 'oldest') return list.sort((a, b) => timestamp(a) - timestamp(b));
  return list;
}

function renderImage(src) {
  const url = new URL(src, window.location.href);
  if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) {
    const img = document.createElement('img');
    img.src = url.href;
    img.alt = '';
    img.loading = 'lazy';
    return img;
  }
  return createOptimizedPicture(url.href, '', false, [{ width: '375' }]);
}

function renderResult(result) {
  const li = document.createElement('li');
  li.className = 'search-resource-library-result';
  const a = document.createElement('a');
  a.href = result.path || '#';
  if (result.image && !/default-meta-image/.test(result.image)) {
    const wrapper = document.createElement('div');
    wrapper.className = 'search-resource-library-result-image';
    wrapper.append(renderImage(result.image));
    a.append(wrapper);
  }
  const title = document.createElement('h3');
  title.className = 'search-resource-library-result-title';
  title.textContent = result.title || result.path || '';
  a.append(title);
  if (result.description) {
    const p = document.createElement('p');
    p.textContent = result.description;
    a.append(p);
  }
  li.append(a);
  return li;
}

export default function decorate(block) {
  const config = readConfig(block);
  const state = {
    terms: [], sort: 'relevance', results: [], shown: 0, loaded: false,
  };

  const header = document.createElement('div');
  header.className = 'search-resource-library-header';
  if (config.title) {
    const titleWrap = document.createElement('div');
    titleWrap.className = 'search-resource-library-title';
    if (typeof config.title === 'string') {
      const h = document.createElement('h2');
      h.textContent = config.title;
      titleWrap.append(h);
    } else titleWrap.append(config.title);
    header.append(titleWrap);
  }

  const tools = document.createElement('div');
  tools.className = 'search-resource-library-tools';
  let select = null;
  if (config.sortOptions.length) {
    const sortWrap = document.createElement('div');
    sortWrap.className = 'search-resource-library-sort';
    const id = `search-resource-library-sort-${Math.random().toString(36).slice(2, 8)}`;
    const label = document.createElement('label');
    label.htmlFor = id;
    label.textContent = config.sortLabel;
    select = document.createElement('select');
    select.id = id;
    config.sortOptions.forEach((opt) => {
      const o = document.createElement('option');
      o.value = sortMode(opt);
      o.textContent = opt;
      select.append(o);
    });
    state.sort = select.value;
    sortWrap.append(label, select);
    tools.append(sortWrap);
  }
  const count = document.createElement('p');
  count.className = 'search-resource-library-count';
  count.setAttribute('aria-live', 'polite');
  const countNumber = document.createElement('span');
  countNumber.className = 'search-resource-library-count-number';
  count.append(countNumber, document.createTextNode(` ${config.resultsLabel}`.trimEnd()));
  tools.append(count);
  header.append(tools);

  const box = document.createElement('form');
  box.className = 'search-resource-library-box';
  box.setAttribute('role', 'search');
  const input = document.createElement('input');
  input.type = 'search';
  input.className = 'search-resource-library-input';
  input.placeholder = config.placeholder;
  input.setAttribute('aria-label', config.placeholder);
  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.className = 'search-resource-library-submit';
  submit.setAttribute('aria-label', 'Search');
  const icon = document.createElement('span');
  icon.className = 'icon icon-search';
  submit.append(icon);
  box.append(input, submit);

  const results = document.createElement('ul');
  results.className = 'search-resource-library-results';
  const more = document.createElement('button');
  more.type = 'button';
  more.className = 'button search-resource-library-more';
  more.textContent = 'Show more';
  more.hidden = true;

  function renderPage(reset) {
    if (reset) {
      results.replaceChildren();
      state.shown = 0;
    }
    const next = state.results.slice(state.shown, state.shown + PAGE_SIZE);
    next.forEach((r) => results.append(renderResult(r)));
    state.shown += next.length;
    more.hidden = state.shown >= state.results.length;
  }

  async function run() {
    const data = await fetchData(config.source);
    state.loaded = true;
    state.results = sortResults(filterData(state.terms, data), state.sort);
    countNumber.textContent = String(state.results.length);
    renderPage(true);
    results.classList.toggle('no-results', !state.results.length);
    if (!state.results.length) {
      const li = document.createElement('li');
      li.className = 'search-resource-library-empty';
      li.textContent = config.noResults;
      results.append(li);
    }
  }

  function updateQuery() {
    const value = input.value.trim();
    state.terms = value.toLowerCase().split(/\s+/).filter(Boolean);
    if (window.history.replaceState) {
      const url = new URL(window.location.href);
      if (value) url.searchParams.set('q', value);
      else url.searchParams.delete('q');
      window.history.replaceState({}, '', url.toString());
    }
    if (!value && !config.sourceAuthored) {
      results.replaceChildren();
      results.classList.remove('no-results');
      countNumber.textContent = '';
      more.hidden = true;
      return;
    }
    run();
  }

  let debounce;
  input.addEventListener('input', () => {
    window.clearTimeout(debounce);
    debounce = window.setTimeout(updateQuery, 250);
  });
  input.addEventListener('keyup', (e) => {
    if (e.code === 'Escape') {
      input.value = '';
      updateQuery();
    }
  });
  box.addEventListener('submit', (e) => {
    e.preventDefault();
    window.clearTimeout(debounce);
    updateQuery();
  });
  select?.addEventListener('change', () => {
    state.sort = select.value;
    if (state.loaded) run();
  });
  more.addEventListener('click', () => renderPage(false));

  block.replaceChildren(header, box, results, more);
  decorateIcons(block);

  const q = searchParams.get('q');
  if (q) {
    input.value = q;
    updateQuery();
  } else if (config.sourceAuthored) {
    run();
  }
}
