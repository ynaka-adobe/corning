/* eslint-disable */
/* global WebImporter */

/**
 * Corning site cleanup transformer (generic, shared by all corning templates).
 *
 * beforeTransform:
 *   1. Replays payload.template.pageCleanup for the current page (matched by URL path):
 *      each selector in order, removing its element only when it matches exactly one element.
 *   2. Applies catalog cleanup rules (migration-work/catalog-template.json cleanup.rules[])
 *      to elements outside <main>, only on pages NOT listed for that rule (listed pages are
 *      already covered by their per-page pageCleanup replay).
 *   No other removals here: catalog selectors were captured with site chrome in place.
 *
 * afterTransform:
 *   Removes site chrome (header, footer, nav, breadcrumbs, social share, consent UI,
 *   tracking scripts/styles/iframes) and tracking attributes.
 */

// Pages (URL paths) listed per catalog cleanup rule, from catalog-template.json cleanup.pages
// (site-wide list, so the transformer stays reusable across all corning templates).
const CATALOG_RULES = [
  {
    rule: "[id*=\"onetrust\"]",
    pages: [
      "/worldwide/en.html",
      "/worldwide/en/clm.html",
      "/worldwide/en/cls-commerce-maintenance.html",
      "/worldwide/en/coc-flexnap-announcement.html",
      "/worldwide/en/coc-portal-maintenance.html",
      "/worldwide/en/coming-soon.html",
      "/worldwide/en/contact-us.html",
      "/worldwide/en/cookies.html",
      "/worldwide/en/corning-cookie-policy.html",
      "/worldwide/en/disclosure-statements.html",
      "/worldwide/en/legal-notices.html",
      "/worldwide/en/password-reset.html",
      "/worldwide/en/privacy-policy.html",
      "/worldwide/en/privacy-policy/binding-corporate-rules.html",
      "/worldwide/en/privacy-policy/global-data.html",
      "/worldwide/en/privacy-policy/notice_cctv.html",
      "/worldwide/en/privacy-policy/notice_vms.html",
      "/worldwide/en/privacy-policy/privacy-notice-for-customers.html",
      "/worldwide/en/privacy-policy/privacy-notice-for-suppliers.html",
      "/worldwide/en/products/advanced-optics.html",
      "/worldwide/en/products/advanced-optics/capabilities.html",
      "/worldwide/en/products/advanced-optics/how-to-buy.html",
      "/worldwide/en/products/advanced-optics/news-events/news-and-media.html",
      "/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions.html",
      "/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/3d-sensing-for-next-gen-mobile-phones.html",
      "/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/advanced-packaging-carriers.html",
      "/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/corning-leadership-in-glass-award-2018.html",
      "/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/menlo-micro-corning-tgv-press-release.html",
      "/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/precision-glass-solutions-q-a-with-dave-velasquez.html",
      "/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/wafer-level-optic-solutions.html",
      "/worldwide/en/products/advanced-optics/product-materials/Semiconductor-Solutions.html",
      "/worldwide/en/products/advanced-optics/product-materials/aerospace-defense.html",
      "/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity.html",
      "/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity/microwave-authorized-distributors.html",
      "/worldwide/en/products/advanced-optics/product-materials/analytic-instruments.html",
      "/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses.html",
      "/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/A-25H-D0_variable_focus_liquid_lens.html",
      "/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/PhotonicsWest2020.html",
      "/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series/varioptic-C-C-39N0-A1-250.html",
      "/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series/varioptic-C-C-39N0-A1-350.html",
      "/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/corning_varioptic_lenses_introduces_new_a-58n_variable_focus_liquid-lens.html",
      "/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/request_a_quote.html",
      "/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/subscribe-to-mailing-list.html",
      "/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-v-series.html",
      "/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-drivers.html",
      "/worldwide/en/products/advanced-optics/product-materials/laser-optics.html",
      "/worldwide/en/products/advanced-optics/product-materials/optical-materials/germicidal-irradiation.html",
      "/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics.html",
      "/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components.html",
      "/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/semiconductor-glass-wafers.html",
      "/worldwide/en/products/advanced-optics/product-materials/specialty-fiber.html",
      "/worldwide/en/products/advanced-optics/product-materials/specialty-fiber/light-diffusing-fiber2/delft-university-of-technology-collaboration-corning-fibrance-infraconcepts-versalume.html",
      "/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/glass-powders1.html",
      "/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/glass-products-data-sheets.html",
      "/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/qsse-certificates.html",
      "/worldwide/en/products/advanced-optics/resources.html",
      "/worldwide/en/products/advanced-optics/resources/technical-papers.html",
      "/worldwide/en/products/advanced-optics/resources/videos.html",
      "/worldwide/en/products/advanced-optics/virtual-trade-show.html",
      "/worldwide/en/products/display-glass.html",
      "/worldwide/en/products/display-glass/applications.html",
      "/worldwide/en/products/display-glass/carrying-handheld-devices-into-the-flexible-oled-future.html",
      "/worldwide/en/products/display-glass/display-views-blog.html",
      "/worldwide/en/products/display-glass/display-views-blog/What-are-transmissive-and-emissive-displays-and-how-should-we-think-about-them.html",
      "/worldwide/en/products/display-glass/display-views-blog/a-more-connected-5G-future.html",
      "/worldwide/en/products/display-glass/display-views-blog/blog-subscription.html",
      "/worldwide/en/products/display-glass/display-views-blog/carrying-handheld-devices-into-the-flexible-oled-future.html",
      "/worldwide/en/products/display-glass/display-views-blog/corning-celebrates-opening-of-new-gen-10-5-lcd-glass-substrate.html",
      "/worldwide/en/products/display-glass/display-views-blog/the-glass-stack.html",
      "/worldwide/en/products/display-glass/display-views-blog/the-rise-of-display-glass.html",
      "/worldwide/en/products/display-glass/display-views-blog/why-glass-matters.html",
      "/worldwide/en/products/display-glass/news/news-releases/2021/03/corning-announces-moderate-price-increase-for-display-glass-prod3.html",
      "/worldwide/en/products/display-glass/news/news-releases/2021/06/corning-announces-moderate-price-increase-for-display-glass-prod.html",
      "/worldwide/en/products/display-glass/news/news-releases/2021/corning-announces-moderate-price-increase-for-display-glass-prod.html",
      "/worldwide/en/products/display-glass/news/news-releases/2022/03/corning-astra-class-chosen-for-samsung-displays-quantum-dot-displays.html",
      "/worldwide/en/products/display-glass/our-legacy.html",
      "/worldwide/en/products/display-glass/our-legacy/a-vision-for-television.html",
      "/worldwide/en/products/display-glass/our-legacy/formed-in-air.html",
      "/worldwide/en/products/display-glass/our-legacy/fusion-for-the-future.html",
      "/worldwide/en/products/display-glass/products.html",
      "/worldwide/en/products/display-glass/products/corning-astra-glass.html",
      "/worldwide/en/products/display-glass/products/corning-astra-glass/8k-feature-article.html",
      "/worldwide/en/products/display-glass/resources/technical-papers.html",
      "/worldwide/en/products/display-glass/sid-2022.html",
      "/worldwide/en/products/display-glass/the-glass-stack.html",
      "/worldwide/en/products/display-glass/the-rise-of-display-glass.html",
      "/worldwide/en/products/display-glass/today-s-high-performance-displays-.html",
      "/worldwide/en/products/environmental-technologies.html",
      "/worldwide/en/products/environmental-technologies/20_years_DPF_2.html",
      "/worldwide/en/products/environmental-technologies/20_years_DPF_3.html",
      "/worldwide/en/products/environmental-technologies/50M-gpf-milestone.html",
      "/worldwide/en/products/environmental-technologies/can-us-cars-get-cleaner.html",
      "/worldwide/en/products/environmental-technologies/ceramics-more-than-dishes.html",
      "/worldwide/en/products/environmental-technologies/corning-is-committed-to-cleaner-air.html",
      "/worldwide/en/products/environmental-technologies/corning-is-committed-to-cleaner-air/facts-and-figures.html",
      "/worldwide/en/products/environmental-technologies/download-forms/document-download-thank-you.html",
      "/worldwide/en/products/environmental-technologies/indias-struggle-for-cleaner-air.html",
      "/worldwide/en/products/environmental-technologies/industrial-applications.html",
      "/worldwide/en/products/environmental-technologies/life-is-breathtaking.html",
      "/worldwide/en/products/environmental-technologies/news-events/news-releases/2021/10/corning-announces-pricing-actions-for-emissions-control-products.html",
      "/worldwide/en/products/environmental-technologies/resources/hr-recruiting-resources.html",
      "/worldwide/en/products/environmental-technologies/services.html",
      "/worldwide/en/products/environmental-technologies/the-us-has-come-a-long-way-since-the-u-s-clean-air-act.html",
      "/worldwide/en/products/pharmaceutical-technologies.html",
      "/worldwide/en/products/pharmaceutical-technologies/corning-pharma-analytics/glass-forum-web-registration.html",
      "/worldwide/en/products/pharmaceutical-technologies/news-events/corning-s-durham-facility-to-help-vaccinate-the-world-with-milli.html",
      "/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/cerium-tubing.html",
      "/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-crushables.html",
      "/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-glass-frit-and-powder.html",
      "/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-science.html",
      "/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-syringes.html",
      "/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/other-tube-applications.html",
      "/worldwide/en/products/pharmaceutical-technologies/resources/contact-us-corning-pharmaceutical-glass-tubing-vials.html",
      "/worldwide/en/products/pharmaceutical-technologies/resources/form-ebook-delivering-value-corning-velocity-coating-technology.html",
      "/worldwide/en/products/pharmaceutical-technologies/resources/parenteral-drug-association-parenteral-packaging-conference-2024.html",
      "/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/4-tips-to-optimize-fill-finish-in-pharmaceutical-manufacturing.html",
      "/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/annex-1-enhancing-pharmaceutical-safety-through-advanced-glass-vial-technologies.html",
      "/worldwide/en/products/pharmaceutical-technologies/resources/pharmapack-europe-2026.html",
      "/worldwide/en/products/pharmaceutical-technologies/resources/seminar-series-considerations-selecting-pharmaceutical-glass.html",
      "/worldwide/en/products/pharmaceutical-technologies/resources/subscribe-pharmaglass-insights-content.html",
      "/worldwide/en/products/pharmaceutical-technologies/resources/subscribe-sustainability-updates-content.html",
      "/worldwide/en/products/pharmaceutical-technologies/subscription-form.html",
      "/worldwide/en/products/pharmaceutical-technologies/valor-glass.html",
      "/worldwide/en/products/pharmaceutical-technologies/valor-glass/revolutionary-glass-package-valor-pharmaceutical.html",
      "/worldwide/en/screen-protectors.html",
      "/worldwide/en/smsprivacy-policy.html",
      "/worldwide/en/thank-you.html",
      "/worldwide/en/the-progress-report",
      "/worldwide/en/user-activation.html",
      "/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/resources.html",
    ],
  },
  {
    rule: "body [class*=\"modal\"]:not(nav *)",
    pages: [
      "/worldwide/en.html",
      "/worldwide/en/products/advanced-optics.html",
      "/worldwide/en/products/advanced-optics/capabilities.html",
      "/worldwide/en/products/advanced-optics/how-to-buy.html",
      "/worldwide/en/products/advanced-optics/news-events/news-and-media.html",
      "/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions.html",
      "/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/advanced-packaging-carriers.html",
      "/worldwide/en/products/advanced-optics/product-materials/Semiconductor-Solutions.html",
      "/worldwide/en/products/advanced-optics/product-materials/aerospace-defense.html",
      "/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity.html",
      "/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity/microwave-authorized-distributors.html",
      "/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/missile-domes-radomes.html",
      "/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/telescope-mirror-lens-blanks.html",
      "/worldwide/en/products/advanced-optics/product-materials/analytic-instruments.html",
      "/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses.html",
      "/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/webinar-series.html",
      "/worldwide/en/products/advanced-optics/product-materials/optical-materials.html",
      "/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics.html",
      "/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components.html",
      "/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/semiconductor-glass-wafers.html",
      "/worldwide/en/products/advanced-optics/product-materials/specialty-fiber.html",
      "/worldwide/en/products/advanced-optics/product-materials/specialty-fiber/light-diffusing-fiber2.html",
      "/worldwide/en/products/advanced-optics/resources.html",
      "/worldwide/en/products/advanced-optics/resources/videos.html",
      "/worldwide/en/products/advanced-optics/virtual-trade-show.html",
      "/worldwide/en/products/display-glass.html",
      "/worldwide/en/products/display-glass/applications.html",
      "/worldwide/en/products/display-glass/display-views-blog.html",
      "/worldwide/en/products/display-glass/our-legacy.html",
      "/worldwide/en/products/display-glass/our-legacy/a-vision-for-television.html",
      "/worldwide/en/products/display-glass/our-legacy/formed-in-air.html",
      "/worldwide/en/products/display-glass/our-legacy/fusion-for-the-future.html",
      "/worldwide/en/products/display-glass/our-legacy/the-glass-that-changed-the-world.html",
      "/worldwide/en/products/display-glass/products/corning-astra-glass/8k-feature-article.html",
      "/worldwide/en/products/display-glass/sid-2022.html",
      "/worldwide/en/products/environmental-technologies.html",
      "/worldwide/en/products/environmental-technologies/corning-is-committed-to-cleaner-air.html",
      "/worldwide/en/products/environmental-technologies/services.html",
      "/worldwide/en/products/pharmaceutical-technologies.html",
      "/worldwide/en/products/pharmaceutical-technologies/corning-pharma-analytics.html",
      "/worldwide/en/products/pharmaceutical-technologies/pharma-technologies-delamination.html",
      "/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing.html",
      "/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-cartridges.html",
      "/worldwide/en/products/pharmaceutical-technologies/rtu-vials.html",
      "/worldwide/en/products/pharmaceutical-technologies/valor-glass.html",
      "/worldwide/en/products/pharmaceutical-technologies/valor-glass/transforming-the-pharmaceutical-packaging-industry.html",
      "/worldwide/en/products/pharmaceutical-technologies/velocity.html",
      "/worldwide/en/products/pharmaceutical-technologies/viridian.html",
    ],
  },
  {
    rule: "[class*=\"region-selector\"]",
    pages: [
      "/worldwide/en/the-progress-report",
    ],
  },
];

function normalizePath(u) {
  if (!u) return '';
  let path = String(u);
  try {
    path = new URL(path, 'https://www.corning.com').pathname;
  } catch (e) {
    path = path.replace(/^https?:\/\/[^/]+/, '').split(/[?#]/)[0];
  }
  try { path = decodeURIComponent(path); } catch (e) { /* keep raw */ }
  path = path.replace(/\/+$/, '');
  return path || '/';
}

function getPagePath(payload) {
  const params = payload.params || {};
  return normalizePath(params.originalURL || payload.originalURL || payload.url
    || (payload.document && payload.document.URL));
}

function findPageCleanup(pageCleanup, pagePath) {
  if (!pageCleanup || typeof pageCleanup !== 'object') return [];
  const key = Object.keys(pageCleanup).find((k) => normalizePath(k) === pagePath);
  return key ? (pageCleanup[key] || []) : [];
}

function safeQueryAll(root, selector) {
  try {
    return [...root.querySelectorAll(selector)];
  } catch (e) {
    return [];
  }
}

function removeAll(root, selectors) {
  selectors.forEach((sel) => safeQueryAll(root, sel).forEach((el) => el.remove()));
}

export default function transform(hookName, element, payload) {
  const document = payload.document || element.ownerDocument;
  const template = payload.template || {};

  if (hookName === 'beforeTransform') {
    const pagePath = getPagePath(payload);

    // 1. Replay per-page cleanup in order; skip selectors matching none or several elements.
    // The catalog's "modal" popup rule also matched content inside main (card item-text next to a
    // video-modal launcher, tab panels): keep an element in main that holds text unless it is itself
    // a popup/overlay/consent container.
    findPageCleanup(template.pageCleanup, pagePath).forEach((sel) => {
      const matches = safeQueryAll(document, sel);
      if (matches.length !== 1) return;
      const el = matches[0];
      const own = `${el.id || ''} ${typeof el.className === 'string' ? el.className : ''}`;
      const isChrome = /modal(?!-launch)|popup|overlay|cookie|consent|onetrust|region-selector/i.test(own);
      if (el.closest('main') && !isChrome && el.textContent.replace(/\s+/g, '').length > 0) return;
      el.remove();
    });

    // 1b. Attribute/whitespace-only normalisations (no element removed, so catalog selectors still match):
    //  - responsive <picture>: point the <img> fallback (mobile-360) at the largest rendition;
    //  - a <br> at the end of <b>/<strong> ("<b>China<br></b>Cara Xie") is dropped on conversion and the
    //    label runs into the next text: move it after the bold element.
    safeQueryAll(document, 'picture').forEach((pic) => {
      const img = pic.querySelector('img');
      if (!img) return;
      const srcs = [...pic.querySelectorAll('source[srcset]')]
        .map((s) => s.getAttribute('srcset').split(',')[0].trim().split(/\s+/)[0])
        .filter(Boolean);
      const best = srcs.find((s) => /retina-2048|desktop/i.test(s)) || srcs[srcs.length - 1];
      if (best) img.setAttribute('src', best);
    });
    safeQueryAll(document, 'b, strong').forEach((el) => {
      let last = el.lastChild;
      while (last && last.nodeType === 3 && !last.textContent.trim()) last = last.previousSibling;
      if (last && last.nodeType === 1 && last.tagName === 'BR') el.after(last);
    });

    // 2. Catalog rules outside <main>, only on pages not listed for the rule.
    CATALOG_RULES.forEach(({ rule, pages }) => {
      const listed = (pages || []).some((p) => normalizePath(p) === pagePath);
      if (listed) return;
      safeQueryAll(document, rule)
        .filter((el) => el.isConnected && !el.closest('main'))
        .forEach((el) => el.remove());
    });
  }

  if (hookName === 'afterTransform') {
    // Site header / footer (catalog/.pages/_global/header.json, footer.json) and related chrome.
    removeAll(element, [
      'header.js-mainHeader',
      'header',
      '#sticky-phantom',
      '#global-search',
      'footer.footer',
      'footer',
      '.micrositeHeader',
    ]);

    // Breadcrumbs.
    removeAll(element, [
      'section.breadcrumb-section',
      '.cmp-breadcrumb',
      'ul.breadcrumb',
      'div.breadcrumb',
      '.micrositeHeader__breadcrumb',
      'nav[aria-label*="readcrumb" i]',
    ]);

    // Social share bars.
    removeAll(element, [
      '.social-sharing',
      '.graphic-social-sharing',
      '.module-sharing-tools',
      '.addthis_toolbox',
    ]);
    // Leftover share links (spacer.png icon only).
    safeQueryAll(element, 'a').forEach((a) => {
      const imgs = [...a.querySelectorAll('img')];
      if (imgs.length && imgs.every((i) => /spacer\.png/i.test(i.getAttribute('src') || ''))
        && !a.textContent.trim()) a.remove();
    });

    // Visually hidden SEO title ("Title | Site | Corning") placed before <main>; the page title is
    // kept in metadata.
    removeAll(element, ['h1.welcome-msg']);

    // Responsive duplicates: the mobile-only copy of a title next to its desktop copy.
    safeQueryAll(element, '.visible-device').forEach((el) => {
      if (el.parentElement && el.parentElement.querySelector(':scope > .visible-desktop')) el.remove();
    });

    // Typed link arrows ("Read More >"): the site styles add the chevron, so drop the trailing one.
    safeQueryAll(element, 'a').forEach((a) => {
      const last = a.lastChild;
      if (last && last.nodeType === 3 && /\s*(&gt;|>|›|»)\s*$/.test(last.textContent)
        && a.textContent.replace(/\s*(>|›|»)\s*$/, '').trim()) {
        last.textContent = last.textContent.replace(/\s*(>|›|»)\s*$/, '');
      }
    });

    // Widget ids rendered as text (Phenom: a bare 32-hex token).
    safeQueryAll(element, 'p, div, span').forEach((el) => {
      if (!el.children.length && /^[0-9a-f]{32}$/i.test(el.textContent.trim())) el.remove();
    });

    // Tracking pixels.
    safeQueryAll(element, 'img').forEach((img) => {
      const src = img.getAttribute('src') || '';
      if (/bat\.bing\.com|bizible|facebook\.com\/tr|linkedin\.com\/(collect|px)|doubleclick\.net|google-analytics\.com|demdex\.net/i.test(src)
        || /spacer\.png/i.test(src)) {
        const wrap = img.closest('picture') || img;
        wrap.remove();
      }
    });

    // Remaining navigation outside block tables.
    safeQueryAll(element, 'nav').forEach((nav) => {
      if (nav.isConnected && !nav.closest('table')) nav.remove();
    });

    // Cookie / consent UI and tag manager containers.
    removeAll(element, [
      '[id*="onetrust"]',
      '[class*="onetrust"]',
      '.optanon-alert-box-wrapper',
      '#GtmDiv',
    ]);

    // Scripts, styles, tracking iframes and other non-authorable elements.
    removeAll(element, [
      'script',
      'style',
      'noscript',
      'link',
      'iframe[src^="javascript:"]',
      'iframe[style*="display: none"]',
      'iframe[src*="googletagmanager"]',
      'iframe[src*="doubleclick"]',
      'iframe[src*="onetrust"]',
    ]);

    // Tracking / inline handler attributes.
    safeQueryAll(element, '*').forEach((el) => {
      [...el.attributes].forEach(({ name }) => {
        if (/^on[a-z]+$/i.test(name)
          || /^data-(analytics|track|tracking|gtm|ga|fusion-index|reactroot)/i.test(name)) {
          el.removeAttribute(name);
        }
      });
    });
  }
}
