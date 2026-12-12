/**
 * News List Controls block: filter bar, items-per-page selector and/or pagination
 * for a news listing. Any combination of rows may be authored.
 *
 * Authoring contract: one row per control; the first cell names the control type.
 *   | Title      | Filter News |
 *   | Filter     | Month       | January, February, ... (list or comma separated; links ok) |
 *   | Per Page   | Items Per Page: | 10, 25, 50 (bold item = default) |
 *   | Clear      | Clear       |
 *   | Pagination | 1, 2, 3 (list of links, or plain numbers) |
 * Rows without a recognised type keyword fall back by content: a heading becomes the
 * title, a cell of links becomes pagination, a list becomes a filter.
 *
 * Plain (non-link) selections are mirrored to the URL query and broadcast as a
 * `news-list:change` CustomEvent on document: detail { filters, perPage, page }.
 */

let instance = 0;

function slugify(text, fallback) {
  const slug = (text || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return slug || fallback;
}

function readItems(cell) {
  if (!cell) return [];
  let items = [...cell.querySelectorAll('li')];
  if (!items.length) {
    const links = [...cell.querySelectorAll('a[href]')];
    if (links.length > 1) items = links;
  }
  if (!items.length) items = [...cell.querySelectorAll('p')];
  if (items.length <= 1) {
    const single = items[0] || cell;
    const link = single.querySelector?.('a[href]') || (single.matches?.('a[href]') ? single : null);
    if (!link && /[,;\n]/.test(single.textContent)) {
      const bold = single.querySelector('strong, b')?.textContent.trim();
      return single.textContent.split(/\s*[,;\n]\s*/).map((t) => t.trim()).filter(Boolean)
        .map((label) => ({ label, href: '', selected: label === bold }));
    }
  }
  if (!items.length) items = [cell];
  return items.map((item) => {
    const link = item.matches('a[href]') ? item : item.querySelector('a[href]');
    return {
      label: item.textContent.trim(),
      href: link?.href || '',
      selected: !!item.querySelector('strong, b') || item.matches('strong, b'),
    };
  }).filter((i) => i.label);
}

const TYPES = {
  title: /^(title|heading)$/i,
  filter: /^(filter|select|dropdown)$/i,
  perPage: /^(per[\s-]?page|items[\s-]?per[\s-]?page|page[\s-]?size)$/i,
  clear: /^(clear|reset)$/i,
  pagination: /^(pagination|pages|pager)$/i,
};

function detectType(cells) {
  const key = cells[0]?.textContent.trim() || '';
  const match = Object.entries(TYPES).find(([, re]) => re.test(key));
  if (match && cells.length > 1) return { type: match[0], rest: cells.slice(1) };
  const cell = cells[cells.length - 1];
  if (cell?.querySelector('h1, h2, h3, h4, h5, h6')) return { type: 'title', rest: [cell] };
  if (cell?.querySelectorAll('a[href]').length > 1) return { type: 'pagination', rest: [cell] };
  if (cells.length > 1 && cell?.querySelector('ul, ol')) return { type: 'filter', rest: cells };
  return { type: 'title', rest: [cell] };
}

function createSelect(id, items, { placeholder, preset }) {
  const select = document.createElement('select');
  select.id = id;
  if (placeholder) {
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = placeholder;
    select.append(opt);
  }
  items.forEach((item) => {
    const opt = document.createElement('option');
    opt.value = item.label;
    opt.textContent = item.label;
    if (item.href) opt.dataset.href = item.href;
    if (preset ? preset === item.label : item.selected) opt.selected = true;
    select.append(opt);
  });
  return select;
}

function collectState(block) {
  const filters = {};
  block.querySelectorAll('select[data-filter]').forEach((s) => {
    filters[s.dataset.filter] = s.value;
  });
  const perPage = block.querySelector('select[data-per-page]')?.value || '';
  const current = block.querySelector('.news-list-controls-page[aria-current="page"]');
  return { filters, perPage, page: current?.dataset.page || '1' };
}

function emit(block) {
  const state = collectState(block);
  if (window.history.replaceState) {
    const url = new URL(window.location.href);
    Object.entries(state.filters).forEach(([k, v]) => {
      if (v) url.searchParams.set(k, v);
      else url.searchParams.delete(k);
    });
    if (state.perPage) url.searchParams.set('per-page', state.perPage);
    if (state.page && state.page !== '1') url.searchParams.set('page', state.page);
    else url.searchParams.delete('page');
    window.history.replaceState({}, '', url.toString());
  }
  document.dispatchEvent(new CustomEvent('news-list:change', { detail: state }));
}

function onSelectChange(block, select, resetPage) {
  select.addEventListener('change', () => {
    const href = select.selectedOptions[0]?.dataset.href;
    if (href) {
      window.location.href = href;
      return;
    }
    if (resetPage) {
      block.querySelectorAll('.news-list-controls-page').forEach((p, i) => {
        if (i === 0) p.setAttribute('aria-current', 'page');
        else p.removeAttribute('aria-current');
      });
    }
    emit(block);
  });
}

function buildPagination(block, cell, params) {
  const nav = document.createElement('nav');
  nav.className = 'news-list-controls-pagination';
  nav.setAttribute('aria-label', 'Pagination');
  const list = document.createElement('ul');
  let items = readItems(cell);
  if (items.length === 1 && !items[0].href && /^\d+(\s+\d+)+$/.test(items[0].label)) {
    items = items[0].label.split(/\s+/).map((label) => ({ label, href: '', selected: false }));
  }
  const currentPage = params.get('page');
  items.forEach((item, i) => {
    const li = document.createElement('li');
    let el;
    if (item.href) {
      el = document.createElement('a');
      el.href = item.href;
      const isCurrent = new URL(item.href).href === window.location.href
        || (!currentPage && item.selected);
      if (isCurrent) el.setAttribute('aria-current', 'page');
    } else {
      el = document.createElement('button');
      el.type = 'button';
      const isCurrent = currentPage ? currentPage === item.label : (item.selected || i === 0);
      if (isCurrent) el.setAttribute('aria-current', 'page');
      el.addEventListener('click', () => {
        nav.querySelectorAll('.news-list-controls-page').forEach((p) => p.removeAttribute('aria-current'));
        el.setAttribute('aria-current', 'page');
        emit(block);
      });
    }
    el.className = 'news-list-controls-page';
    el.dataset.page = item.label;
    el.textContent = item.label;
    li.append(el);
    list.append(li);
  });
  if (!list.querySelector('[aria-current]') && list.querySelector('button')) {
    list.querySelector('button').setAttribute('aria-current', 'page');
  }
  const pages = () => [...list.querySelectorAll('.news-list-controls-page')];
  const currentIndex = () => pages().findIndex((p) => p.hasAttribute('aria-current'));
  const createArrow = (dir, label) => {
    const arrow = document.createElement('button');
    arrow.type = 'button';
    arrow.className = `news-list-controls-arrow news-list-controls-arrow-${dir}`;
    arrow.setAttribute('aria-label', label);
    arrow.addEventListener('click', () => {
      const target = pages()[currentIndex() + (dir === 'next' ? 1 : -1)];
      if (!target) return;
      target.click();
      // a disabled arrow is hidden: keep keyboard focus on the page that is now current
      if (arrow.disabled) target.focus();
    });
    return arrow;
  };
  const prev = createArrow('prev', 'Go to previous page');
  const next = createArrow('next', 'Go to next page');
  const updateArrows = () => {
    const index = currentIndex();
    const count = pages().length;
    prev.disabled = index <= 0;
    next.disabled = index < 0 || index >= count - 1;
  };
  updateArrows();
  document.addEventListener('news-list:change', updateArrows);
  nav.append(prev, list, next);
  return nav;
}

export default function decorate(block) {
  instance += 1;
  const params = new URLSearchParams(window.location.search);
  const inner = document.createElement('div');
  inner.className = 'news-list-controls-inner';
  const filtersGroup = document.createElement('div');
  filtersGroup.className = 'news-list-controls-filters';
  let titleEl = null;
  let perPageEl = null;
  let paginationEl = null;

  [...block.children].forEach((row, index) => {
    const cells = [...row.children].filter((c) => c.textContent.trim());
    if (!cells.length) return;
    const { type, rest } = detectType(cells);

    if (type === 'title') {
      titleEl = document.createElement('div');
      titleEl.className = 'news-list-controls-title';
      const heading = rest[0].querySelector('h1, h2, h3, h4, h5, h6');
      if (heading) titleEl.append(heading);
      else {
        const h = document.createElement('h2');
        h.textContent = rest[0].textContent.trim();
        titleEl.append(h);
      }
    } else if (type === 'filter') {
      const [labelCell, optionsCell] = rest.length > 1 ? rest : [null, rest[0]];
      const label = labelCell?.textContent.trim() || 'Filter';
      const name = slugify(label, `filter-${index}`);
      const id = `news-list-controls-${instance}-${name}`;
      const wrap = document.createElement('div');
      wrap.className = 'news-list-controls-field';
      const lbl = document.createElement('label');
      lbl.htmlFor = id;
      lbl.className = 'news-list-controls-sr-only';
      lbl.textContent = label;
      const select = createSelect(id, readItems(optionsCell), {
        placeholder: label,
        preset: params.get(name) || '',
      });
      select.dataset.filter = name;
      onSelectChange(block, select, true);
      wrap.append(lbl, select);
      filtersGroup.append(wrap);
    } else if (type === 'perPage') {
      const [labelCell, optionsCell] = rest.length > 1 ? rest : [null, rest[0]];
      const id = `news-list-controls-${instance}-per-page`;
      perPageEl = document.createElement('div');
      perPageEl.className = 'news-list-controls-per-page';
      const lbl = document.createElement('label');
      lbl.htmlFor = id;
      lbl.textContent = labelCell?.textContent.trim() || 'Items per page:';
      const select = createSelect(id, readItems(optionsCell), { preset: params.get('per-page') || '' });
      select.dataset.perPage = 'true';
      onSelectChange(block, select, true);
      perPageEl.append(lbl, select);
    } else if (type === 'clear') {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'button news-list-controls-clear';
      button.textContent = rest[0]?.textContent.trim() || 'Clear';
      button.addEventListener('click', () => {
        block.querySelectorAll('select[data-filter]').forEach((s) => { s.value = ''; });
        emit(block);
      });
      filtersGroup.append(button);
    } else if (type === 'pagination') {
      paginationEl = buildPagination(block, rest[rest.length - 1], params);
    }
  });

  if (titleEl) inner.append(titleEl);
  if (filtersGroup.children.length) inner.append(filtersGroup);
  if (perPageEl) inner.append(perPageEl);
  if (paginationEl) inner.append(paginationEl);
  block.replaceChildren(inner);
}
