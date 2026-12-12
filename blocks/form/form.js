/**
 * Form block.
 *
 * Authoring contract (one row per field, in display order):
 *   | Label (rich text allowed) | type | options / placeholder / value | required |
 * - type: text (default), email, tel, number, date, url, textarea, select,
 *   checkboxes, radio, consent, hidden, submit, action, confirmation.
 * - A label starting or ending with "*" (or a 4th cell "required"/"yes") marks the field required.
 * - Single-cell rows are free content (heading, intro text, notes) kept in authored order.
 * - "action" row: a link in the row is the POST endpoint (JSON body).
 * - "confirmation" row: rich text shown after a successful submit.
 * - Alternatively the block may contain one link to a same-origin .json form
 *   definition (columns Label, Type, Options, Placeholder, Mandatory, Name, Value).
 */

const KNOWN_TYPES = [
  'text', 'email', 'tel', 'number', 'date', 'url', 'password', 'textarea', 'select',
  'checkboxes', 'checkbox-group', 'checkbox', 'radio', 'consent', 'hidden', 'submit',
  'action', 'confirmation',
];

let formCount = 0;

function slugify(text, fallback) {
  const slug = (text || '')
    .toLowerCase()
    .replace(/\*/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return slug || fallback;
}

function isRequiredToken(text) {
  return /^(required|mandatory|yes|true|x)$/i.test((text || '').trim());
}

/** Remove a leading/trailing "*" from the first/last text nodes of a node. */
function stripAsterisk(node) {
  const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  const texts = [];
  while (walker.nextNode()) texts.push(walker.currentNode);
  let found = false;
  const first = texts.find((t) => t.textContent.trim());
  const last = [...texts].reverse().find((t) => t.textContent.trim());
  if (first && /^\s*\*/.test(first.textContent)) {
    first.textContent = first.textContent.replace(/^\s*\*\s*/, '');
    found = true;
  }
  if (last && /\*\s*$/.test(last.textContent)) {
    last.textContent = last.textContent.replace(/\s*\*\s*$/, '');
    found = true;
  }
  return found;
}

function parseOptions(source) {
  if (!source) return [];
  if (typeof source === 'string') {
    return source.split(/\s*[,;\n]\s*/).map((s) => s.trim()).filter(Boolean);
  }
  const items = [...source.querySelectorAll('li')];
  if (items.length) return items.map((li) => li.textContent.trim()).filter(Boolean);
  const paras = [...source.querySelectorAll('p')];
  if (paras.length > 1) return paras.map((p) => p.textContent.trim()).filter(Boolean);
  return parseOptions(source.textContent);
}

function cellText(cell) {
  if (!cell) return '';
  return typeof cell === 'string' ? cell.trim() : cell.textContent.trim();
}

function labelContent(labelCell) {
  const span = document.createElement('span');
  span.className = 'form-label-text';
  if (typeof labelCell === 'string') {
    span.textContent = labelCell;
  } else if (labelCell) {
    const ps = labelCell.querySelectorAll(':scope > p');
    if (ps.length === 1) span.append(...ps[0].childNodes);
    else span.append(...labelCell.childNodes);
  }
  const marked = stripAsterisk(span);
  return { span, marked };
}

function requiredMarker() {
  const mark = document.createElement('span');
  mark.className = 'form-required';
  mark.setAttribute('aria-hidden', 'true');
  mark.textContent = '*';
  return mark;
}

function buildChoiceGroup(field, type, options, name, id, required) {
  const fieldset = document.createElement('fieldset');
  fieldset.className = 'form-choice-group';
  const legend = document.createElement('legend');
  legend.className = 'form-label';
  if (required) legend.append(requiredMarker());
  legend.append(field.span);
  fieldset.append(legend);
  const inputType = type === 'radio' ? 'radio' : 'checkbox';
  options.forEach((opt, i) => {
    const optId = `${id}-${i}`;
    const wrap = document.createElement('div');
    wrap.className = 'form-choice';
    const input = document.createElement('input');
    input.type = inputType;
    input.id = optId;
    input.name = name;
    input.value = opt;
    if (required && inputType === 'radio' && i === 0) input.required = true;
    const label = document.createElement('label');
    label.htmlFor = optId;
    label.textContent = opt;
    wrap.append(input, label);
    fieldset.append(wrap);
  });
  if (required && inputType === 'checkbox') fieldset.dataset.required = 'true';
  return fieldset;
}

function uniqueName(base, usedNames) {
  if (!usedNames) return base;
  let name = base;
  let n = 2;
  while (usedNames.has(name)) {
    name = `${base}-${n}`;
    n += 1;
  }
  usedNames.add(name);
  return name;
}

function buildField(def, index, formId, usedNames) {
  const type = KNOWN_TYPES.includes(def.type) ? def.type : 'text';
  const label = labelContent(def.label);
  const required = def.required || label.marked;
  const labelText = label.span.textContent.trim();
  const name = uniqueName(def.name || slugify(labelText, `field-${index}`), usedNames);
  const id = `${formId}-${name}`;

  const wrapper = document.createElement('div');
  wrapper.className = `form-field form-field-${type}`;
  if (required) wrapper.classList.add('form-field-required');

  if (type === 'submit') {
    const button = document.createElement('button');
    button.type = 'submit';
    button.className = 'button';
    button.textContent = labelText || 'Submit';
    wrapper.append(button);
    return wrapper;
  }

  if (type === 'hidden') {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = name;
    input.value = cellText(def.extra);
    return input;
  }

  if (type === 'checkboxes' || type === 'checkbox-group' || type === 'radio') {
    wrapper.append(buildChoiceGroup(label, type, parseOptions(def.extra), name, id, required));
    return wrapper;
  }

  if (type === 'consent' || type === 'checkbox') {
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.id = id;
    input.name = name;
    input.value = 'true';
    input.required = required;
    const lbl = document.createElement('label');
    lbl.className = 'form-label';
    lbl.htmlFor = id;
    if (required) lbl.append(requiredMarker());
    lbl.append(label.span);
    wrapper.append(input, lbl);
    return wrapper;
  }

  const lbl = document.createElement('label');
  lbl.className = 'form-label';
  lbl.htmlFor = id;
  if (required) lbl.append(requiredMarker());
  lbl.append(label.span);

  let control;
  if (type === 'textarea') {
    control = document.createElement('textarea');
    const ph = cellText(def.extra);
    if (ph) control.placeholder = ph;
  } else if (type === 'select') {
    control = document.createElement('select');
    const options = parseOptions(def.extra);
    if (required || !options.length) {
      const placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = cellText(def.placeholder) || 'Select...';
      control.append(placeholder);
    }
    options.forEach((opt) => {
      const option = document.createElement('option');
      option.value = opt;
      option.textContent = opt;
      control.append(option);
    });
  } else {
    control = document.createElement('input');
    control.type = type;
    const ph = cellText(def.extra);
    if (ph) control.placeholder = ph;
    if (type === 'email') control.autocomplete = 'email';
    if (type === 'tel') control.autocomplete = 'tel';
  }
  control.id = id;
  control.name = name;
  control.required = required;
  wrapper.append(lbl, control);
  return wrapper;
}

function rowsFromTable(block) {
  return [...block.children].map((row) => {
    const cells = [...row.children];
    if (cells.length < 2) return { content: cells[0] || row };
    return {
      label: cells[0],
      type: cellText(cells[1]).toLowerCase() || 'text',
      extra: cells[2],
      required: isRequiredToken(cellText(cells[3])),
      row,
    };
  });
}

async function rowsFromJson(href) {
  try {
    const resp = await fetch(href);
    if (!resp.ok) return null;
    const json = await resp.json();
    const firstSheet = json[':names'] ? json[json[':names'][0]] : null;
    const data = json.data || firstSheet?.data || [];
    return data.map((r) => ({
      label: r.Label || r.label || '',
      type: (r.Type || r.type || 'text').toLowerCase(),
      extra: r.Options || r.options || r.Placeholder || r.placeholder || r.Value || r.value || '',
      placeholder: r.Placeholder || r.placeholder || '',
      required: isRequiredToken(r.Mandatory || r.mandatory || r.Required || ''),
      name: r.Name || r.name || '',
    }));
  } catch (e) {
    return null;
  }
}

function getJsonDefinitionLink(block) {
  const links = block.querySelectorAll('a[href]');
  if (links.length !== 1 || block.children.length !== 1) return null;
  const url = new URL(links[0].href, window.location.href);
  if (url.origin !== window.location.origin || !url.pathname.endsWith('.json')) return null;
  return url.href;
}

function validateChoiceGroups(form) {
  let valid = true;
  form.querySelectorAll('fieldset[data-required="true"]').forEach((fs) => {
    const checked = fs.querySelector('input:checked');
    const first = fs.querySelector('input');
    if (first) first.setCustomValidity(checked ? '' : 'Please select at least one option.');
    if (!checked) valid = false;
  });
  return valid;
}

function serialize(form) {
  const data = {};
  new FormData(form).forEach((value, key) => {
    if (key in data) data[key] = [].concat(data[key], value);
    else data[key] = value;
  });
  return data;
}

function showConfirmation(block, form, confirmation) {
  const message = document.createElement('div');
  message.className = 'form-confirmation';
  message.setAttribute('role', 'status');
  if (confirmation) message.append(...confirmation.childNodes);
  else message.textContent = 'Thank you. Your submission has been received.';
  form.replaceWith(message);
  message.setAttribute('tabindex', '-1');
  message.focus();
}

export default async function decorate(block) {
  formCount += 1;
  const formId = `form-${formCount}`;
  const jsonHref = getJsonDefinitionLink(block);
  let rows = null;
  if (jsonHref) rows = await rowsFromJson(jsonHref);
  if (!rows) rows = rowsFromTable(block);

  const form = document.createElement('form');
  form.className = 'form-body';
  form.noValidate = false;
  let action = null;
  let confirmation = null;
  const fields = document.createElement('div');
  fields.className = 'form-fields';
  const usedNames = new Set();

  rows.forEach((def, i) => {
    if (def.content) {
      const content = document.createElement('div');
      content.className = 'form-content';
      content.append(...def.content.childNodes);
      fields.append(content);
      return;
    }
    if (def.type === 'action') {
      const link = def.row?.querySelector('a[href]');
      const href = link?.href || cellText(def.extra);
      if (href) action = href;
      return;
    }
    if (def.type === 'confirmation') {
      confirmation = document.createElement('div');
      const src = (def.extra && typeof def.extra !== 'string') ? def.extra : def.label;
      if (typeof src === 'string') confirmation.textContent = src;
      else if (src) confirmation.append(...src.childNodes);
      return;
    }
    fields.append(buildField(def, i, formId, usedNames));
  });

  if (!fields.querySelector('button[type="submit"]')) {
    const submit = buildField({ label: 'Submit', type: 'submit' }, rows.length, formId);
    fields.append(submit);
  }

  form.append(fields);
  if (action) form.action = action;

  form.addEventListener('change', (e) => {
    if (e.target.closest('fieldset[data-required="true"]')) validateChoiceGroups(form);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    validateChoiceGroups(form);
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const button = form.querySelector('button[type="submit"]');
    if (button) button.disabled = true;
    form.classList.remove('form-has-error');
    if (!action) {
      showConfirmation(block, form, confirmation);
      return;
    }
    try {
      const resp = await fetch(action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: serialize(form) }),
      });
      if (!resp.ok) throw new Error(`Submit failed: ${resp.status}`);
      showConfirmation(block, form, confirmation);
    } catch (err) {
      form.classList.add('form-has-error');
      let error = form.querySelector('.form-error');
      if (!error) {
        error = document.createElement('p');
        error.className = 'form-error';
        error.setAttribute('role', 'alert');
        form.append(error);
      }
      error.textContent = 'Sorry, something went wrong. Please try again.';
      if (button) button.disabled = false;
    }
  });

  block.replaceChildren(form);
}
