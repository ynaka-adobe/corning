/* eslint-disable */
/* global WebImporter */

import columnsTextParser from './parsers/columns-text.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "keymatch",
  "urls": [
    "https://www.corning.com/worldwide/en/keymatch/Clean-air-solutions.html",
    "https://www.corning.com/worldwide/en/keymatch/Clean-air-technologies.html",
    "https://www.corning.com/worldwide/en/keymatch/Coning.html",
    "https://www.corning.com/worldwide/en/keymatch/a-day-made-of-glass.html",
    "https://www.corning.com/worldwide/en/keymatch/annual-report.html",
    "https://www.corning.com/worldwide/en/keymatch/binding-corporate-rules.html",
    "https://www.corning.com/worldwide/en/keymatch/careers.html",
    "https://www.corning.com/worldwide/en/keymatch/conflict_minerals_policy.html",
    "https://www.corning.com/worldwide/en/keymatch/corning.html",
    "https://www.corning.com/worldwide/en/keymatch/covid-19.html",
    "https://www.corning.com/worldwide/en/keymatch/display-glass.html",
    "https://www.corning.com/worldwide/en/keymatch/eagle.html",
    "https://www.corning.com/worldwide/en/keymatch/fibrance.html",
    "https://www.corning.com/worldwide/en/keymatch/financials-dividends.html",
    "https://www.corning.com/worldwide/en/keymatch/financials-results.html",
    "https://www.corning.com/worldwide/en/keymatch/g1-photo-reactor.html",
    "https://www.corning.com/worldwide/en/keymatch/g1.html",
    "https://www.corning.com/worldwide/en/keymatch/g3.html",
    "https://www.corning.com/worldwide/en/keymatch/g4-reactor.html",
    "https://www.corning.com/worldwide/en/keymatch/gorilla-glass.html",
    "https://www.corning.com/worldwide/en/keymatch/hpfs.html",
    "https://www.corning.com/worldwide/en/keymatch/hyperspectral.html",
    "https://www.corning.com/worldwide/en/keymatch/investor-relations-governance.html",
    "https://www.corning.com/worldwide/en/keymatch/iris.html",
    "https://www.corning.com/worldwide/en/keymatch/laser-technologies.html",
    "https://www.corning.com/worldwide/en/keymatch/lotus-nxt.html",
    "https://www.corning.com/worldwide/en/keymatch/ophthalmic.html",
    "https://www.corning.com/worldwide/en/keymatch/pharmaceutical-technologies.html",
    "https://www.corning.com/worldwide/en/keymatch/polarcor.html",
    "https://www.corning.com/worldwide/en/keymatch/political-contributions.html",
    "https://www.corning.com/worldwide/en/keymatch/proxy-statement.html",
    "https://www.corning.com/worldwide/en/keymatch/specialty-fiber.html",
    "https://www.corning.com/worldwide/en/keymatch/supplier-responsibility.html",
    "https://www.corning.com/worldwide/en/keymatch/supply-chain-social-responsibility.html",
    "https://www.corning.com/worldwide/en/keymatch/sustainability.html",
    "https://www.corning.com/worldwide/en/keymatch/the-glass-age-featuring-adam-savage-and-jamie-hyneman.html",
    "https://www.corning.com/worldwide/en/keymatch/the-glass-age-presented-by-corning.html",
    "https://www.corning.com/worldwide/en/keymatch/willow.html",
    "https://www.corning.com/worldwide/en/products/communication-networks/keymatch/EDGE8.html",
    "https://www.corning.com/worldwide/en/products/communication-networks/keymatch/elite-advantage.html",
    "https://www.corning.com/worldwide/en/products/communication-networks/keymatch/fiber-to-the-curb--fttc-.html",
    "https://www.corning.com/worldwide/en/products/communication-networks/keymatch/flexnap.html",
    "https://www.corning.com/worldwide/en/products/communication-networks/keymatch/long-haul-fiber-networks.html",
    "https://www.corning.com/worldwide/en/products/communication-networks/keymatch/minixtend.html",
    "https://www.corning.com/worldwide/en/products/communication-networks/keymatch/see-the-light-training-programs.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/3535.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/384-well-microplates.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/430167.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/Cool-Cell.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/Cryovials.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/automated-manipulator-platform.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/axygen-axyprep-plasmid-miniprep-kit.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/biocoat-surfaces.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/centrifuges.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/corning-cell-culture-flasks.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/corning-hyperflask.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/dna-bind.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/falcon-cell-culture-liquid-handling.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/falcon-conical-tubes.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/falcon-dishes.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/falcon-round-bottom-tubes.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/fibronectin.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/general-labware.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/genomics.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/gosselin.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/laminin.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/order-status.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/organoids.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/pyrex-brand-products.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/sds.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/tips.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/transwell.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/valor.html",
    "https://www.corning.com/worldwide/en/keymatch/axygen.html",
    "https://www.corning.com/worldwide/en/keymatch/corning-foundation.html",
    "https://www.corning.com/worldwide/en/keymatch/dulbecco.html",
    "https://www.corning.com/worldwide/en/keymatch/emissions.html",
    "https://www.corning.com/worldwide/en/keymatch/epic.html",
    "https://www.corning.com/worldwide/en/keymatch/glutagro.html",
    "https://www.corning.com/worldwide/en/keymatch/glutamine-supplement.html",
    "https://www.corning.com/worldwide/en/keymatch/glutamine.html",
    "https://www.corning.com/worldwide/en/keymatch/gosselin.html",
    "https://www.corning.com/worldwide/en/keymatch/hanks-salt.html",
    "https://www.corning.com/worldwide/en/keymatch/hanks.html",
    "https://www.corning.com/worldwide/en/keymatch/hat.html",
    "https://www.corning.com/worldwide/en/keymatch/hbss.html",
    "https://www.corning.com/worldwide/en/keymatch/hepes-buffer.html",
    "https://www.corning.com/worldwide/en/keymatch/hepes.html",
    "https://www.corning.com/worldwide/en/keymatch/hygromycin.html",
    "https://www.corning.com/worldwide/en/keymatch/imdm.html",
    "https://www.corning.com/worldwide/en/keymatch/improved-mem.html",
    "https://www.corning.com/worldwide/en/keymatch/insulin.html",
    "https://www.corning.com/worldwide/en/keymatch/iptg.html",
    "https://www.corning.com/worldwide/en/keymatch/its.html",
    "https://www.corning.com/worldwide/en/keymatch/l-glutamine-supplement.html",
    "https://www.corning.com/worldwide/en/keymatch/l-glutamine.html",
    "https://www.corning.com/worldwide/en/keymatch/labnet-international.html",
    "https://www.corning.com/worldwide/en/keymatch/labnet.html",
    "https://www.corning.com/worldwide/en/keymatch/lb-medium.html",
    "https://www.corning.com/worldwide/en/keymatch/lb.html",
    "https://www.corning.com/worldwide/en/keymatch/ld.html",
    "https://www.corning.com/worldwide/en/keymatch/lymphocyte-separation-medium.html",
    "https://www.corning.com/worldwide/en/keymatch/lysis.html",
    "https://www.corning.com/worldwide/en/keymatch/mcdb.html",
    "https://www.corning.com/worldwide/en/keymatch/me.html",
    "https://www.corning.com/worldwide/en/keymatch/media.html",
    "https://www.corning.com/worldwide/en/keymatch/mediatech.html",
    "https://www.corning.com/worldwide/en/keymatch/medium-199.html",
    "https://www.corning.com/worldwide/en/keymatch/medium.html",
    "https://www.corning.com/worldwide/en/keymatch/mem-1x.html",
    "https://www.corning.com/worldwide/en/keymatch/mem.html",
    "https://www.corning.com/worldwide/en/keymatch/minimum-essential-media.html",
    "https://www.corning.com/worldwide/en/keymatch/mpc.html",
    "https://www.corning.com/worldwide/en/keymatch/normal.html",
    "https://www.corning.com/worldwide/en/keymatch/pbs-1x.html",
    "https://www.corning.com/worldwide/en/keymatch/pbs.html",
    "https://www.corning.com/worldwide/en/keymatch/pen-strep.html",
    "https://www.corning.com/worldwide/en/keymatch/penicillin-streptomycin.html",
    "https://www.corning.com/worldwide/en/keymatch/penicillin.html",
    "https://www.corning.com/worldwide/en/keymatch/phenol-red-free.html",
    "https://www.corning.com/worldwide/en/keymatch/phosphate-buffered-saline.html",
    "https://www.corning.com/worldwide/en/keymatch/plastiques-gosselin.html",
    "https://www.corning.com/worldwide/en/keymatch/pluronic.html",
    "https://www.corning.com/worldwide/en/keymatch/puromycin.html",
    "https://www.corning.com/worldwide/en/keymatch/pyruvate.html",
    "https://www.corning.com/worldwide/en/keymatch/quick-feasibility-testing.html",
    "https://www.corning.com/worldwide/en/keymatch/rpmi-1640.html",
    "https://www.corning.com/worldwide/en/keymatch/rpmi.html",
    "https://www.corning.com/worldwide/en/keymatch/serum.html",
    "https://www.corning.com/worldwide/en/keymatch/sodium-bicarbonate.html",
    "https://www.corning.com/worldwide/en/keymatch/sodium-pyruvate.html",
    "https://www.corning.com/worldwide/en/keymatch/sorenson-bioscience.html",
    "https://www.corning.com/worldwide/en/keymatch/sorenson.html",
    "https://www.corning.com/worldwide/en/keymatch/trace-elements-b.html",
    "https://www.corning.com/worldwide/en/keymatch/trace-elements-i.html",
    "https://www.corning.com/worldwide/en/keymatch/trace-elements.html",
    "https://www.corning.com/worldwide/en/keymatch/trans.html",
    "https://www.corning.com/worldwide/en/keymatch/trypan-blue.html",
    "https://www.corning.com/worldwide/en/keymatch/trypsin-edta.html",
    "https://www.corning.com/worldwide/en/keymatch/trypsin.html",
    "https://www.corning.com/worldwide/en/keymatch/usp.html",
    "https://www.corning.com/worldwide/en/keymatch/water.html",
    "https://www.corning.com/worldwide/en/keymatch/without-amino-acids.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/mediatech.html",
    "https://www.corning.com/worldwide/en/keymatch/corning-reactors.html",
    "https://www.corning.com/worldwide/en/keymatch/newsroom.html",
    "https://www.corning.com/worldwide/en/keymatch/investor-relations.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/hyper-technology.html",
    "https://www.corning.com/worldwide/en/keymatch/low-flow-reactor.html",
    "https://www.corning.com/worldwide/en/keymatch/macor.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/axygen.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/ecms.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/pipettes.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/mixing-and-agitation-equipment.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/pipet-controllers.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/pipettor.html",
    "https://www.corning.com/worldwide/en/keymatch/internships.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/elplasia.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/spheroid-plates.html"
  ],
  "description": "Keymatch search-result snippet: a short promo with result links, shown inside site search, with no header or footer",
  "blocks": [
    {
      "name": "columns-text",
      "instances": [
        "div.container > div.document-row",
        "div.text-and-icon-component__tabs > div.text-and-icon-component__tab",
        "section.phw-widget:has(> div.phw-g-i-YaRIAJ)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/keymatch/Coning.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/keymatch/careers.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/keymatch/corning.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/keymatch/display-glass.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/keymatch/eagle.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/keymatch/financials-dividends.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/keymatch/financials-results.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/keymatch/g4-reactor.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/keymatch/lotus-nxt.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/keymatch/polarcor.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/products/communication-networks/keymatch/EDGE8.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/3535.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/384-well-microplates.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/Cool-Cell.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/biocoat-surfaces.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/corning-cell-culture-flasks.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/corning-hyperflask.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/falcon-conical-tubes.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/falcon-round-bottom-tubes.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/fibronectin.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/general-labware.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/genomics.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/pyrex-brand-products.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/transwell.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/keymatch/emissions.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/keymatch/corning-reactors.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/keymatch/newsroom.html": [
          "#featured-key-matchdata > div > div.search-result--keymatch__topWrap",
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/keymatch/investor-relations.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/hyper-technology.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/axygen.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/ecms.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/pipettes.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/elplasia.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/keymatch/spheroid-plates.html": [
          "#featured-key-matchdata > div > div.search-result__extraLinks"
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
        "columns-text"
      ],
      "defaultContent": []
    }
  ]
};

const parsers = {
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
