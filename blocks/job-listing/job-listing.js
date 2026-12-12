/**
 * Job Listing block.
 *
 * Authoring contract: one row per job posting.
 *   | Title (heading or link) | Details (list: location, category, job id) |
 *   | Description | CTA link |  (four cells in one row)
 * - The title link (or the CTA link) is the job URL.
 * - Details and description cells are optional; a cell holding only a link is the CTA.
 * Options: `light` renders a single-column list (title link, inline details, CTA on the right).
 *
 * Listens for `job-search:filter` (from job-search-filters) and hides jobs whose
 * details do not match the selected values; emits `job-listing:update` with counts.
 */

const STORAGE_KEY = 'job-listing-saved';

function readSaved() {
  try {
    return new Set(JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]'));
  } catch (e) {
    return new Set();
  }
}

function writeSaved(saved) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...saved]));
  } catch (e) {
    // storage unavailable: saving is session-only
  }
}

function isLinkOnly(cell) {
  const links = cell.querySelectorAll('a[href]');
  if (links.length !== 1) return false;
  return cell.textContent.trim() === links[0].textContent.trim();
}

function hasContent(cell) {
  return cell && (cell.textContent.trim() || cell.querySelector('img, picture'));
}

function splitCells(row) {
  const cells = [...row.children].filter(hasContent);
  const [title, ...rest] = cells;
  let cta = null;
  if (rest.length && isLinkOnly(rest[rest.length - 1])) cta = rest.pop();
  let meta = null;
  let description = null;
  if (rest.length >= 2) {
    [meta, description] = rest;
  } else if (rest.length === 1) {
    if (rest[0].querySelector('ul, ol')) [meta] = rest;
    else [description] = rest;
  }
  return {
    title, meta, description, cta,
  };
}

function buildTitle(cell, fallbackHref) {
  if (!cell) return null;
  let heading = cell.querySelector('h1, h2, h3, h4, h5, h6');
  if (!heading) {
    heading = document.createElement('h3');
    const p = cell.querySelector(':scope > p');
    heading.append(...(p || cell).childNodes);
  }
  heading.classList.add('job-listing-title');
  if (!heading.querySelector('a[href]') && fallbackHref) {
    const a = document.createElement('a');
    a.href = fallbackHref;
    a.append(...heading.childNodes);
    heading.append(a);
  }
  return heading;
}

function buildMeta(cell) {
  if (!cell) return null;
  const list = document.createElement('ul');
  list.className = 'job-listing-meta';
  let items = [...cell.querySelectorAll('li')];
  if (!items.length) {
    const paras = [...cell.querySelectorAll('p')];
    items = paras.length ? paras : [cell];
  }
  items.forEach((item, i) => {
    const text = item.textContent.trim();
    if (!text) return;
    const li = document.createElement('li');
    li.className = 'job-listing-meta-item';
    li.dataset.index = i;
    li.append(...item.childNodes);
    list.append(li);
  });
  return list.children.length ? list : null;
}

function buildSaveButton(id, title, saved) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'job-listing-save';
  button.setAttribute('aria-label', `Save job: ${title}`);
  button.setAttribute('aria-pressed', saved.has(id) ? 'true' : 'false');
  button.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  button.addEventListener('click', () => {
    const current = readSaved();
    const pressed = button.getAttribute('aria-pressed') === 'true';
    if (pressed) current.delete(id);
    else current.add(id);
    writeSaved(current);
    button.setAttribute('aria-pressed', pressed ? 'false' : 'true');
  });
  return button;
}

function applyFilters(block, filters) {
  const active = Object.entries(filters || {}).filter(([, values]) => values && values.length);
  const items = [...block.querySelectorAll('.job-listing-item')];
  let visible = 0;
  items.forEach((item) => {
    const haystack = (item.querySelector('.job-listing-meta')?.textContent || item.textContent).toLowerCase();
    const match = active.every(([, values]) => values
      .some((v) => haystack.includes(String(v).replace(/\s*\(\d[\d,]*\)\s*$/, '').toLowerCase())));
    item.hidden = !match;
    if (match) visible += 1;
  });
  let empty = block.querySelector('.job-listing-empty');
  if (!visible && items.length) {
    if (!empty) {
      empty = document.createElement('p');
      empty.className = 'job-listing-empty';
      empty.setAttribute('role', 'status');
      empty.textContent = 'No jobs match the selected filters.';
      block.append(empty);
    }
  } else if (empty) {
    empty.remove();
  }
  block.dispatchEvent(new CustomEvent('job-listing:update', {
    bubbles: true,
    detail: { visible, total: items.length },
  }));
}

export default function decorate(block) {
  const saved = readSaved();
  const list = document.createElement('ul');
  list.className = 'job-listing-list';

  [...block.children].forEach((row, index) => {
    const {
      title, meta, description, cta,
    } = splitCells(row);
    if (!title && !description) return;
    const ctaLink = cta?.querySelector('a[href]');
    const titleLink = title?.querySelector('a[href]');
    const href = titleLink?.href || ctaLink?.href || '';

    const li = document.createElement('li');
    li.className = 'job-listing-item';
    const article = document.createElement('article');
    article.className = 'job-listing-card';

    const heading = buildTitle(title, ctaLink?.href);
    const titleText = heading?.textContent.trim() || `Job ${index + 1}`;
    if (heading) article.append(heading);

    const metaList = buildMeta(meta);
    if (metaList) article.append(metaList);

    if (description) {
      const desc = document.createElement('div');
      desc.className = 'job-listing-description';
      desc.append(...description.childNodes);
      article.append(desc);
    }

    const actions = document.createElement('div');
    actions.className = 'job-listing-actions';
    if (ctaLink) {
      ctaLink.classList.add('button');
      ctaLink.setAttribute('aria-label', `${ctaLink.textContent.trim()}: ${titleText}`);
      actions.append(ctaLink);
    }
    actions.append(buildSaveButton(href || titleText, titleText, saved));
    article.append(actions);

    li.append(article);
    list.append(li);
  });

  block.replaceChildren(list);

  document.addEventListener('job-search:filter', (e) => applyFilters(block, e.detail?.filters));
}
