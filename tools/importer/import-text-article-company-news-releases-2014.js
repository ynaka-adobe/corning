/* eslint-disable */
/* global WebImporter */

import heroBannerParser from './parsers/hero-banner.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "text-article-company-news-releases-2014",
  "urls": [
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/01/news_center_news_releases_2014_2014010201.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/01/news_center_news_releases_2014_2014010301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/01/news_center_news_releases_2014_2014010601.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/01/news_center_news_releases_2014_2014010602.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/01/news_center_news_releases_2014_2014010701.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/01/news_center_news_releases_2014_2014010702.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/01/news_center_news_releases_2014_2014011501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/01/news_center_news_releases_2014_2014012801.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/02/news_center_news_releases_2014_2014020501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/02/news_center_news_releases_2014_2014020601.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/02/news_center_news_releases_2014_2014020701.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/03/news_center_news_releases_2014_2014030401.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/03/news_center_news_releases_2014_2014030601.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/03/news_center_news_releases_2014_2014032401.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/03/news_center_news_releases_2014_2014033101.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/04/news_center_news_releases_2014_2014040301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/04/news_center_news_releases_2014_2014041501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/04/news_center_news_releases_2014_2014042801.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/04/news_center_news_releases_2014_2014042901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/04/news_center_news_releases_2014_2014042902.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/05/news_center_news_releases_2014_2014052701.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/05/news_center_news_releases_2014_2014052901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/06/news_center_news_releases_2014_2014060301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/06/news_center_news_releases_2014_2014061801.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/06/news_center_news_releases_2014_2014061802.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/06/news_center_news_releases_2014_2014061901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/07/news_center_news_releases_2014_2014071501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/07/news_center_news_releases_2014_2014071601.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/07/news_center_news_releases_2014_2014072901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/08/news_center_news_releases_2014_2014081301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/10/news_center_news_releases_2014_2014100101.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/10/news_center_news_releases_2014_2014100701.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/10/news_center_news_releases_2014_2014102801.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/10/news_center_news_releases_2014_2014103001.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/11/news_center_news_releases_2014_2014110301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/11/news_center_news_releases_2014_2014110401.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/11/news_center_news_releases_2014_2014112001.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/12/news_center_news_releases_2014_2014120201.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/12/news_center_news_releases_2014_2014120301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/12/news_center_news_releases_2014_2014120901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/12/news_center_news_releases_2014_2014120902.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/12/news_center_news_releases_2014_2014121501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/12/specialtymaterials_news_center_news_releases_2014_2014121001.html"
  ],
  "description": "Company news release or article: title band and breadcrumb, then long-form body copy, no hero image (section about-us/news-events/news-releases/2014)",
  "blocks": [
    {
      "name": "hero-banner",
      "instances": [
        "div.content > div:has(> div.bannerContainer.baseComponent)",
        "div.content > div:has(> div.bannerstandard.baseComponent)",
        "div.visual.baseComponent:has(> section.module-story-snippet-visual)",
        "div.content > div:has(> div.storybannershort.baseComponent)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/01/news_center_news_releases_2014_2014010601.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/01/news_center_news_releases_2014_2014010602.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/01/news_center_news_releases_2014_2014010701.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/01/news_center_news_releases_2014_2014010702.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/01/news_center_news_releases_2014_2014011501.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/02/news_center_news_releases_2014_2014020601.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/02/news_center_news_releases_2014_2014020701.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "page-banner",
      "name": "page-banner",
      "selector": [
        "div.content > div:has(> div.bannerContainer.baseComponent)",
        "div.content > div:has(> div.bannerstandard.baseComponent)",
        "div.content > div:has(> div.storybannershort.baseComponent)"
      ],
      "style": null,
      "blocks": [
        "hero-banner"
      ],
      "defaultContent": []
    },
    {
      "id": "main-content",
      "name": "main-content",
      "selector": [
        "main > div.page > div.content",
        "main.ph-page",
        "main > div.page",
        "main"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/01/news_center_news_releases_2014_2014010301.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/01/news_center_news_releases_2014_2014010602.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/01/news_center_news_releases_2014_2014010702.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/01/news_center_news_releases_2014_2014012801.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/02/news_center_news_releases_2014_2014020501.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/02/news_center_news_releases_2014_2014020601.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/03/news_center_news_releases_2014_2014030601.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/03/news_center_news_releases_2014_2014033101.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/04/news_center_news_releases_2014_2014041501.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/06/news_center_news_releases_2014_2014061802.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/07/news_center_news_releases_2014_2014071501.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/07/news_center_news_releases_2014_2014072901.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/08/news_center_news_releases_2014_2014081301.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/10/news_center_news_releases_2014_2014102801.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/11/news_center_news_releases_2014_2014110301.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/12/news_center_news_releases_2014_2014120201.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/12/news_center_news_releases_2014_2014120301.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/12/news_center_news_releases_2014_2014120902.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2014/12/news_center_news_releases_2014_2014121501.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  }
};

const parsers = {
  'hero-banner': heroBannerParser,
};
// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
const sectionTransformers = [corningSectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections ({sitename}-page-corrections.js, when it exists) run last.
const correctionTransformers = [];
const transformers = [corningCleanupTransformer, ...lateTransformers, ...correctionTransformers];
const earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
// Catalog selectors (pageInstances, pageCleanup) count the <script> and <hr> elements the importer
// removes before transform, so a catalog template finds its targets in preprocess.
const CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));

function executeTransformers(hookName, element, payload, list = transformers) {
  const enhancedPayload = { ...payload, template: payload.params?.targets?.template || PAGE_TEMPLATE };
  list.forEach((fn) => {
    try { fn(hookName, element, enhancedPayload); }
    catch (e) { console.error(`Transformer failed at ${hookName}:`, e); }
  });
}

function findBlocksOnPage(document, template, url) {
  const pageBlocks = [];
  const pageKey = (u) => {
    try { const { origin, pathname } = new URL(u); return `${origin}${pathname.replace(/\/$/, '')}`; }
    catch { return u; }
  };
  const key = pageKey(url);
  const claim = (blockDef, selector) => {
    let matches = [];
    try { matches = document.querySelectorAll(selector); } catch { return; }
    matches.forEach((element) => {
      if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
      pageBlocks.push({ name: blockDef.name, selector, element });
    });
  };
  template.blocks.forEach((blockDef) => {
    const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey(u) === key);
    (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
  });
  template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
  return pageBlocks;
}

// Runs the early transformers, then marks each block and section target with an attribute: the
// importer re-creates the body before transform, so only attributes survive, not element references.
function markPageTargets(payload) {
  const { document, params } = payload;
  executeTransformers('beforeTransform', document.body, payload, earlyTransformers);
  const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
    element.setAttribute('data-excat-block', String(i));
    return { name, selector };
  });
  const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
    const target = (section.selector || []).map((s) => { try { return document.querySelector(s); } catch { return null; } }).find(Boolean);
    if (!target) return section;
    target.setAttribute('data-excat-section', String(i));
    return { ...section, selector: [`[data-excat-section="${i}"]`] };
  });
  params.targets = { blocks, template: { ...PAGE_TEMPLATE, sections } };
}

export default {
  preprocess: (payload) => {
    if (CATALOG) markPageTargets(payload);
  },
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;
    params.fragments = [];

    if (!params.targets) markPageTargets(payload);
    const pageBlocks = params.targets.blocks
      .map((block, i) => ({ ...block, element: document.querySelector(`[data-excat-block="${i}"]`) }))
      .filter((block) => block.element);
    executeTransformers('beforeTransform', main, { ...payload, pageBlocks }, lateTransformers);

    pageBlocks.forEach((block) => {
      if (!main.contains(block.element)) return;
      const parser = parsers[block.name];
      if (!parser) return;
      try { parser(block.element, { document, url, params }); }
      catch (e) { console.error(`Failed to parse ${block.name} (${block.selector}):`, e); }
    });

    executeTransformers('afterTransform', main, payload);

    main.appendChild(document.createElement('hr'));
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // A fragment's nodes left `main` before afterTransform: finalize it the same way, without the
    // page-only section breaks and metadata.
    params.fragments.forEach(({ element }) => {
      executeTransformers('afterTransform', element, payload, earlyTransformers);
      WebImporter.rules.transformBackgroundImages(element, document);
      WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
    });

    const rawPath = new URL(params.originalURL).pathname
      .replace(/\/$/, '')
      .replace(/\.html?$/, '');
    const path = WebImporter.FileUtils.sanitizePath(rawPath === '' ? '/index' : rawPath);

    return [{
      element: main,
      path,
      report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) },
    }, ...params.fragments];
  },
};
