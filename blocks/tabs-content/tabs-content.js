/*
 * Tabs Content Block
 * Tabbed panels. Each row is a tab: first cell = tab label, second cell =
 * panel content. Panel content is either authored inline or loaded from a
 * fragment link. Rows with no panel whose label is a link render as a
 * navigation tab bar (links to other pages, current page highlighted).
 * Based on https://www.aem.live/developer/block-collection/tabs
 */

import { toClassName } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

let blockCount = 0;

function hasContent(cell) {
  return !!cell && (cell.textContent.trim() !== '' || !!cell.querySelector('picture, img, video, iframe'));
}

/**
 * A panel is a fragment reference when its only content is a single
 * same-origin link to a `/fragments/` path, or a bare (auto-linked) URL/path.
 * @returns {string|null} fragment pathname
 */
function getFragmentPath(cell) {
  const links = cell.querySelectorAll('a[href]');
  if (links.length !== 1 || cell.querySelector('picture, img')) return null;
  const [link] = links;
  if (cell.textContent.trim() !== link.textContent.trim()) return null;
  let url;
  try {
    url = new URL(link.getAttribute('href'), window.location.href);
  } catch (e) {
    return null;
  }
  if (url.origin !== window.location.origin) return null;
  const text = link.textContent.trim();
  const isBareLink = text === link.href || text === url.pathname || text === link.getAttribute('href');
  if (url.pathname.includes('/fragments/') || isBareLink) return url.pathname.replace(/\.(plain\.)?html$/, '');
  return null;
}

async function fillFromFragment(panel) {
  const path = panel.dataset.fragment;
  if (!path || panel.dataset.fragmentState) return;
  panel.dataset.fragmentState = 'loading';
  panel.setAttribute('aria-busy', 'true');
  try {
    const fragment = await loadFragment(path);
    if (fragment) {
      panel.replaceChildren(...fragment.childNodes);
      panel.dataset.fragmentState = 'loaded';
    } else {
      panel.dataset.fragmentState = 'error';
    }
  } catch (e) {
    panel.dataset.fragmentState = 'error';
    // eslint-disable-next-line no-console
    console.error('tabs-content: fragment loading failed', path, e);
  }
  panel.removeAttribute('aria-busy');
}

function decorateNav(block, rows) {
  const nav = document.createElement('nav');
  nav.className = 'tabs-content-nav';
  const label = block.closest('.section')?.querySelector('h1, h2')?.textContent.trim();
  nav.setAttribute('aria-label', label || 'Section navigation');
  const list = document.createElement('ul');
  list.className = 'tabs-content-list';
  const here = window.location.pathname.replace(/\.html$/, '').replace(/\/$/, '');
  rows.forEach((row) => {
    const li = document.createElement('li');
    li.className = 'tabs-content-tab';
    const link = row.querySelector('a[href]');
    if (link) {
      const path = new URL(link.href, window.location.href).pathname.replace(/\.html$/, '').replace(/\/$/, '');
      if (path === here) {
        link.setAttribute('aria-current', 'page');
        li.classList.add('active');
      }
      li.append(link);
    } else {
      li.textContent = row.textContent.trim();
    }
    list.append(li);
  });
  nav.append(list);
  block.classList.add('tabs-content-is-nav');
  block.replaceChildren(nav);
}

/**
 * loads and decorates the block
 * @param {Element} block The block element
 */
export default async function decorate(block) {
  blockCount += 1;
  const prefix = `tabs-content-${blockCount}`;
  const rows = [...block.children].filter((row) => hasContent(row));
  if (!rows.length) return;

  // link-only tab bar (no panel content anywhere)
  const isNav = rows.every((row) => !hasContent(row.children[1]))
    && rows.some((row) => row.querySelector('a[href]'));
  if (isNav) {
    decorateNav(block, rows);
    return;
  }

  const tablist = document.createElement('div');
  tablist.className = 'tabs-content-list';
  tablist.setAttribute('role', 'tablist');

  const buttons = [];
  const panels = [];
  const usedIds = new Set();

  rows.forEach((row, i) => {
    const [labelCell, ...rest] = [...row.children];
    let id = toClassName(labelCell.textContent) || `tab-${i + 1}`;
    while (usedIds.has(id)) id = `${id}-${i + 1}`;
    usedIds.add(id);

    // panel: everything after the label cell
    const panel = document.createElement('div');
    panel.className = 'tabs-content-panel';
    panel.id = `${prefix}-panel-${id}`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', `${prefix}-tab-${id}`);
    panel.setAttribute('tabindex', '0');
    panel.hidden = i !== 0;

    const fragmentPath = rest.length === 1 ? getFragmentPath(rest[0]) : null;
    if (fragmentPath) {
      panel.dataset.fragment = fragmentPath;
    } else {
      rest.forEach((cell) => {
        if (rest.length === 1) panel.append(...cell.childNodes);
        else panel.append(cell);
      });
    }

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tabs-content-tab';
    button.id = `${prefix}-tab-${id}`;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', panel.id);
    button.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    button.tabIndex = i === 0 ? 0 : -1;
    const labelP = labelCell.querySelector(':scope > p');
    const singleP = labelP && labelCell.children.length === 1;
    button.innerHTML = singleP ? labelP.innerHTML : labelCell.innerHTML;

    buttons.push(button);
    panels.push(panel);
    tablist.append(button);
  });

  const activate = (index, focus = false) => {
    buttons.forEach((btn, i) => {
      const selected = i === index;
      btn.setAttribute('aria-selected', selected ? 'true' : 'false');
      btn.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
    });
    if (focus) buttons[index].focus();
    fillFromFragment(panels[index]);
  };

  buttons.forEach((button, i) => {
    button.addEventListener('click', () => activate(i));
    button.addEventListener('keydown', (e) => {
      const last = buttons.length - 1;
      let next = null;
      if (e.key === 'ArrowRight') next = i === last ? 0 : i + 1;
      else if (e.key === 'ArrowLeft') next = i === 0 ? last : i - 1;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = last;
      if (next !== null) {
        e.preventDefault();
        activate(next, true);
      }
    });
  });

  block.replaceChildren(tablist, ...panels);

  // load the initially visible fragment panel; others load on first activation
  await fillFromFragment(panels[0]);
}
