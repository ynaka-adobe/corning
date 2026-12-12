/* eslint-disable */
/* global WebImporter */

import heroBannerParser from './parsers/hero-banner.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import carouselHeroParser from './parsers/carousel-hero.js';
import columnsTextParser from './parsers/columns-text.js';
import embedVideoParser from './parsers/embed-video.js';
import tabsContentParser from './parsers/tabs-content.js';
import columnsMediaParser from './parsers/columns-media.js';
import cardsHorizontalParser from './parsers/cards-horizontal.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "content-page-hero-company-news",
  "urls": [
    "https://www.corning.com/worldwide/en/about-us/news-events/company-update-regarding-covid-19.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-2020-third-quarter-highlights.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-2021-first-quarter-highlights.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-2021-fourth-quarter-highlights.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-2021-second-quarter-highlights.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-2021-third-quarter-highlights.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-and-infratel-italia-join-together-to-support-italy-s-bat.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-celebrates-50-years-of-vital-innovation-investment-and-partnership-in-korea.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-celebrates-the-impact-and-continued-promise-of-its-environmental-technologies.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-glass-enables-fusion-energy-breakthrough.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-mourns-loss-of-former-ceo-james-r-houghton.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-partners-with-food-bank-of-the-southern-tier--corning-pa.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-scientists-co-innovate-with-community-members-to-produce.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/covid-19.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/covid-19-employee-protection.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/global-supply-chain-preparedness-covid-19-response.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/gorilla-glass-top-trend-MWC2017.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/highlights-from-cornings-Q3-2023-earnings.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/in-the-news.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/jeep-introduces-corning-gorilla-glass-options-for-wrangler-and-gladiator-windshields.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/key-takeaways-from-cornings-2022-first-quarter.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/key-takeaways-from-cornings-2022-second-quarter.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/key-takeaways-from-cornings-2022-third-quarter.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/key-takeaways-from-cornings-fourth-quarter-and-full-year-2022-results.html"
  ],
  "description": "Company newsroom page that opens with a title banner over a photo, then mixed block sections",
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
        "https://www.corning.com/worldwide/en/about-us/news-events/company-update-regarding-covid-19.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-2020-third-quarter-highlights.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-2021-first-quarter-highlights.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-2021-fourth-quarter-highlights.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-2021-second-quarter-highlights.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-2021-third-quarter-highlights.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-and-infratel-italia-join-together-to-support-italy-s-bat.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-celebrates-50-years-of-vital-innovation-investment-and-partnership-in-korea.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-celebrates-the-impact-and-continued-promise-of-its-environmental-technologies.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-glass-enables-fusion-energy-breakthrough.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-mourns-loss-of-former-ceo-james-r-houghton.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-partners-with-food-bank-of-the-southern-tier--corning-pa.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-scientists-co-innovate-with-community-members-to-produce.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/covid-19.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/covid-19-employee-protection.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/global-supply-chain-preparedness-covid-19-response.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/gorilla-glass-top-trend-MWC2017.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/highlights-from-cornings-Q3-2023-earnings.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/in-the-news.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/jeep-introduces-corning-gorilla-glass-options-for-wrangler-and-gladiator-windshields.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/key-takeaways-from-cornings-2022-first-quarter.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/key-takeaways-from-cornings-2022-second-quarter.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/key-takeaways-from-cornings-2022-third-quarter.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/key-takeaways-from-cornings-fourth-quarter-and-full-year-2022-results.html": [
          "body > main > div.page > div > div:nth-child(2)"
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
        "https://www.corning.com/worldwide/en/about-us/news-events/company-update-regarding-covid-19.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-2020-third-quarter-highlights.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-2021-first-quarter-highlights.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-2021-fourth-quarter-highlights.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-2021-second-quarter-highlights.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-2021-third-quarter-highlights.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/covid-19.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div:nth-child(2) > div > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/covid-19-employee-protection.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/key-takeaways-from-cornings-2022-first-quarter.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/key-takeaways-from-cornings-2022-second-quarter.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/key-takeaways-from-cornings-2022-third-quarter.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/key-takeaways-from-cornings-fourth-quarter-and-full-year-2022-results.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ]
      }
    },
    {
      "name": "carousel-hero",
      "instances": [
        "div.container > div.gallery-container",
        "div.gallery-container",
        "div.phw-content-block:has(> div.splide.phw-slider-a)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-celebrates-50-years-of-vital-innovation-investment-and-partnership-in-korea.html": [
          "body > main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-celebrates-the-impact-and-continued-promise-of-its-environmental-technologies.html": [
          "body > main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-partners-with-food-bank-of-the-southern-tier--corning-pa.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div:nth-child(1) > div.imageGallery.baseComponent > section > div > div"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-scientists-co-innovate-with-community-members-to-produce.html": [
          "body > main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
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
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-glass-enables-fusion-energy-breakthrough.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2)"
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
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-mourns-loss-of-former-ceo-james-r-houghton.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-scientists-co-innovate-with-community-members-to-produce.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ]
      }
    },
    {
      "name": "tabs-content",
      "instances": [
        "div.tabs.story > nav"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/about-us/news-events/covid-19.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/jeep-introduces-corning-gorilla-glass-options-for-wrangler-and-gladiator-windshields.html": [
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
        "https://www.corning.com/worldwide/en/about-us/news-events/covid-19.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/jeep-introduces-corning-gorilla-glass-options-for-wrangler-and-gladiator-windshields.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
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
        "https://www.corning.com/worldwide/en/about-us/news-events/covid-19.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div:nth-child(1) > div.cards > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div:nth-child(1) > div.cards > div > div.cards-wrap > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div:nth-child(1) > div.cards > div > div.cards-wrap > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div:nth-child(1) > div.cards > div > div.cards-wrap > div > div > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div:nth-child(1) > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div:nth-child(1) > div:nth-child(6)"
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
        "cards-teaser",
        "carousel-hero",
        "columns-text",
        "embed-video",
        "tabs-content",
        "columns-media",
        "cards-horizontal"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/about-us/news-events/company-update-regarding-covid-19.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-2020-third-quarter-highlights.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-2021-fourth-quarter-highlights.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-and-infratel-italia-join-together-to-support-italy-s-bat.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-celebrates-50-years-of-vital-innovation-investment-and-partnership-in-korea.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-celebrates-the-impact-and-continued-promise-of-its-environmental-technologies.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-partners-with-food-bank-of-the-southern-tier--corning-pa.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-scientists-co-innovate-with-community-members-to-produce.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/covid-19.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/covid-19-employee-protection.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/global-supply-chain-preparedness-covid-19-response.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/jeep-introduces-corning-gorilla-glass-options-for-wrangler-and-gladiator-windshields.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/key-takeaways-from-cornings-2022-second-quarter.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/key-takeaways-from-cornings-2022-third-quarter.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/key-takeaways-from-cornings-fourth-quarter-and-full-year-2022-results.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  }
};

const parsers = {
  'hero-banner': heroBannerParser,
  'cards-teaser': cardsTeaserParser,
  'carousel-hero': carouselHeroParser,
  'columns-text': columnsTextParser,
  'embed-video': embedVideoParser,
  'tabs-content': tabsContentParser,
  'columns-media': columnsMediaParser,
  'cards-horizontal': cardsHorizontalParser,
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
