const DEFAULT_PARAM = 'q';
const DEFAULT_PLACEHOLDER = 'Search job title or location';
const DEFAULT_LABEL = 'Search';

let formCount = 0;

/**
 * Reads the search target from a link: the first query param with an empty
 * value (e.g. `?keyword=`) names the search field, otherwise `q`.
 * @param {HTMLAnchorElement} link
 * @returns {{ action: URL, param: string }}
 */
function readSearchTarget(link) {
  const action = new URL(link.href, window.location.href);
  let param = DEFAULT_PARAM;
  [...action.searchParams.entries()].some(([key, value]) => {
    if (value === '') {
      param = key;
      return true;
    }
    return false;
  });
  action.searchParams.delete(param);
  return { action, param };
}

function buildForm(link, placeholder) {
  const { action, param } = readSearchTarget(link);
  const label = link.textContent.trim() || DEFAULT_LABEL;
  formCount += 1;
  const inputId = `hero-job-search-input-${formCount}`;

  const form = document.createElement('form');
  form.className = 'hero-job-search-form';
  form.setAttribute('role', 'search');
  form.action = action.href;
  form.method = 'get';

  const inputLabel = document.createElement('label');
  inputLabel.className = 'hero-job-search-label';
  inputLabel.htmlFor = inputId;
  inputLabel.textContent = placeholder;

  const input = document.createElement('input');
  input.type = 'search';
  input.id = inputId;
  input.name = param;
  input.placeholder = placeholder;
  input.autocomplete = 'off';

  const button = document.createElement('button');
  button.type = 'submit';
  button.className = 'hero-job-search-submit';
  button.textContent = label;

  form.append(inputLabel, input, button);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const target = new URL(action.href);
    const term = input.value.trim();
    if (term) target.searchParams.set(param, term);
    window.location.href = target.href;
  });
  return form;
}

/**
 * loads and decorates the block
 * Rows: [optional image row] + content row (heading, text)
 * + search row (link = search URL / button label, optional text = placeholder).
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const rows = [...block.children];
  const picture = block.querySelector('picture');

  // the search row is the last row that contains a link
  const searchRow = [...rows].reverse().find((row) => row.querySelector('a[href]'));
  const searchLink = searchRow ? [...searchRow.querySelectorAll('a[href]')].pop() : null;

  let placeholder = DEFAULT_PLACEHOLDER;
  if (searchLink) {
    const linkPara = searchLink.closest('p, li') || searchLink;
    const textNodes = [...searchRow.querySelectorAll('p, li')]
      .filter((el) => el !== linkPara && !el.querySelector('a, picture') && el.textContent.trim());
    // in a dedicated search row, the plain-text paragraph is the placeholder
    if (textNodes.length && !searchRow.querySelector('h1, h2, h3, h4, h5, h6')) {
      placeholder = textNodes[0].textContent.trim();
      textNodes[0].remove();
    }
    linkPara.remove();
  }

  const content = document.createElement('div');
  content.className = 'hero-job-search-content';
  rows.forEach((row) => {
    [...row.children].forEach((cell) => {
      [...cell.childNodes].forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE && !node.textContent.trim()) return;
        if (picture && node.nodeType === Node.ELEMENT_NODE
          && (node === picture || node.contains(picture))) {
          if (node !== picture) {
            picture.remove();
            if (node.textContent.trim()) content.append(node);
          }
          return;
        }
        content.append(node);
      });
    });
  });

  block.replaceChildren();

  if (picture) {
    const media = document.createElement('div');
    media.className = 'hero-job-search-media';
    media.append(picture);
    const img = picture.querySelector('img');
    if (img) {
      img.loading = 'eager';
      img.setAttribute('fetchpriority', 'high');
    }
    block.append(media);
  } else {
    block.classList.add('no-image');
  }

  const inner = document.createElement('div');
  inner.className = 'hero-job-search-inner';
  inner.append(content);
  if (searchLink) {
    const search = document.createElement('div');
    search.className = 'hero-job-search-search';
    search.append(buildForm(searchLink, placeholder));
    inner.append(search);
  }
  block.append(inner);
}
