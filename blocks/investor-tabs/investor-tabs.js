export default async function decorate(block) {
  const rows = [...block.children];

  // Build tab navigation and panels
  const tabNav = document.createElement('ul');
  tabNav.className = 'tabs-nav';

  const panels = [];

  rows.forEach((row, index) => {
    const cells = [...row.children];
    // Cell 0: tab label text
    // Cell 1: image
    // Cell 2: text content (h3 + p + link)
    const tabLabel = cells[0]?.textContent?.trim() || `Tab ${index + 1}`;
    const imageCell = cells[1];
    const contentCell = cells[2];

    // Create tab button
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.textContent = tabLabel;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
    if (index === 0) btn.classList.add('active');
    li.appendChild(btn);
    tabNav.appendChild(li);

    // Create panel
    const panel = document.createElement('div');
    panel.className = 'tab-panel';
    panel.setAttribute('role', 'tabpanel');
    if (index === 0) panel.classList.add('active');

    // Image column
    const imgDiv = document.createElement('div');
    imgDiv.className = 'panel-image';
    if (imageCell) {
      const pic = imageCell.querySelector('picture');
      if (pic) imgDiv.appendChild(pic);
    }

    // Content column
    const contentDiv = document.createElement('div');
    contentDiv.className = 'panel-content';
    const innerWrap = document.createElement('div');
    if (contentCell) {
      innerWrap.innerHTML = contentCell.innerHTML;
    }
    contentDiv.appendChild(innerWrap);

    panel.appendChild(imgDiv);
    panel.appendChild(contentDiv);
    panels.push(panel);

    // Tab click handler
    btn.addEventListener('click', () => {
      tabNav.querySelectorAll('button').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      block.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      panel.classList.add('active');
    });
  });

  // Replace block contents
  block.textContent = '';
  block.appendChild(tabNav);
  panels.forEach((p) => block.appendChild(p));
}
