/* eslint-disable */
/* global WebImporter */

/**
 * Parser: form
 * Source shapes (Corning):
 *  - div.marketo.baseComponent (heading, intro, div.marketo-form > form.mktoForm, .post-submission thank-you)
 *  - bare div.marketo-form > form.mktoForm
 *  - div.htmlcontainer / contact-us panes with native <form> (labels + inputs/selects/textarea)
 * Output (blocks/form/README.md): one row per field
 *  | Label | type | options or placeholder | required |
 * single-cell rows = free content (heading/intro/notes) in source order,
 * "confirmation" row = post-submission text, "action" row = absolute POST endpoint (non-Marketo forms).
 */

import { extractContent, normText, absUrl, dedupeResponsive } from '../utils/corning-utils.js';

const SKIP_INPUT_TYPES = new Set(['hidden', 'button', 'reset', 'image', 'file']);

function byId(form, id) {
  return [...form.querySelectorAll('[id]')].find((n) => n.getAttribute('id') === id) || null;
}

function findLabelEl(control, form, { group = false, option = false } = {}) {
  const ids = (control.getAttribute('aria-labelledby') || '').split(/\s+/).filter(Boolean);
  // aria-labelledby lists the field label first, then the option label for radios
  const ariaIds = option ? [] : (group ? ids.slice(0, 1) : ids.filter((i) => !/^Instruct/.test(i)));
  for (const aid of ariaIds) {
    const el = byId(form, aid);
    if (el && normText(el.textContent)) return el;
  }
  const id = control.getAttribute('id');
  if (id) {
    const fors = [...form.querySelectorAll('label[for]')].filter((l) => l.getAttribute('for') === id);
    const withText = fors.find((l) => normText(l.textContent));
    if (withText || fors[0]) return withText || fors[0];
  }
  const wrapping = control.closest('label');
  if (wrapping) return wrapping;
  let node = control.parentElement;
  for (let depth = 0; node && node !== form && depth < 4; depth += 1) {
    const lbl = node.querySelector(':scope > label, :scope > .mktoFieldWrap > label, :scope > legend');
    if (lbl) return lbl;
    node = node.parentElement;
  }
  return null;
}

function cleanLabel(labelEl, document) {
  if (!labelEl) return { text: '', node: null, starred: false };
  const clone = labelEl.cloneNode(true);
  let starred = false;
  clone.querySelectorAll('.astr, .mktoAsterix, .error, .mktoError, input, select, textarea').forEach((el) => {
    if (/\*/.test(el.textContent) && !/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) starred = true;
    el.remove();
  });
  let text = normText(clone.textContent);
  if (/^\*|\*$/.test(text)) starred = true;
  text = text.replace(/^\*\s*/, '').replace(/\s*\*$/, '').replace(/\s*:\s*$/, '');
  const hasLinks = clone.querySelector('a[href]');
  let node = null;
  if (hasLinks) {
    clone.querySelectorAll('a[href]').forEach((a) => a.setAttribute('href', absUrl(a.getAttribute('href'))));
    node = document.createElement('p');
    node.innerHTML = clone.innerHTML.replace(/^\s*\*\s*/, '').trim();
  }
  return { text, node, starred };
}

function isRequired(control, starred) {
  return starred || control.hasAttribute('required')
    || control.getAttribute('aria-required') === 'true'
    || !!control.closest('.mktoRequiredField')
    || /validate\[required/.test(control.className || '');
}

function selectOptions(select) {
  const opts = [...select.querySelectorAll('option')]
    .filter((o) => {
      const v = (o.getAttribute('value') || '').trim();
      const t = normText(o.textContent);
      return t && v && v !== 'defaultOption' && !/^(select|please select|choose)\b/i.test(t);
    })
    .map((o) => normText(o.textContent));
  return opts.join(', ');
}

function placeholderOf(select) {
  const first = select.querySelector('option');
  if (!first) return '';
  const v = (first.getAttribute('value') || '').trim();
  return (!v || v === 'defaultOption') ? normText(first.textContent) : '';
}

function fieldRows(form, document) {
  const rows = [];
  const doneGroups = new Set();
  const items = form.querySelectorAll('input, select, textarea, button, .mktoHtmlText, h1, h2, h3, h4, h5, h6, p, legend, .section-title');
  items.forEach((el) => {
    if (/^(H[1-6]|P|LEGEND)$/.test(el.tagName) || el.classList.contains('section-title')) {
      // headings / helper text inside the form (not labels, not Marketo rich text handled below)
      if (el.closest('label, .mktoHtmlText, .hide-text, .error, [hidden]') || !normText(el.textContent)) return;
      if (el.querySelector('input, select, textarea')) return;
      let copy = el.cloneNode(true);
      if (!/^(H[1-6]|P)$/.test(el.tagName)) {
        copy = document.createElement('p');
        copy.textContent = normText(el.textContent);
      }
      copy.querySelectorAll('a[href]').forEach((a) => a.setAttribute('href', absUrl(a.getAttribute('href'))));
      rows.push([copy]);
      return;
    }
    if (el.classList && el.classList.contains('mktoHtmlText')) {
      const content = extractContent(el.cloneNode(true), document);
      if (content.length) rows.push([content]);
      return;
    }
    if (el.closest('.mktoHtmlText')) return;
    const tag = el.tagName;
    const type = (el.getAttribute('type') || (tag === 'BUTTON' ? 'submit' : 'text')).toLowerCase();

    if (tag === 'BUTTON' || (tag === 'INPUT' && type === 'submit')) {
      if (type !== 'submit') return;
      const text = normText(tag === 'BUTTON' ? el.textContent : el.getAttribute('value')) || 'Submit';
      if (rows.some((r) => r[1] === 'submit')) return;
      rows.push([text, 'submit', '', '']);
      return;
    }
    if (tag === 'INPUT' && SKIP_INPUT_TYPES.has(type)) return;
    if (/recaptcha|captcha/i.test(el.getAttribute('name') || el.getAttribute('id') || '')) return;
    if (el.closest('[hidden], .mktoPlaceholder')) return;

    if (tag === 'INPUT' && (type === 'checkbox' || type === 'radio')) {
      const name = el.getAttribute('name') || el.getAttribute('id') || '';
      const group = [...form.querySelectorAll(`input[type="${type}"]`)]
        .filter((i) => (i.getAttribute('name') || i.getAttribute('id') || '') === name);
      if (doneGroups.has(`${type}:${name}`)) return;
      doneGroups.add(`${type}:${name}`);
      // single checkbox = consent / opt-in
      if (type === 'checkbox' && group.length === 1) {
        const { text, node, starred } = cleanLabel(findLabelEl(el, form), document);
        const groupLabel = el.closest('.mktoFieldWrap, .mktoFormCol, div');
        let label = node || text;
        if (!text && groupLabel) {
          const l = cleanLabel(groupLabel.querySelector('label'), document);
          label = l.node || l.text;
        }
        rows.push([label || name, 'consent', '', isRequired(el, starred) ? 'required' : '']);
        return;
      }
      const wrap = el.closest('.mktoFieldWrap, fieldset, .form-wrapper, .field-wrap') || el.parentElement;
      const ariaGroup = (el.getAttribute('aria-labelledby') || '').split(/\s+/).length > 1
        ? findLabelEl(el, form, { group: true }) : null;
      const groupLabelEl = ariaGroup || (wrap && (wrap.querySelector(':scope > label, :scope > legend') || wrap.querySelector('label:not([for])')));
      const { text, starred } = cleanLabel(groupLabelEl, document);
      const options = group.map((i) => cleanLabel(findLabelEl(i, form, { option: true }), document).text || i.getAttribute('value'))
        .filter(Boolean).join(', ');
      rows.push([text || name, type === 'radio' ? 'radio' : 'checkboxes', options,
        isRequired(el, starred) ? 'required' : '']);
      return;
    }

    const { text, starred } = cleanLabel(findLabelEl(el, form), document);
    const placeholder = normText(el.getAttribute('placeholder'));
    const label = text || placeholder || el.getAttribute('name') || '';
    let ftype = 'text';
    let extra = placeholder && placeholder !== label ? placeholder : '';
    if (tag === 'SELECT') {
      ftype = 'select';
      extra = selectOptions(el) || placeholderOf(el);
    } else if (tag === 'TEXTAREA') {
      ftype = 'textarea';
    } else if (['email', 'tel', 'number', 'date', 'url'].includes(type)) {
      ftype = type;
    }
    rows.push([label, ftype, extra, isRequired(el, starred) ? 'required' : '']);
  });
  return rows;
}

function detectOption(element, form) {
  const marketo = form && (form.matches('.mktoForm, [data-marketo-form], [id^="mktoForm"]') || form.closest('.marketo-form'));
  if (!marketo) return 'alt';
  const wrapper = element.matches('.marketo.baseComponent, :has(> .marketo.baseComponent)')
    || element.querySelector('.marketo.baseComponent, .marketo__title');
  if (!wrapper) return 'alt';
  const mf = element.querySelector('.marketo-form') || form.closest('.marketo-form');
  if (mf && /(^|\s)label--(\s|$)/.test(mf.className)) return 'alt-2';
  return null;
}

export default function parse(element, { document }) {
  dedupeResponsive(element);
  const forms = [...element.querySelectorAll('form')];
  if (element.tagName === 'FORM') forms.unshift(element);
  const form = forms[0] || null;

  const cells = [];
  const before = [];
  const after = [];
  let confirmation = null;

  const post = element.querySelector('.post-submission');
  if (post) {
    const content = extractContent(post.cloneNode(true), document);
    if (content.length) confirmation = content;
  }

  // free content around the form (headings, intro, notes), kept in source order
  if (element.tagName !== 'FORM') {
    const scratch = element.cloneNode(true);
    scratch.querySelectorAll('.post-submission, .marketo__redirect, form, script, style').forEach((n) => {
      if (n.tagName === 'FORM') n.replaceWith(document.createElement('excat-form-marker'));
      else n.remove();
    });
    if (scratch.querySelector('excat-form-marker')) {
      // split content into before the first form / after the last form
      const head = scratch.cloneNode(true);
      const tail = scratch.cloneNode(true);
      const prune = (root, markerIdx, dir) => {
        const markers = [...root.querySelectorAll('excat-form-marker')];
        const m = markerIdx === 'first' ? markers[0] : markers[markers.length - 1];
        let node = m;
        while (node && node !== root) {
          const sib = dir === 'after' ? 'nextSibling' : 'previousSibling';
          while (node[sib]) node[sib].remove();
          node = node.parentNode;
        }
        root.querySelectorAll('excat-form-marker').forEach((x) => x.remove());
      };
      prune(head, 'first', 'after');
      prune(tail, 'last', 'before');
      before.push(...extractContent(head, document, { images: true }));
      after.push(...extractContent(tail, document, { images: true }));
    } else {
      before.push(...extractContent(scratch, document, { images: true }));
    }
  }

  before.forEach((n) => cells.push([n]));
  forms.forEach((f) => cells.push(...fieldRows(f, document)));
  after.forEach((n) => cells.push([n]));

  if (form) {
    const action = form.getAttribute('action');
    const isMarketo = form.matches('.mktoForm, [data-marketo-form], [id^="mktoForm"]');
    if (action && !isMarketo && !/^(#|javascript:)/i.test(action)) {
      const a = document.createElement('a');
      a.href = absUrl(action);
      a.textContent = absUrl(action);
      cells.push(['Action', 'action', a, '']);
    }
  }
  if (confirmation) cells.push(['Confirmation', 'confirmation', confirmation, '']);
  if (!cells.length) cells.push(['']);

  const option = detectOption(element, form || element);
  const name = option ? `form (${option})` : 'form';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
