/* eslint-disable */
/* global WebImporter */

import heroBannerParser from './parsers/hero-banner.js';
import embedVideoParser from './parsers/embed-video.js';
import formParser from './parsers/form.js';
import calloutParser from './parsers/callout.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import cardsHorizontalParser from './parsers/cards-horizontal.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "content-page-sidebar",
  "urls": [
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-advances-flow-reactor-technology-for-industrial-chemical-production.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-announces-pharmaceutical-glass-packaging-joint-venture-in-bengbu-china.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-opens-optical-cable-manufacturing-campus-in-north-carolina-to-accelerate-broadband-buildouts-and-connect-the-unconnected.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/innolux-adopts-corning-laser-technologies--latest-innovation--br.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/08/cornings-office-of-racial-equality-and-social-unity-announces-2022-edge-for-tomorrow-future-grant-recipient.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/for-sleek-interiors-glass-laminates-are-a-cut-above.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/one-wireless-at-kyle-field.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/stepping-into-the-glass-age.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-glass-scientists-took-on-the-challenge-of-harnessing-light.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2016/ces-2016-in-review.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-contact-us.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/glass-ceramics/how-to-buy.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/how-to-buy.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/corning-is-committed-to-cleaner-air/our-history.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/liquid-handling-ebook-guide-pipetting-success.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/3d-model-systems-spheroids-organoids-tissue-models-ebook.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/how-to-reduce-pipetting-errors.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/the-ultimate-guide-to-corning-matrigel-matrix.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/lets-stick-together.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/ne-single-use-plastics-circular-sustainability-summit-on-demand-form.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-culture-plate-surfaces-how-to-choose-a-surface-to-help-cells-and-experiments-thrive.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-culture-protocol-best-practices-in-spheroid-and-organoid-cultures.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-storage-protocols-best-practices-for-cell-survival.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cracking-the-reproducibility-code-sera-is-a-key-component.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-3D-aggregate-cultures-are-redefining-scientific-discovery.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-determine-microplate-format-for-high-throughput-screening.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/top-tips-for-in-house-media-preparation.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/what-are-corning-transwell-inserts-the-lab-multi-tool.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/why-arent-my-cells-surviving-cell-thawing.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/cell-counting-methods-for-the-lab.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/comparing-MSC-isolation-techniques.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/corning-3d-cell-culture-summit-2024.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/methods-for-msc-concentration-and-buffer-exchange.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career/women-in-stem-empowering-the-next-generation.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/2025-aacr-presentation-on-demand.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-contamination-guide.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-ebook-bundle.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-therapy-ebook-bundle.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/overcoming-operational-barriers-NAMs-ready-research.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/promo-redemption.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/we-get-you-a-guide-for-identifying-and-correcting-common-cell-growth-problems-with-adherent-cells.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/technical-support/web-form-contact.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/pharmaceutical-glass-tubing-resources.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/cphi-frankfurt-2025.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/durham-plant-open-house-2025.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharma-experts-exchange-webinar-series.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/a-new-mindset-sustainable-pharma.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/pharma-packaging-101-intro-to-glass-vials.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/sustainability-in-the-pharmaceutical-industry-3-ways-suppliers-are-taking-action.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmapack-europe-2025.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/valor-glass/valor-resources.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-cell-culture-models-e-book-bundle.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/all-about-organoids-e-book.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-counter-demo-video.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-resource-guide-e-book-download.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/we-get-you-guide-for-cryogenically-storing-animal-cell-cultures.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-how-to-take-your-process-closed-system.html"
  ],
  "description": "Content page with a title banner and breadcrumb, then a wide text column with a narrow box on the right",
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
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-advances-flow-reactor-technology-for-industrial-chemical-production.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-announces-pharmaceutical-glass-packaging-joint-venture-in-bengbu-china.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-opens-optical-cable-manufacturing-campus-in-north-carolina-to-accelerate-broadband-buildouts-and-connect-the-unconnected.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/innolux-adopts-corning-laser-technologies--latest-innovation--br.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/08/cornings-office-of-racial-equality-and-social-unity-announces-2022-edge-for-tomorrow-future-grant-recipient.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/for-sleek-interiors-glass-laminates-are-a-cut-above.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/one-wireless-at-kyle-field.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/stepping-into-the-glass-age.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div > div.content > div > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-glass-scientists-took-on-the-challenge-of-harnessing-light.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2016/ces-2016-in-review.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-contact-us.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/corning-is-committed-to-cleaner-air/our-history.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/liquid-handling-ebook-guide-pipetting-success.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/3d-model-systems-spheroids-organoids-tissue-models-ebook.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/how-to-reduce-pipetting-errors.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/the-ultimate-guide-to-corning-matrigel-matrix.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/lets-stick-together.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/ne-single-use-plastics-circular-sustainability-summit-on-demand-form.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-culture-plate-surfaces-how-to-choose-a-surface-to-help-cells-and-experiments-thrive.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-culture-protocol-best-practices-in-spheroid-and-organoid-cultures.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-storage-protocols-best-practices-for-cell-survival.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cracking-the-reproducibility-code-sera-is-a-key-component.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-3D-aggregate-cultures-are-redefining-scientific-discovery.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-determine-microplate-format-for-high-throughput-screening.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/top-tips-for-in-house-media-preparation.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/what-are-corning-transwell-inserts-the-lab-multi-tool.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/why-arent-my-cells-surviving-cell-thawing.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/cell-counting-methods-for-the-lab.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/comparing-MSC-isolation-techniques.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/corning-3d-cell-culture-summit-2024.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/methods-for-msc-concentration-and-buffer-exchange.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career/women-in-stem-empowering-the-next-generation.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/2025-aacr-presentation-on-demand.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-contamination-guide.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-ebook-bundle.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-therapy-ebook-bundle.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/overcoming-operational-barriers-NAMs-ready-research.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/promo-redemption.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/we-get-you-a-guide-for-identifying-and-correcting-common-cell-growth-problems-with-adherent-cells.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/pharmaceutical-glass-tubing-resources.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/cphi-frankfurt-2025.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/durham-plant-open-house-2025.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharma-experts-exchange-webinar-series.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/a-new-mindset-sustainable-pharma.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/pharma-packaging-101-intro-to-glass-vials.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/sustainability-in-the-pharmaceutical-industry-3-ways-suppliers-are-taking-action.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmapack-europe-2025.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/valor-glass/valor-resources.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-cell-culture-models-e-book-bundle.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/all-about-organoids-e-book.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-counter-demo-video.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-resource-guide-e-book-download.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/we-get-you-guide-for-cryogenically-storing-animal-cell-cultures.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div > div > div.sidebar > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-how-to-take-your-process-closed-system.html": [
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
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-contact-us.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.content"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/ne-single-use-plastics-circular-sustainability-summit-on-demand-form.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.content > div > div.htmlcontainer"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/corning-3d-cell-culture-summit-2024.html": [
          "#widget2"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-counter-demo-video.html": [
          "#widget2"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/liquid-handling-ebook-guide-pipetting-success.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/the-ultimate-guide-to-corning-matrigel-matrix.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/cell-counting-methods-for-the-lab.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar > div > div.marketo.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/comparing-MSC-isolation-techniques.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/corning-3d-cell-culture-summit-2024.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar > div > div.marketo.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/methods-for-msc-concentration-and-buffer-exchange.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/2025-aacr-presentation-on-demand.html": [
          "#post-submission > div.inline-headingdesc > div > div > div > div.marketo-form.button--blue.label--above"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-contamination-guide.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-ebook-bundle.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar > div > div > div > div.marketo__content > div.marketo-form.button--blue.label--above"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-therapy-ebook-bundle.html": [
          "#post-submission > div.inline-headingdesc > div > div > div > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/overcoming-operational-barriers-NAMs-ready-research.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/promo-redemption.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/we-get-you-a-guide-for-identifying-and-correcting-common-cell-growth-problems-with-adherent-cells.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/technical-support/web-form-contact.html": [
          "#post-submission > div.inline-headingdesc > div > div > div > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-cell-culture-models-e-book-bundle.html": [
          "#post-submission > div.inline-headingdesc > div > div > div > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/all-about-organoids-e-book.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-counter-demo-video.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-resource-guide-e-book-download.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/we-get-you-guide-for-cryogenically-storing-animal-cell-cultures.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div > div > div.sidebar > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-how-to-take-your-process-closed-system.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/3d-model-systems-spheroids-organoids-tissue-models-ebook.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div > div.sidebar > div > div > div > div.marketo__content > div.marketo-form.button--blue.label--above"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/how-to-reduce-pipetting-errors.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar > div > div.marketo.baseComponent > div > div.marketo__content > div.marketo-form.button--blue.label--"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/lets-stick-together.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar > div > div > div > div.marketo__content > div.marketo-form.button--blue.label--"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/ne-single-use-plastics-circular-sustainability-summit-on-demand-form.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-culture-protocol-best-practices-in-spheroid-and-organoid-cultures.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cracking-the-reproducibility-code-sera-is-a-key-component.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-determine-microplate-format-for-high-throughput-screening.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/what-are-corning-transwell-inserts-the-lab-multi-tool.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar > div > div.marketo.baseComponent > div > div.marketo__content > div.marketo-form.button--blue.label--above"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/cphi-frankfurt-2025.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/a-new-mindset-sustainable-pharma.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/sustainability-in-the-pharmaceutical-industry-3-ways-suppliers-are-taking-action.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.sidebar > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/valor-glass/valor-resources.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div > div.sidebar"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/lets-stick-together.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.content > div > div:nth-child(2)"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/promo-redemption.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.content > div > div.cards > div > div > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.content > div > div.cards > div > div > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.content > div > div.cards > div > div > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.content > div > div.cards > div > div > div > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/we-get-you-a-guide-for-identifying-and-correcting-common-cell-growth-problems-with-adherent-cells.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.content > div > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharma-experts-exchange-webinar-series.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.content > div > div:nth-child(3) > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div.content > div > div:nth-child(3) > div > div.cards-wrap > div > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/we-get-you-guide-for-cryogenically-storing-animal-cell-cultures.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div > div > div.content > div > div.cards > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div > div > div.content > div > div.cards > div > div.cards-wrap > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div > div > div.content > div > div.cards > div > div.cards-wrap > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div > div > div.content > div > div.cards > div > div.cards-wrap > div > div > div:nth-child(4)"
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
        "embed-video",
        "form",
        "callout",
        "cards-teaser",
        "cards-horizontal"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-advances-flow-reactor-technology-for-industrial-chemical-production.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-opens-optical-cable-manufacturing-campus-in-north-carolina-to-accelerate-broadband-buildouts-and-connect-the-unconnected.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/08/cornings-office-of-racial-equality-and-social-unity-announces-2022-edge-for-tomorrow-future-grant-recipient.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/for-sleek-interiors-glass-laminates-are-a-cut-above.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/one-wireless-at-kyle-field.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/stepping-into-the-glass-age.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-glass-scientists-took-on-the-challenge-of-harnessing-light.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-contact-us.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/how-to-buy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/corning-is-committed-to-cleaner-air/our-history.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/liquid-handling-ebook-guide-pipetting-success.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/the-ultimate-guide-to-corning-matrigel-matrix.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-storage-protocols-best-practices-for-cell-survival.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cracking-the-reproducibility-code-sera-is-a-key-component.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-3D-aggregate-cultures-are-redefining-scientific-discovery.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-determine-microplate-format-for-high-throughput-screening.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/top-tips-for-in-house-media-preparation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/why-arent-my-cells-surviving-cell-thawing.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/cell-counting-methods-for-the-lab.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/comparing-MSC-isolation-techniques.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/corning-3d-cell-culture-summit-2024.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/methods-for-msc-concentration-and-buffer-exchange.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career/women-in-stem-empowering-the-next-generation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/2025-aacr-presentation-on-demand.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-contamination-guide.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-ebook-bundle.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-therapy-ebook-bundle.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/overcoming-operational-barriers-NAMs-ready-research.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/promo-redemption.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/we-get-you-a-guide-for-identifying-and-correcting-common-cell-growth-problems-with-adherent-cells.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/technical-support/web-form-contact.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-described-video-menu-button.vjs-descriptions-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "#vjs_video_3 > div:nth-child(8)",
      "div.vjs-player-info-modal.vjs-modal-dialog",
      "div.vjs-social-overlay.vjs-modal-dialog"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/pharmaceutical-glass-tubing-resources.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/durham-plant-open-house-2025.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharma-experts-exchange-webinar-series.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/a-new-mindset-sustainable-pharma.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/pharma-packaging-101-intro-to-glass-vials.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-cell-culture-models-e-book-bundle.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/all-about-organoids-e-book.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-counter-demo-video.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-resource-guide-e-book-download.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/we-get-you-guide-for-cryogenically-storing-animal-cell-cultures.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.modal-content"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-how-to-take-your-process-closed-system.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  }
};

const parsers = {
  'hero-banner': heroBannerParser,
  'embed-video': embedVideoParser,
  'form': formParser,
  'callout': calloutParser,
  'cards-teaser': cardsTeaserParser,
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
