/* eslint-disable */
/* global WebImporter */

import heroJobSearchParser from './parsers/hero-job-search.js';
import jobSearchFiltersParser from './parsers/job-search-filters.js';
import formParser from './parsers/form.js';
import jobSearchToolbarParser from './parsers/job-search-toolbar.js';
import jobListingParser from './parsers/job-listing.js';
import columnsTextParser from './parsers/columns-text.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "careers-location",
  "urls": [
    "https://www.corning.com/worldwide/en/careers/locations.html",
    "https://www.corning.com/worldwide/en/careers/locations/apac-region-careers-spotlight.html"
  ],
  "description": "Careers location page on the job-board grid with a left filter column",
  "blocks": [
    {
      "name": "hero-job-search",
      "instances": [
        "section.phw-widget:has(> div.phw-g-i-91149Q)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/careers/locations.html": [
          "body > main > section > div > div"
        ],
        "https://www.corning.com/worldwide/en/careers/locations/apac-region-careers-spotlight.html": [
          "body > main > section > div > div"
        ]
      }
    },
    {
      "name": "job-search-filters",
      "instances": [],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/careers/locations.html": [
          "body > main > div.phw-widget-ctr.phw-g-search-results > div.phw-container > div > div > div.g-col-4.g-col-md-12 > section:nth-child(1) > div > div.phw-pr-2.phw-pl-2.phw-pr-lg-4.phw-pl-lg-4.phw-pt-lg-6.phw-pb-lg-6.phw-p-md-0.phw-content-block._fct-widget-area_19eks_34 > div.phw-mt-3.phw-mt-xl-2.phw-mt-sm-0.phw-pl-md-10.phw-pr-md-10.phw-pl-sm-2.phw-pr-sm-2"
        ],
        "https://www.corning.com/worldwide/en/careers/locations/apac-region-careers-spotlight.html": [
          "body > main > div.phw-widget-ctr.phw-g-search-results > div.phw-container > div > div > div.g-col-4.g-col-md-12 > section:nth-child(1) > div > div.phw-pr-2.phw-pl-2.phw-pr-lg-4.phw-pl-lg-4.phw-pt-lg-6.phw-pb-lg-6.phw-p-md-0.phw-content-block._fct-widget-area_19eks_34 > div.phw-mt-3.phw-mt-xl-2.phw-mt-sm-0.phw-pl-md-10.phw-pr-md-10.phw-pl-sm-2.phw-pr-sm-2"
        ]
      }
    },
    {
      "name": "form",
      "instances": [
        "div.content > div:has(> div.marketo.baseComponent)",
        "div.marketo-form",
        "div.marketo.baseComponent"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/careers/locations.html": [
          "body > main > div.phw-widget-ctr.phw-g-search-results > div.phw-container > div > div > div.g-col-4.g-col-md-12 > section.phw-widget.phw-load-widget.phw-mt-6 > div > div.phw-container > div > div.phw-card-block.phw-p-4.phw-pb-0 > form"
        ],
        "https://www.corning.com/worldwide/en/careers/locations/apac-region-careers-spotlight.html": [
          "body > main > div.phw-widget-ctr.phw-g-search-results > div.phw-container > div > div > div.g-col-4.g-col-md-12 > section.phw-widget.phw-load-widget.phw-mt-6 > div > div.phw-container > div > div.phw-card-block.phw-p-4.phw-pb-0 > form"
        ]
      }
    },
    {
      "name": "job-search-toolbar",
      "instances": [],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/careers/locations.html": [
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div.phw-pt-3.phw-pb-2.phw-pl-2.phw-pr-2.phw-p-sm-1.phw-card-block.phw-stroke-bottom-dark > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/locations/apac-region-careers-spotlight.html": [
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div.phw-pt-3.phw-pb-2.phw-pl-2.phw-pr-2.phw-p-sm-1.phw-card-block.phw-stroke-bottom-dark > div:nth-child(3)"
        ]
      }
    },
    {
      "name": "job-listing",
      "instances": [
        "div.jobs-list > div.phw-grid-3"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/careers/locations.html": [
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div:nth-child(2) > div > div > div > div:nth-child(1)",
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div:nth-child(2) > div > div > div > div:nth-child(2)",
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div:nth-child(2) > div > div > div > div:nth-child(3)",
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div:nth-child(2) > div > div > div > div:nth-child(4)",
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div:nth-child(2) > div > div > div > div:nth-child(5)",
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div:nth-child(2) > div > div > div > div:nth-child(6)",
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div:nth-child(2) > div > div > div > div:nth-child(7)",
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div:nth-child(2) > div > div > div > div:nth-child(8)",
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div:nth-child(2) > div > div > div > div:nth-child(9)",
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div:nth-child(2) > div > div > div > div:nth-child(10)"
        ],
        "https://www.corning.com/worldwide/en/careers/locations/apac-region-careers-spotlight.html": [
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div:nth-child(2) > div > div > div > div:nth-child(1)",
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div:nth-child(2) > div > div > div > div:nth-child(2)",
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div:nth-child(2) > div > div > div > div:nth-child(3)",
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div:nth-child(2) > div > div > div > div:nth-child(4)",
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div:nth-child(2) > div > div > div > div:nth-child(5)",
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div:nth-child(2) > div > div > div > div:nth-child(6)",
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div:nth-child(2) > div > div > div > div:nth-child(7)",
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div:nth-child(2) > div > div > div > div:nth-child(8)",
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div:nth-child(2) > div > div > div > div:nth-child(9)",
          "#skip-facet > div > div > div.phs-facet-results-block.phw-stroke-dark > div:nth-child(1) > div > div:nth-child(2) > div > div > div > div:nth-child(10)"
        ]
      }
    },
    {
      "name": "columns-text",
      "instances": [
        "div.container > div.document-row",
        "div.text-and-icon-component__tabs > div.text-and-icon-component__tab",
        "section.phw-widget:has(> div.phw-g-i-YaRIAJ)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/careers/locations.html": [
          "#skip-facet > div > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/careers/locations/apac-region-careers-spotlight.html": [
          "#skip-facet > div > div > div:nth-child(2)"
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
      "blocks": [],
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
        "hero-job-search",
        "job-search-filters",
        "form",
        "job-search-toolbar",
        "job-listing",
        "columns-text"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/careers/locations.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area",
      "div.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/locations/apac-region-careers-spotlight.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area",
      "div.phw-a11y-modal-area"
    ]
  }
};

const parsers = {
  'hero-job-search': heroJobSearchParser,
  'job-search-filters': jobSearchFiltersParser,
  'form': formParser,
  'job-search-toolbar': jobSearchToolbarParser,
  'job-listing': jobListingParser,
  'columns-text': columnsTextParser,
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
