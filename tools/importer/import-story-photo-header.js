/* eslint-disable */
/* global WebImporter */

import heroBannerParser from './parsers/hero-banner.js';
import cardsTileParser from './parsers/cards-tile.js';
import tabsContentParser from './parsers/tabs-content.js';
import columnsMediaParser from './parsers/columns-media.js';
import calloutParser from './parsers/callout.js';
import cardsHorizontalParser from './parsers/cards-horizontal.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import embedVideoParser from './parsers/embed-video.js';
import formParser from './parsers/form.js';
import columnsFormParser from './parsers/columns-form.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "story-photo-header",
  "urls": [
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/04/corning-expands-covid-19-relief-efforts-with-updates-to-unity-ca.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/04/corning-incorporated-foundation-partners-with-community-organiza.html",
    "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/native-american-erg.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/afr-recorded-presenter-bios.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-incorporated-and-chimie-paristech---psl-celebrate-openin.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/webinars.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/ribbon-ceramics.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/disrupting-paint-industry.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/gorilla-glass-victus.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/vaccine-timeline.html",
    "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/apple-coo-highlights-corning-role.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/resources/campaigns/lithography-.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/offers/scale-up-with-confidence-and-corning.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/offers/scale-up-with-confidence-and-corning/contact-bioproduction-specialists.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/corning-cell-culture-connection-newsletter.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-days-promotions-contact.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/the-ultimate-guide-to-corning-matrigel-matrix.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/the-ultimate-guide-to-corning-matrigel-matrix/matrigel-guide-confirmation-thank-you.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/news-events/corning-introduces-velocity--vial-technology-platform.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/seminar-series-velocity-coating-technology.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/viridian/future_of_sustainable_pharma_glass_packaging_Viridian_Vials.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/community/corning-asean-receives-corporate-social-responsibility-award.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/preservation/sustainable-product-spotlight/coldform-removes-heat-from-former-heat-intensive-process.html",
    "https://www.corning.com/worldwide/en/sustainability/climate-goals.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/progression-of-cancer-poster.html"
  ],
  "description": "Story page opening with a large photo above the headline and article body",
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
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/afr-recorded-presenter-bios.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/webinars.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ]
      }
    },
    {
      "name": "cards-tile",
      "instances": [
        "section.module-product-tiles-visual > div.story-wrapper",
        "section.module-secondary-story-visual > div.carousel",
        "div.container > div:has(> div.tilesVisual)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/webinars.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/apple-coo-highlights-corning-role.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ]
      }
    },
    {
      "name": "tabs-content",
      "instances": [
        "div.tabs.story > nav"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/ribbon-ceramics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ]
      }
    },
    {
      "name": "columns-media",
      "instances": [
        "div.tabs.story > div.carousel.tabs-carousel",
        "section.phw-widget:has(> div.phw-g-i-I6juFD)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/ribbon-ceramics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div.storySnippetMultiTile.baseComponent > div > section > div > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/vaccine-timeline.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/offers/scale-up-with-confidence-and-corning.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10) > section > div > div.tabs.story"
        ]
      }
    },
    {
      "name": "callout",
      "instances": [
        "div.item-wrapper > div.item",
        "div.cards__container--stacking > div.cq-cards-card",
        "div.wrapper > div.featured"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/ribbon-ceramics.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_72-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_72-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_72-3"
        ]
      }
    },
    {
      "name": "cards-horizontal",
      "instances": [
        "div.cards__container--horizontal > div.cq-cards-card",
        "div.cards-wrap:has(div.cards__container--horizontal)",
        "div:has(> div.phw-grid.phw-grid-2.phw-grid-lg-1)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/gorilla-glass-victus.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/community/corning-asean-receives-corporate-social-responsibility-award.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/preservation/sustainable-product-spotlight/coldform-removes-heat-from-former-heat-intensive-process.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/sustainability/climate-goals.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2)"
        ]
      }
    },
    {
      "name": "cards-teaser",
      "instances": [
        "section.story-snippets-multimedia-carousel > div.carousel",
        "div.cards-wrap",
        "div.phw-container > div.phw-content-block.phw-grid-3"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/vaccine-timeline.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/the-ultimate-guide-to-corning-matrigel-matrix/matrigel-guide-confirmation-thank-you.html": [
          "#rtp-story3a-par-story_196-text-1 > table > tbody > tr:nth-child(3)"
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
        "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/apple-coo-highlights-corning-role.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-days-promotions-contact.html": [
          "#post-submission > div.inline-headingdesc > div > div > div > div"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/seminar-series-velocity-coating-technology.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ]
      }
    },
    {
      "name": "columns-form",
      "instances": [
        "div.inline-headingdesc > div.marketo__content"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/the-ultimate-guide-to-corning-matrigel-matrix.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/progression-of-cancer-poster.html": [
          "#post-submission > div.inline-headingdesc > div"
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
        "cards-tile",
        "tabs-content",
        "columns-media",
        "callout",
        "cards-horizontal",
        "cards-teaser",
        "embed-video",
        "form",
        "columns-form"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/04/corning-expands-covid-19-relief-efforts-with-updates-to-unity-ca.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/04/corning-incorporated-foundation-partners-with-community-organiza.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/afr-recorded-presenter-bios.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/webinars.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/ribbon-ceramics.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_72-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_72-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/gorilla-glass-victus.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/vaccine-timeline.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(9) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/apple-coo-highlights-corning-role.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/resources/campaigns/lithography-.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/offers/scale-up-with-confidence-and-corning.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/offers/scale-up-with-confidence-and-corning/contact-bioproduction-specialists.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-days-promotions-contact.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/the-ultimate-guide-to-corning-matrigel-matrix.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/the-ultimate-guide-to-corning-matrigel-matrix/matrigel-guide-confirmation-thank-you.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/seminar-series-velocity-coating-technology.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/viridian/future_of_sustainable_pharma_glass_packaging_Viridian_Vials.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/progression-of-cancer-poster.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  }
};

const parsers = {
  'hero-banner': heroBannerParser,
  'cards-tile': cardsTileParser,
  'tabs-content': tabsContentParser,
  'columns-media': columnsMediaParser,
  'callout': calloutParser,
  'cards-horizontal': cardsHorizontalParser,
  'cards-teaser': cardsTeaserParser,
  'embed-video': embedVideoParser,
  'form': formParser,
  'columns-form': columnsFormParser,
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
