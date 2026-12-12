/* eslint-disable */
/* global WebImporter */

import heroBannerParser from './parsers/hero-banner.js';
import embedVideoParser from './parsers/embed-video.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "news-article-right-rail",
  "urls": [
    "https://www.corning.com/worldwide/en/about-us/news-events/company-statement-xinhao.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-and-auo-collaborate-to-meet-evolving-consumer-demand-for-cutting-edge-curved-automotive-display-modules.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-announces-collaboration-with-jdi-on-brighter-transparent-display-technology.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-honored-by-the-american-ceramic-society-for-developing-e.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-incorporated-and-suny-corning-community-college-award-scholarship-to-help-address-local-nursing-shortage.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-precision-glass-solutions-announces-collaboration-with-pixelligent.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-showcases-rd-innovation-at-2020-taiwan-innotech-expo.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-to-collaborate-with-wesco-and-nokia-to-help-speed-rural-broadband-deployment.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/cornings-award-winning-livinghinge-technology-to-be-featured-in-tianmas-vehicle-cockpit-displays.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/cornings-office-of-racial-equality-and-social-unity-announces-2023-edge-for-tomorrow-future-teachers-grant-recipient.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/04/corning-ceo-wendell-weeks-delivers-keynote-at-national-day-of-glass.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/advanced-flow-facility-opens-to-help-accelerate-development-of-pharmaceuticals.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/afpt_helps_speed_creation_of_future_medicines.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/afr-news-releases.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/articles.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/periodic-table-elements/boron.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/periodic-table-elements/copper.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/periodic-table-elements/potassium.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/periodic-table-elements/silicon.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/periodic-table-elements/silver.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/accountability/social-responsibility-audit.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/social/conflict-minerals-policy.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/statement-on-human-trafficking-and-slavery.html",
    "https://www.corning.com/worldwide/en/eu-whistleblower.html"
  ],
  "description": "News article with a narrow right rail column beside the main body text",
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
        "https://www.corning.com/worldwide/en/about-us/news-events/company-statement-xinhao.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-and-auo-collaborate-to-meet-evolving-consumer-demand-for-cutting-edge-curved-automotive-display-modules.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-announces-collaboration-with-jdi-on-brighter-transparent-display-technology.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-honored-by-the-american-ceramic-society-for-developing-e.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-incorporated-and-suny-corning-community-college-award-scholarship-to-help-address-local-nursing-shortage.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-precision-glass-solutions-announces-collaboration-with-pixelligent.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-showcases-rd-innovation-at-2020-taiwan-innotech-expo.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-to-collaborate-with-wesco-and-nokia-to-help-speed-rural-broadband-deployment.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/cornings-award-winning-livinghinge-technology-to-be-featured-in-tianmas-vehicle-cockpit-displays.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/cornings-office-of-racial-equality-and-social-unity-announces-2023-edge-for-tomorrow-future-teachers-grant-recipient.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/04/corning-ceo-wendell-weeks-delivers-keynote-at-national-day-of-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/advanced-flow-facility-opens-to-help-accelerate-development-of-pharmaceuticals.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/afpt_helps_speed_creation_of_future_medicines.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/eu-whistleblower.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ]
      }
    },
    {
      "name": "embed-video",
      "instances": [
        "div.video.baseComponent",
        "div.openmodule.baseComponent",
        "div.htmlcontainer:has(iframe)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/periodic-table-elements/boron.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.col-sm-9 > div > div.video.baseComponent"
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
      "blocks": [
        "embed-video"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-and-auo-collaborate-to-meet-evolving-consumer-demand-for-cutting-edge-curved-automotive-display-modules.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-incorporated-and-suny-corning-community-college-award-scholarship-to-help-address-local-nursing-shortage.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-to-collaborate-with-wesco-and-nokia-to-help-speed-rural-broadband-deployment.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/cornings-office-of-racial-equality-and-social-unity-announces-2023-edge-for-tomorrow-future-teachers-grant-recipient.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/04/corning-ceo-wendell-weeks-delivers-keynote-at-national-day-of-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/advanced-flow-facility-opens-to-help-accelerate-development-of-pharmaceuticals.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/afpt_helps_speed_creation_of_future_medicines.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/articles.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/periodic-table-elements/copper.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/periodic-table-elements/silver.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/accountability/social-responsibility-audit.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/social/conflict-minerals-policy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/statement-on-human-trafficking-and-slavery.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  }
};

const parsers = {
  'hero-banner': heroBannerParser,
  'embed-video': embedVideoParser,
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
