/**
 * cta-bar: one line of text (heading or paragraph) with one or more buttons.
 * Authored as one row with two cells: [text] [button link(s)].
 * If authored as a single cell, trailing paragraphs that hold only links
 * become the actions.
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const text = document.createElement('div');
  text.className = 'cta-bar-text';
  const actions = document.createElement('div');
  actions.className = 'cta-bar-actions';

  const isLinkOnly = (el) => {
    const links = el.querySelectorAll('a[href]');
    if (!links.length) return false;
    const linkText = [...links].map((a) => a.textContent).join('').trim();
    return linkText === el.textContent.trim();
  };

  const cells = [...block.children].flatMap((row) => [...row.children]);
  cells.forEach((cell) => {
    if (isLinkOnly(cell)) {
      actions.append(...cell.childNodes);
      return;
    }
    const nodes = [...cell.children];
    if (!nodes.length) {
      if (cell.textContent.trim()) {
        const p = document.createElement('p');
        p.textContent = cell.textContent.trim();
        text.append(p);
      }
      return;
    }
    // trailing link-only elements in a mixed cell become actions
    let split = nodes.length;
    while (split > 0 && isLinkOnly(nodes[split - 1])) split -= 1;
    if (split === 0) split = nodes.length; // only links and no text elsewhere: keep as text
    nodes.slice(0, split).forEach((n) => text.append(n));
    nodes.slice(split).forEach((n) => actions.append(n));
  });

  actions.querySelectorAll('a[href]').forEach((a) => a.classList.add('button'));

  const children = [];
  if (text.children.length) children.push(text);
  if (actions.childNodes.length) children.push(actions);
  block.replaceChildren(...children);
}
