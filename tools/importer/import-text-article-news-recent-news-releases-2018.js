/* eslint-disable */
/* global WebImporter */

import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "text-article-news-recent-news-releases-2018",
  "urls": [
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/01/corning-celebrates-opening-of-fiber-optic-cable-manufacturing-facility.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/01/corning-reports-fourth-quarter-and-full-year-2017-financial-results-and-continued-progress-on-strategy-and-capital-allocation-framework.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/02/corning-announces-quarterly-dividend-increase.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/02/corning-honored-with-cummins-new-product-development-award.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/03/corning-and-auo-launch-solar-panel-project-to-generate-green-power.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/03/corning-announces-high-fiber-count-rapid-installation-ribbon-cable.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/03/corning-to-showcase-industry-leadership-at-2018-optical-networking-and-communication-conference.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/03/corning-txf-optical-fiber-advances-next-generation-long-haul-networks.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/04/corning-declares-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/04/corning-holds-annual-meeting-of-shareholders.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/04/corning-named-2018-energy-star-partner-of-the-year.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/04/corning-recognizes-outstanding-work-in-continuous-flow-reactors-.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/04/corning-reports-first-quarter-2018-financial-results-and-continued-progress-on-strategy-and-capital-allocation-framework.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/04/corning-to-construct-high-volume-manufacturing-facility-for-valor-glass.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/05/corning-opens-worlds-largest-lcd-glass-substrate-facility-in-china.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/05/corning-showcases-industry-leading-advanced-glass-solutions-at-SIDs-display-week-2018.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/05/corning-wins-data-center-solutions-award-for-sixth-consecutive-year.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/06/corning-celebrates-its-1-millionth-gasoline-particulate-filter.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/06/corning-ceo-honors-the-companys-class-of-43-and-class-of-68.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/06/corning-closes-acquisition-of-substantially-all-of-3Ms-communication-markets-division.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/07/corning-announces-corning-gorilla-glass-dx-and-corning-gorilla-glass-dx.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/07/corning-continues-to-invest-in-hefei-facility-to-meet-growing-demand-for-gasoline-particulate-filters.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/07/corning-declares-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/07/corning-introduces-corning-gorilla-glass-6-delivering-improved-durability-for-next-generation-mobile-devices.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/07/corning-reports-second-quarter-2018-financial-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/07/corning-to-invest-in-manufacturing-facility-for-automotive-glass-solutions.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/07/leslie-brun-chairman-and-chief-executive-officer-of-sarr-group-named-to-corning-board-of-directors.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/08/corning-announces-first-global-smartphone-with-gorilla-glass-6.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/08/corning-gorilla-glass-dx-chosen-for-samsung-galaxy-watch.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/08/corning-optical-communications-receives-att-2017-supplier-diversity-crystal-award.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/08/corning-receives-frost-sullivans-2018-apac-data-center-enabling-technology-leadership-award.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/08/corning-showcases-corning-gorilla-glass-6-in-advanced-glass-portfolio-exhibit-at-touch-taiwan-2018.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/09/corning-and-fuzhou-university-announce-advanced-flow-reactor-qua.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/09/corning-showcases-expanded-precision-glass-solutions-for-microelectronics-at-semicon-taiwan-2018.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/10/corning-and-changan-automobile-partner-on-gasoline-particulate-filters-in-china.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/10/corning-cuts-energy-intensity-in-half-at-fiber-cable-manufacturing-facilities-around-the-world.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/10/corning-declares-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/10/corning-reports-third-quarter-2018-financial-results-and-continued-progress-on-strategy-and-capital-allocation-framework.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/12/corning-precision-glass-solutions-and-waveoptics-sign-long-term-supply-agreement-for-high-performance-augmented-reality-optics.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/01/corning-and-waveoptics-demonstrate-high-performance-optics-for-augmented-reality-wearables-at-ces.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/01/corning-introduces-the-industrys-first-autograde-glass-solutions-for-automotive-interiors.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/01/corning-iris-glass-featured-in-ces-award-winning-dell-monitor.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/01/corning-reports-excellent-fourth-quarter-and-full-year-2018-financial-results-and-continued-progress-on-strategy-and-capital-allocation-framework.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/01/ten-corning-sites-achieve-epa-challenge-for-industry-energy-goal.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/02/corning-announces-quarterly-dividend-increase-of-11-percent.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/03/corning-accelerates-flow-reactor-commercialization.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/03/corning-celebrates-opening-of-software-innovation-center-in-montreal.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/03/corning-recognized-as-a-top-global-supplier-by-daimler.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/03/corning-to-highlight-solutions-for-emerging-applications-at-2019-optical-networking-and-communication-conference.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/04/Orbital-sidekick-and-corning-release-high-fidelity-hyperspectral-images-from-space.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/04/corning-and-lightwave-open-nominations-for-16th-annual-fttxcellence-award.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/04/corning-and-otterbox-collaborate-to-launch-amplify-screen-porotectors.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/04/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/04/corning-building-first-solar-array-in-new-york-at-oneonta-plant.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/04/corning-named-2019-energy-star-partner-of-the-year.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/04/corning-reports-strong-first-quarter-2019-financial-results-and-continued-progress-on-strategy-and-capital-allocation-framework.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/04/corning-to-showcase-ceramic-and-glass-technologies-at-ceramics-expo-2019.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/05/corning-celebrates-opening-of-new-emissions-control-manufacturing-facility.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/05/corning-holds-annual-meeting-of-shareholders.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/05/corning-introduces-corning-astra-glass-at-sid-display-week-2019.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/05/corning-precision-glass-solutions-announces-high-glass-wafers-in-300-mm-diameter-size-for-augmented-reality-devices.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/05/corning-to-highlight-network-solutions-at-fiber-connect-2019.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/06/advances-in-corning-laser-technologies-nanoperforation-improves-3d-glass-processing.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/06/corning-celebrates-2-million-varioptic-lenses.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/06/corning-ceo-honors-the-companys-class-of-44-and-class-of-69.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/06/corning-sets-new-targets-for-growth-and-shareholder-distributions-at-its-2019-investor-day.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/06/two-corning-radiation-shielding-glass-products-now-registered-with-fda.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/07/centuylink-expands-fiber-network-across-us-and-europe.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/07/corning-announces-quarterly-dividend-and-new-5-billion-share-repurchase-authorization.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/07/corning-celebrates-new-renewable-energy-project-at-oneonta-facility.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/07/corning-celebrates-opening-of-new-manufacturing-facility-for-industrys-first-large-part-autograde-cover-glass-solutions.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/07/corning-reports-strong-second-quarter-results-with-year-over-year-growth-across-all-business.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/07/volkswagen-honors-corning-as-a-top-global-supplier.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/08/corning-astra-glass-chosen-for-ccpds-oxide-lcd-line.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/08/corning-astra-glass-wins-touch-taiwans-2019-gold-panel-award.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/08/john-tobin-to-succeed-richard-eglen-as-vice-president-and-general-manager-of-corning-life-sciences.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/09/corning-provides-early-update-on-third-quarter-performance.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/09/corning-to-feature-expanded-precision-glass-solutions-at-semicon-taiwan-2019.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/09/corning-to-showcase-a-wide-range-of-advanced-optics-at-cioe-2019.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/09/corning-provides-update-on-key-milestones-in-springboard-plan-to-add-more-than-3-billion-in-annualized-sales-and-shares-operating-margin-target-of-20-by-end-of-2026.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/04/telecom-leaders-unite-to-champion-next-generation-technologies-so-rural-communities-can-thrive.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/10/corning-incorporated-and-lecom-at-elmira-launch-future-foundations-health-scholarship-to-address-rural-healthcare-shortages.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/08/the-lpga-tour-returns-to-corning-in-2027-with-the-classic.html"
  ],
  "description": "News release from 2015 on: title band and breadcrumb, then long-form body copy, no hero image (section about-us/news-events/news-releases/2018..about-us/news-events/news-releases/2026)",
  "blocks": [],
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
      "blocks": [],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/03/corning-and-auo-launch-solar-panel-project-to-generate-green-power.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/03/corning-announces-high-fiber-count-rapid-installation-ribbon-cable.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/03/corning-txf-optical-fiber-advances-next-generation-long-haul-networks.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/04/corning-recognizes-outstanding-work-in-continuous-flow-reactors-.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/06/corning-ceo-honors-the-companys-class-of-43-and-class-of-68.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/06/corning-closes-acquisition-of-substantially-all-of-3Ms-communication-markets-division.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/07/corning-announces-corning-gorilla-glass-dx-and-corning-gorilla-glass-dx.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/07/corning-introduces-corning-gorilla-glass-6-delivering-improved-durability-for-next-generation-mobile-devices.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/07/leslie-brun-chairman-and-chief-executive-officer-of-sarr-group-named-to-corning-board-of-directors.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/08/corning-receives-frost-sullivans-2018-apac-data-center-enabling-technology-leadership-award.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/08/corning-showcases-corning-gorilla-glass-6-in-advanced-glass-portfolio-exhibit-at-touch-taiwan-2018.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/09/corning-and-fuzhou-university-announce-advanced-flow-reactor-qua.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/10/corning-cuts-energy-intensity-in-half-at-fiber-cable-manufacturing-facilities-around-the-world.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/10/corning-declares-quarterly-dividend.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/09/corning-provides-update-on-key-milestones-in-springboard-plan-to-add-more-than-3-billion-in-annualized-sales-and-shares-operating-margin-target-of-20-by-end-of-2026.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  }
};

const parsers = {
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
