/* eslint-disable */
/* global WebImporter */

import embedVideoParser from './parsers/embed-video.js';
import cardsArticleParser from './parsers/cards-article.js';
import columnsTextParser from './parsers/columns-text.js';
import calloutParser from './parsers/callout.js';
import tabsContentParser from './parsers/tabs-content.js';
import columnsMediaParser from './parsers/columns-media.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "progress-report-article",
  "urls": [
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/ai-is-here-and-it-needs-glass",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/an-investment-in-education-for-a-thriving-community",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/bending-toward-a-foldable-future",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/co-packaged-optics-the-future-of-data-centers",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/corning-energy-star-partner-of-the-year-for-10th-consecutive-year",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/corning-gorilla-glass-puts-glass-through-the-ringer",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/cornings-hyperspectral-imaging-technology-helps-fight-climate-change",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/cornings-roots-in-hickory-grow-the-community",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/cornings-vital-role-in-driving-the-future-of-semiconductor-chip-production",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/curved-automotive-displays-coldform-technology",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/data-driven-how-award-winning-corning-teams-power-smart-manufacturing",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/design-for-sustainability",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/energy-efficient-windows-to-enhance-our-spaces",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/for-this-four-generation-family-corning-runs-deep",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/giving-data-centers-an-edge",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/glass-the-journey-from-magic-to-science-and-back",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/global-warming-stands-face-to-face-with-honeycomb-technology",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/how-corning-helps-put-professional-grade-photography-in-the-palm-of-your-hand",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/how-corning-innovations-have-shaped-space-exploration",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/investing-in-progress",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/making-iphone-glass-in-kentucky",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/more-corning-in-cars",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/motorola-and-corning-embark-on-an-epic-adventure",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/optical-fiber-makes-artificial-intelligence-possible",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/reality-revealed-augmented-reality-by-cornings-advanced-optics",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/saving-tomorrow-the-smart-work-behind-sustainability",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/the-bealls-are-a-legacy-of-innovation",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/the-energy-efficient-window-youve-been-waiting-for-is-here",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/the-journey-of-glass",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/these-crystals-are-advancing-the-semiconductor-world",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/this-glass-blocks-nuclear-radiation",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/want-a-better-battery-corning-leads-the-charge",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/what-does-a-sustainable-life-sciences-industry-look-like",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/whats-a-surface-treatment",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/woven-through-generations-the-overstrom-family-and-cornings-175-year-legacy",
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/chris-payne-capturing-the-beauty-of-glass-manufacturing",
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/corning-sustainability-network-driving-global-change-through-innovation",
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-dave-velasquez",
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-ljerka-ukrainczyk",
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-mike-bell",
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-shawn-markham",
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-tony-salvadore",
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-yi-jiang"
  ],
  "description": "Progress Report article: eyebrow and centred headline, then a narrow single column of text and images",
  "blocks": [
    {
      "name": "embed-video",
      "instances": [
        "div.video.baseComponent",
        "div.openmodule.baseComponent",
        "div.htmlcontainer:has(iframe)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/ai-is-here-and-it-needs-glass": [
          "#grid-container-1e686e6fc0 > div > div > div.embedhtml.contentfragment.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/corning-gorilla-glass-puts-glass-through-the-ringer": [
          "#grid-container-a88fc26f77 > div > div > div.video-external.parbase.aem-GridColumn.aem-GridColumn--default--12",
          "#grid-container-37695018fd > div > div > div.video-external.parbase.aem-GridColumn.aem-GridColumn--default--12",
          "#grid-container-5560091320 > div > div > div.video-external.parbase.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/cornings-hyperspectral-imaging-technology-helps-fight-climate-change": [
          "#grid-container-96a98a85c9 > div > div > div.video-external.parbase.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/cornings-vital-role-in-driving-the-future-of-semiconductor-chip-production": [
          "#grid-container-ba58220522 > div > div > div.video-external.parbase.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/curved-automotive-displays-coldform-technology": [
          "#grid-container-af5104d133 > div > div > div.video-external.parbase.aem-GridColumn.aem-GridColumn--default--12",
          "#grid-container-85ed4c7049 > div > div > div.video-external.parbase.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/data-driven-how-award-winning-corning-teams-power-smart-manufacturing": [
          "#grid-container-2e658a3bc5 > div > div > div.video-external.parbase.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/giving-data-centers-an-edge": [
          "#grid-container-ee48dc2dec > div > div > div.video-external.parbase.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/glass-the-journey-from-magic-to-science-and-back": [
          "#section-1663b5a337 > div > div > div.grid-container.cmp-grid-container--width-nine-eighty-px.cmp-grid-container--padding.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/how-corning-helps-put-professional-grade-photography-in-the-palm-of-your-hand": [
          "#grid-container-7280f8bc9d > div > div > div.video-external.parbase.aem-GridColumn.aem-GridColumn--default--12",
          "#grid-container-4d495b54e0 > div > div > div.video-external.parbase.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/investing-in-progress": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.grid-container.cmp-grid-container--padding.cmp-grid-container--padded-bottom.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/making-iphone-glass-in-kentucky": [
          "#grid-container-53eecc7c4e > div > div > div.embedhtml.contentfragment.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/reality-revealed-augmented-reality-by-cornings-advanced-optics": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/saving-tomorrow-the-smart-work-behind-sustainability": [
          "#section-87cf2da1c2 > div > div > div:nth-child(9)"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/the-journey-of-glass": [
          "#section-11191d75b6 > div > div > div.video-external.parbase.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/whats-a-surface-treatment": [
          "#grid-container-ad069b6932 > div > div > div.video-external.parbase.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-dave-velasquez": [
          "#section-61b6f193a1 > div > div > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-shawn-markham": [
          "#section-19704c1cd4 > div > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-yi-jiang": [
          "#section-199ce4c06d > div > div > div:nth-child(4)"
        ]
      }
    },
    {
      "name": "cards-article",
      "instances": [
        "div.aem-Grid > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding-medium"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/ai-is-here-and-it-needs-glass": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.section.cmp-section--background-color-black.aem-GridColumn.aem-GridColumn--default--12"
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
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/co-packaged-optics-the-future-of-data-centers": [
          "#section-59f0c660ad > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/corning-energy-star-partner-of-the-year-for-10th-consecutive-year": [
          "#section-6b39249ca3 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/corning-gorilla-glass-puts-glass-through-the-ringer": [
          "#section-ff224ca336 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/cornings-roots-in-hickory-grow-the-community": [
          "#section-4bad256841 > div > div > div:nth-child(7)",
          "#section-4bad256841 > div > div > div:nth-child(10)",
          "#section-4bad256841 > div > div > div:nth-child(15)",
          "#section-4bad256841 > div > div > div:nth-child(18)"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/curved-automotive-displays-coldform-technology": [
          "#section-8a92f6c2b7 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--width-nine-eighty-px.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/glass-the-journey-from-magic-to-science-and-back": [
          "#grid-container-4c8bcfe954 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/global-warming-stands-face-to-face-with-honeycomb-technology": [
          "#section-688416c6b4 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/investing-in-progress": [
          "#grid-container-af8fdbe42d > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/making-iphone-glass-in-kentucky": [
          "#section-645d534bce > div > div > div:nth-child(12)",
          "#section-645d534bce > div > div > div:nth-child(15)",
          "#section-645d534bce > div > div > div:nth-child(19)",
          "#section-645d534bce > div > div > div:nth-child(20)",
          "#section-645d534bce > div > div > div:nth-child(21)",
          "#section-645d534bce > div > div > div:nth-child(22)"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/more-corning-in-cars": [
          "#section-cff39ed0a6 > div > div > div:nth-child(3)",
          "#section-cff39ed0a6 > div > div > div:nth-child(5)",
          "#section-cff39ed0a6 > div > div > div:nth-child(6)",
          "#section-cff39ed0a6 > div > div > div:nth-child(7)",
          "#section-cff39ed0a6 > div > div > div:nth-child(13)",
          "#section-cff39ed0a6 > div > div > div:nth-child(17)"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/motorola-and-corning-embark-on-an-epic-adventure": [
          "#section-ff8780d676 > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--width-nine-eighty-px.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12",
          "#section-ff8780d676 > div > div > div:nth-child(8)",
          "#section-ff8780d676 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12",
          "#section-0e2edd8fe8 > div > div > div:nth-child(4)",
          "#section-0e2edd8fe8 > div > div > div:nth-child(6)"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/reality-revealed-augmented-reality-by-cornings-advanced-optics": [
          "#grid-container-5619169662 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/saving-tomorrow-the-smart-work-behind-sustainability": [
          "#section-87cf2da1c2 > div > div > div:nth-child(2)",
          "#section-87cf2da1c2 > div > div > div:nth-child(4)",
          "#section-87cf2da1c2 > div > div > div:nth-child(6)",
          "#section-87cf2da1c2 > div > div > div:nth-child(16)",
          "#section-96becc9039 > div > div > div:nth-child(4)",
          "#section-96becc9039 > div > div > div:nth-child(7)",
          "#section-96becc9039 > div > div > div:nth-child(10)"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/the-journey-of-glass": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-large.cmp-grid-container--padded-bottom.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12",
          "#grid-container-43f127cecd > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/this-glass-blocks-nuclear-radiation": [
          "#section-df4d115e19 > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/what-does-a-sustainable-life-sciences-industry-look-like": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-large.cmp-grid-container--left-sticky.aem-GridColumn.aem-GridColumn--default--12",
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(4)",
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-medium.aem-GridColumn.aem-GridColumn--default--12",
          "#grid-container-4da31c0b6a > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/whats-a-surface-treatment": [
          "#section-3124f72073 > div > div > div:nth-child(6)",
          "#section-3124f72073 > div > div > div:nth-child(7)",
          "#section-3124f72073 > div > div > div:nth-child(12)"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/chris-payne-capturing-the-beauty-of-glass-manufacturing": [
          "#section-d998e02b98 > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--background-transparent.cmp-grid-container--left-sticky.aem-GridColumn.aem-GridColumn--default--12",
          "#section-0864eaa80d > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--background-transparent.cmp-grid-container--right-sticky.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/corning-sustainability-network-driving-global-change-through-innovation": [
          "#grid-container-21fd0b871a > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12",
          "#grid-container-21fd0b871a > div > div > div:nth-child(3)",
          "#grid-container-21fd0b871a > div > div > div:nth-child(5)",
          "#section-799bf8075b > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-dave-velasquez": [
          "#section-0614ef3678 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-ljerka-ukrainczyk": [
          "#section-79d7bc2ccf > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-mike-bell": [
          "#section-8ac7fffcf6 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-shawn-markham": [
          "#grid-container-c3a9a3284c > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-tony-salvadore": [
          "#section-448cb0d750 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-yi-jiang": [
          "#grid-container-7c96b086c2 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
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
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/corning-energy-star-partner-of-the-year-for-10th-consecutive-year": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.section.cmp-section--background-color-black.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/cornings-vital-role-in-driving-the-future-of-semiconductor-chip-production": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.section.cmp-section--background-color-secondary.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/chris-payne-capturing-the-beauty-of-glass-manufacturing": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-mike-bell": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.section.cmp-section--background-color-black.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-tony-salvadore": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.section.cmp-section--background-color-black.aem-GridColumn.aem-GridColumn--default--12"
        ]
      }
    },
    {
      "name": "tabs-content",
      "instances": [
        "div.tabs.story > nav"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/investing-in-progress": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.breadcrumb.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/reality-revealed-augmented-reality-by-cornings-advanced-optics": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.breadcrumb.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/the-journey-of-glass": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.breadcrumb.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/what-does-a-sustainable-life-sciences-industry-look-like": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.breadcrumb.aem-GridColumn.aem-GridColumn--default--12"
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
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/motorola-and-corning-embark-on-an-epic-adventure": [
          "#section-9359bc5959 > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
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
        "embed-video",
        "cards-article",
        "columns-text",
        "callout",
        "tabs-content",
        "columns-media"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/ai-is-here-and-it-needs-glass": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/an-investment-in-education-for-a-thriving-community": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/bending-toward-a-foldable-future": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/co-packaged-optics-the-future-of-data-centers": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/corning-energy-star-partner-of-the-year-for-10th-consecutive-year": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/corning-gorilla-glass-puts-glass-through-the-ringer": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/cornings-hyperspectral-imaging-technology-helps-fight-climate-change": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/cornings-roots-in-hickory-grow-the-community": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/cornings-vital-role-in-driving-the-future-of-semiconductor-chip-production": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/curved-automotive-displays-coldform-technology": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/data-driven-how-award-winning-corning-teams-power-smart-manufacturing": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/design-for-sustainability": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/energy-efficient-windows-to-enhance-our-spaces": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/for-this-four-generation-family-corning-runs-deep": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/giving-data-centers-an-edge": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/glass-the-journey-from-magic-to-science-and-back": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/global-warming-stands-face-to-face-with-honeycomb-technology": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/how-corning-helps-put-professional-grade-photography-in-the-palm-of-your-hand": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/how-corning-innovations-have-shaped-space-exploration": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/investing-in-progress": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/making-iphone-glass-in-kentucky": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/more-corning-in-cars": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/motorola-and-corning-embark-on-an-epic-adventure": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/optical-fiber-makes-artificial-intelligence-possible": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/reality-revealed-augmented-reality-by-cornings-advanced-optics": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/saving-tomorrow-the-smart-work-behind-sustainability": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/the-bealls-are-a-legacy-of-innovation": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/the-energy-efficient-window-youve-been-waiting-for-is-here": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/the-journey-of-glass": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/these-crystals-are-advancing-the-semiconductor-world": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/this-glass-blocks-nuclear-radiation": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/want-a-better-battery-corning-leads-the-charge": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/what-does-a-sustainable-life-sciences-industry-look-like": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/whats-a-surface-treatment": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/woven-through-generations-the-overstrom-family-and-cornings-175-year-legacy": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/chris-payne-capturing-the-beauty-of-glass-manufacturing": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/corning-sustainability-network-driving-global-change-through-innovation": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-dave-velasquez": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-ljerka-ukrainczyk": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-mike-bell": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-shawn-markham": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-tony-salvadore": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-yi-jiang": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ]
  }
};

const parsers = {
  'embed-video': embedVideoParser,
  'cards-article': cardsArticleParser,
  'columns-text': columnsTextParser,
  'callout': calloutParser,
  'tabs-content': tabsContentParser,
  'columns-media': columnsMediaParser,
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
