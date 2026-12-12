/**
 * hero-investor
 * Authored contract (rows, any order is tolerated):
 *   Row with only a picture  -> background image (optional)
 *   First row with a heading -> title (heading, optional text/link)
 *   Remaining rows           -> stock quote bar; each cell becomes one bar item
 *                               (e.g. "NYSE: GLW" | "$106.85" | "-0.25 (-0.23%)" | "delay / date")
 * The quote values are authored static content; no live feed is fetched.
 */
export default function decorate(block) {
  const rows = [...block.querySelectorAll(':scope > div')];

  const media = document.createElement('div');
  media.className = 'hero-investor-media';
  const title = document.createElement('div');
  title.className = 'hero-investor-title';
  const bar = document.createElement('div');
  bar.className = 'hero-investor-quote';
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', 'Stock quote');

  let titleFound = false;
  rows.forEach((row) => {
    const isPictureOnly = row.querySelector('picture') && !row.textContent.trim();
    if (isPictureOnly && !media.children.length) {
      media.append(row.querySelector('picture'));
    } else if (!titleFound && row.querySelector('h1, h2, h3, h4, h5, h6')) {
      titleFound = true;
      [...row.children].forEach((cell) => {
        const pic = cell.querySelector('picture');
        if (pic && !media.children.length) media.append(pic);
        title.append(...cell.childNodes);
      });
    } else if (row.textContent.trim()) {
      [...row.children].forEach((cell) => {
        if (!cell.textContent.trim()) return;
        cell.className = 'hero-investor-quote-item';
        bar.append(cell);
      });
    }
    row.remove();
  });

  if (!media.children.length) block.classList.add('no-image');
  else block.append(media);
  if (title.childNodes.length) block.append(title);
  if (!bar.children.length) return;

  // Like the source, the whole quote strip links to the stock page when the
  // bar carries a single link (e.g. on the ticker cell).
  const links = bar.querySelectorAll('a[href]');
  if (links.length === 1) {
    const [link] = links;
    const strip = document.createElement('a');
    strip.className = 'hero-investor-quote';
    strip.href = link.href;
    strip.setAttribute('aria-label', `Read More of ${link.textContent.trim()} stock information`);
    const label = document.createElement('span');
    label.append(...link.childNodes);
    link.replaceWith(label);
    strip.append(...bar.children);
    block.append(strip);
  } else {
    block.append(bar);
  }
}
