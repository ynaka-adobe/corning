/* eslint-disable */
/* global WebImporter */

import cardsTileParser from './parsers/cards-tile.js';
import tabsContentParser from './parsers/tabs-content.js';
import columnsMediaParser from './parsers/columns-media.js';
import heroBannerParser from './parsers/hero-banner.js';
import cardsHorizontalParser from './parsers/cards-horizontal.js';
import embedVideoParser from './parsers/embed-video.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import tableDataParser from './parsers/table-data.js';
import calloutParser from './parsers/callout.js';
import columnsTextParser from './parsers/columns-text.js';
import columnsPromoParser from './parsers/columns-promo.js';
import carouselHeroParser from './parsers/carousel-hero.js';
import columnsFormParser from './parsers/columns-form.js';
import cardsNewsParser from './parsers/cards-news.js';
import formParser from './parsers/form.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "content-page-hero-life-sciences",
  "urls": [
    "https://www.corning.com/worldwide/en/products/life-sciences.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/cell-expansion-and-processing.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/harvest-and-cryopreservation-applications.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/seed-train.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/extracellular-vesicles.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/vaccine-manufacturing.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/nams.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/form-corning-matrigel-matrix-and-organoids-guide.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/form-corning-matrigel-matrix-and-organoids-guide/thank-you.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/gastrointestinal-organoid-articles.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/kidney-organoid-articles.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/liver-organoid-articles.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/lung-organoids.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/neural-organoid-articles.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/prostate-organoid-articles.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/spheroid-models.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/tissue-models.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/angiogenesis.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/intravasation-metastasis-extravasation.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/tumor-formation.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cell-growth-and-differentiation-applications.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/immunology-applications.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/neurobiology-applications.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/aav-adherent-scale-up.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/lv-adherent-scale-up.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/vv-suspension-scale-up.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/immune-cell-therapy-applications.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/stem-cell-therapy.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/air-liquid-interface.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/air-liquid-interface/e-book-air-liquid-interface-models.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/cancer.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/infectious-disease.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/personalized-medicine.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/drug-discovery-applications.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/drug-discovery-applications/high-content-screening.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications/molecular-biology.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications/obtaining-pure-nucleic-acids-from-your-sample-is-precious.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications/obtaining-pure-nucleic-acids-from-your-sample-is-precious/magnetic-bead-purification-kit-sample-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications/stem-cell-differentiation.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications/stem-cell-expansion.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2022/08/14th-annual-bioprocessing-summit.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/02/slas2024.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/2024-3d-cell-culture-summit-livestream.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/2024-3d-cell-culture-summit-recordings.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/3d-summit-3d-cell-culture-models-video-gallery.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/3d-summit-drug-discovery-and-drug-development-video-gallery1.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/3d-summit-tips-tricks-trends-tools-for-3d-cell-culture-video-gallery.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/corning-3d-summit-2024-call-for-speakers.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/01/slas-2025.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/04/3d-exhibitor-spotlight.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/05/isct-2025.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/07/corning-2025-cell-culture-upscaling-workshop.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/07/corning-2025-cell-culture-upscaling-workshop/corning-2025-cell-culture-upscaling-workshop-registration.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/09/3d-summit-2025.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/09/3d-summit-virtual.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/10/3d-cell-culture-summit-cambridge/3d-summit-cambridge-livestream.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/02/advanced-therapies-week-2026.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/02/slas-2026.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/04/3d-exhibitor-spotlight.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/05/isct-2026.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/07/ISSCR-2026.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/09/3d-summit-2026.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/09/3d-summit-2026/3d-cell-culture-summit-2026-ny-livestream.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/news-homepage.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/bioprocess.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/cell-culture.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/equipment.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/general-labware.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/genomics.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/glassware.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/liquid-handling.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/media-sera-and-reagents.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/microbiology.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/microplates.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/permeable-supports.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/surfaces.html"
  ],
  "description": "Life Sciences product and application page that opens with a title banner over a photo, then mixed block sections",
  "blocks": [
    {
      "name": "cards-tile",
      "instances": [
        "section.module-product-tiles-visual > div.story-wrapper",
        "section.module-secondary-story-visual > div.carousel",
        "div.container > div:has(> div.tilesVisual)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/life-sciences.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/cell-expansion-and-processing.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/seed-train.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/vaccine-manufacturing.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/aav-adherent-scale-up.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/lv-adherent-scale-up.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/vv-suspension-scale-up.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/air-liquid-interface.html": [
          "div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/infectious-disease.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/personalized-medicine.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications/molecular-biology.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications/stem-cell-differentiation.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications/stem-cell-expansion.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div.story-wrapper"
        ]
      }
    },
    {
      "name": "tabs-content",
      "instances": [
        "div.tabs.story > nav"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/life-sciences.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/cell-expansion-and-processing.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/seed-train.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/extracellular-vesicles.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(14) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/spheroid-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/angiogenesis.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/intravasation-metastasis-extravasation.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/tumor-formation.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/aav-adherent-scale-up.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/lv-adherent-scale-up.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/vv-suspension-scale-up.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/immune-cell-therapy-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/stem-cell-therapy.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/air-liquid-interface.html": [
          "div:nth-child(5) > div:nth-child(5) > div > div > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/infectious-disease.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > div > div > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/personalized-medicine.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/drug-discovery-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/drug-discovery-applications/high-content-screening.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications/molecular-biology.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications/stem-cell-differentiation.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications/stem-cell-expansion.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2022/08/14th-annual-bioprocessing-summit.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/02/slas2024.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/2024-3d-cell-culture-summit-livestream.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/corning-3d-summit-2024-call-for-speakers.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/01/slas-2025.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/09/3d-summit-2025.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/02/slas-2026.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/05/isct-2026.html": [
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
        "https://www.corning.com/worldwide/en/products/life-sciences.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > div > div > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > div > div > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/cell-expansion-and-processing.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > div > div > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/harvest-and-cryopreservation-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/seed-train.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/extracellular-vesicles.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(14) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/spheroid-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/tissue-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/angiogenesis.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/intravasation-metastasis-extravasation.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/tumor-formation.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/immunology-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/neurobiology-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/aav-adherent-scale-up.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/lv-adherent-scale-up.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/vv-suspension-scale-up.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/immune-cell-therapy-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/stem-cell-therapy.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/air-liquid-interface.html": [
          "div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story",
          "div:nth-child(5) > div:nth-child(5) > div > div > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/infectious-disease.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > div > div > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/personalized-medicine.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/drug-discovery-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/drug-discovery-applications/high-content-screening.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications/molecular-biology.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications/stem-cell-differentiation.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications/stem-cell-expansion.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/corning-3d-summit-2024-call-for-speakers.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ]
      }
    },
    {
      "name": "hero-banner",
      "instances": [
        "div.content > div:has(> div.bannerContainer.baseComponent)",
        "div.content > div:has(> div.bannerstandard.baseComponent)",
        "div.visual.baseComponent:has(> section.module-story-snippet-visual)",
        "div.content > div:has(> div.storybannershort.baseComponent)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/life-sciences.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/cell-expansion-and-processing.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/harvest-and-cryopreservation-applications.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/seed-train.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/extracellular-vesicles.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/vaccine-manufacturing.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/nams.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(15)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/form-corning-matrigel-matrix-and-organoids-guide.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/form-corning-matrigel-matrix-and-organoids-guide/thank-you.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/gastrointestinal-organoid-articles.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/kidney-organoid-articles.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/liver-organoid-articles.html": [
          "body > main > div:nth-of-type(2) > div > div:nth-of-type(2)",
          "div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/lung-organoids.html": [
          "body > main > div:nth-of-type(2) > div > div:nth-of-type(2)",
          "div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/neural-organoid-articles.html": [
          "body > main > div:nth-of-type(2) > div > div:nth-of-type(2)",
          "div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/prostate-organoid-articles.html": [
          "body > main > div:nth-of-type(2) > div > div:nth-of-type(2)",
          "div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/spheroid-models.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/tissue-models.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/angiogenesis.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/intravasation-metastasis-extravasation.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/tumor-formation.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cell-growth-and-differentiation-applications.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(17)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/immunology-applications.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/neurobiology-applications.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/aav-adherent-scale-up.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/lv-adherent-scale-up.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/vv-suspension-scale-up.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/immune-cell-therapy-applications.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/stem-cell-therapy.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/air-liquid-interface.html": [
          "body > main > div:nth-of-type(2) > div > div:nth-of-type(2)",
          "div:nth-child(5) > div:nth-child(6)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/air-liquid-interface/e-book-air-liquid-interface-models.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/infectious-disease.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/personalized-medicine.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/drug-discovery-applications.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/drug-discovery-applications/high-content-screening.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications/molecular-biology.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications/obtaining-pure-nucleic-acids-from-your-sample-is-precious.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications/obtaining-pure-nucleic-acids-from-your-sample-is-precious/magnetic-bead-purification-kit-sample-request.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications/stem-cell-differentiation.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications/stem-cell-expansion.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2022/08/14th-annual-bioprocessing-summit.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/02/slas2024.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/2024-3d-cell-culture-summit-livestream.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/2024-3d-cell-culture-summit-recordings.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/3d-summit-3d-cell-culture-models-video-gallery.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/3d-summit-drug-discovery-and-drug-development-video-gallery1.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/3d-summit-tips-tricks-trends-tools-for-3d-cell-culture-video-gallery.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/corning-3d-summit-2024-call-for-speakers.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/01/slas-2025.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/04/3d-exhibitor-spotlight.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/05/isct-2025.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/07/corning-2025-cell-culture-upscaling-workshop.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/07/corning-2025-cell-culture-upscaling-workshop/corning-2025-cell-culture-upscaling-workshop-registration.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/09/3d-summit-2025.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/09/3d-summit-virtual.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/10/3d-cell-culture-summit-cambridge/3d-summit-cambridge-livestream.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/02/advanced-therapies-week-2026.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/02/slas-2026.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/04/3d-exhibitor-spotlight.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/05/isct-2026.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/07/ISSCR-2026.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/09/3d-summit-2026.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/09/3d-summit-2026/3d-cell-culture-summit-2026-ny-livestream.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/news-homepage.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/bioprocess.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/cell-culture.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/equipment.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/general-labware.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/genomics.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/liquid-handling.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/media-sera-and-reagents.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/microbiology.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/microplates.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/permeable-supports.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/surfaces.html": [
          "body > main > div.page > div > div:nth-child(3)"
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
        "https://www.corning.com/worldwide/en/products/life-sciences.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/cell-expansion-and-processing.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/harvest-and-cryopreservation-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div.cards-wrap > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div.cards-wrap > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div.cards-wrap > div > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/vaccine-manufacturing.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap > div > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/angiogenesis.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap > div > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/intravasation-metastasis-extravasation.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/tumor-formation.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/corning-3d-summit-2024-call-for-speakers.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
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
        "https://www.corning.com/worldwide/en/products/life-sciences.html": [
          "body > main > div.page > div > div:nth-child(5) > div.htmlcontainer"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div.htmlcontainer"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture.html": [
          "body > main > div.page > div > div:nth-child(5) > div.openmodule.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/2024-3d-cell-culture-summit-recordings.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/3d-summit-3d-cell-culture-models-video-gallery.html": [
          "body > main > div.page > div > div:nth-child(5) > div.htmlcontainer"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/3d-summit-drug-discovery-and-drug-development-video-gallery1.html": [
          "body > main > div.page > div > div:nth-child(5) > div.htmlcontainer"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/3d-summit-tips-tricks-trends-tools-for-3d-cell-culture-video-gallery.html": [
          "body > main > div.page > div > div:nth-child(5) > div.htmlcontainer"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/news-homepage.html": [
          "body > main > div.page > div > div:nth-child(5) > div.htmlcontainer"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/cell-expansion-and-processing.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/harvest-and-cryopreservation-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/seed-train.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/extracellular-vesicles.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div.producttilesimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(15) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/nams.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(13) > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/lung-organoids.html": [
          "div > div:nth-child(5) > div:nth-child(2) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "div > div.cards-wrap",
          "div > div:nth-child(5) > div:nth-child(4) > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/spheroid-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/tissue-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/angiogenesis.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/intravasation-metastasis-extravasation.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/tumor-formation.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/immunology-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div.producttilesimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.storySnippetCards.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/neurobiology-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div.producttilesimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy.html": [
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase > div > div > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/aav-adherent-scale-up.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/lv-adherent-scale-up.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/vv-suspension-scale-up.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/immune-cell-therapy-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/stem-cell-therapy.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/air-liquid-interface.html": [
          "div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/infectious-disease.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/personalized-medicine.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/drug-discovery-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications/molecular-biology.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications/stem-cell-differentiation.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications/stem-cell-expansion.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/3d-summit-3d-cell-culture-models-video-gallery.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/3d-summit-drug-discovery-and-drug-development-video-gallery1.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/3d-summit-tips-tricks-trends-tools-for-3d-cell-culture-video-gallery.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/04/3d-exhibitor-spotlight.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/09/3d-summit-virtual.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/02/advanced-therapies-week-2026.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/04/3d-exhibitor-spotlight.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/news-homepage.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap"
        ]
      }
    },
    {
      "name": "table-data",
      "instances": [
        "div.rte-reset > table",
        "div.table",
        "div.tab-pane > div.table-container"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_1d6c-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/drug-discovery-applications/high-content-screening.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_6517-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications/obtaining-pure-nucleic-acids-from-your-sample-is-precious.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_d69f-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2022/08/14th-annual-bioprocessing-summit.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_998b-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/02/slas2024.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_5173-2 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_23cd-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/2024-3d-cell-culture-summit-livestream.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_93ad-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/01/slas-2025.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_232c-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/04/3d-exhibitor-spotlight.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_83b4-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/07/corning-2025-cell-culture-upscaling-workshop.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_16ed-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_58b7-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/09/3d-summit-2025.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_e7a9-1 > div.table-container > div > table"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/09/3d-summit-virtual.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_e7a9-1 > div.table-container > div > table"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/10/3d-cell-culture-summit-cambridge/3d-summit-cambridge-livestream.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_46f4-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/02/slas-2026.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_9da6-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/04/3d-exhibitor-spotlight.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_83b4-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/05/isct-2026.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_3b8c-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/07/ISSCR-2026.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_83b4-1 > div.table-container > div > table"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/extracellular-vesicles.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_cc-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_cc-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_cc-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_cc_139771943-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_cc_139771943-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_cc_139771943-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_ad-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_ad-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_ad-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/spheroid-models.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_7d-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_7d-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_7d-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_81-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_81-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_81-3",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cell-growth-and-differentiation-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.wrapper > div.featured.second-item",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.wrapper > div.featured.second-item",
          "#rtp-storysnippetcards5e-par-storysnippetcards_30-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_30-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_30-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/neurobiology-applications.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_80-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_80-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_80-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_30-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_30-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_30-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/aav-adherent-scale-up.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/vv-suspension-scale-up.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/immune-cell-therapy-applications.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_d0-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_d0-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_d0-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/stem-cell-therapy.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_22-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_22-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_22-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/infectious-disease.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_ad-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_ad-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_ad-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/drug-discovery-applications/high-content-screening.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/glassware.html": [
          "body > main > div:nth-of-type(2) > div > div:nth-of-type(3)"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/extracellular-vesicles.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/spheroid-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div.container > div.content > div.horizontalGroup"
        ]
      }
    },
    {
      "name": "columns-promo",
      "instances": [
        "section.module-events-tile > ul.carousel",
        "div.multicolumnLayout.baseComponent"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture.html": [
          "#carouselItems"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models.html": [
          "#carouselItems"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/spheroid-models.html": [
          "#carouselItems"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/tissue-models.html": [
          "#carouselItems"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications.html": [
          "#carouselItems"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/aav-adherent-scale-up.html": [
          "#carouselItems"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/lv-adherent-scale-up.html": [
          "#carouselItems"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/vv-suspension-scale-up.html": [
          "#carouselItems"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/immune-cell-therapy-applications.html": [
          "#carouselItems"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/stem-cell-therapy.html": [
          "#carouselItems"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10)"
        ]
      }
    },
    {
      "name": "columns-form",
      "instances": [
        "div.inline-headingdesc > div.marketo__content"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/form-corning-matrigel-matrix-and-organoids-guide.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications/obtaining-pure-nucleic-acids-from-your-sample-is-precious/magnetic-bead-purification-kit-sample-request.html": [
          "#post-submission > div.inline-headingdesc > div"
        ]
      }
    },
    {
      "name": "cards-news",
      "instances": [
        "div.container > div.story-wrapper:has(> div.featured)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/spheroid-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storySnippetMultiTile.baseComponent > div > section > div > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications/stem-cell-expansion.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storySnippetMultiTile.baseComponent > div > section > div > div.story-wrapper"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/air-liquid-interface/e-book-air-liquid-interface-models.html": [
          "#post-submission > div.inline-headingdesc > div > div > div > div"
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
        "cards-horizontal",
        "embed-video",
        "cards-teaser",
        "table-data",
        "callout",
        "columns-text",
        "columns-promo",
        "carousel-hero",
        "columns-form",
        "cards-news",
        "form"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/products/life-sciences.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(16) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(17) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.container.single-tab > div:nth-child(2) > div:nth-child(1)",
      "div.storysnippetmultimed_151918982.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed_151918982.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed_151918982.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/cell-expansion-and-processing.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/harvest-and-cryopreservation-applications.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/cell-production/seed-train.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/extracellular-vesicles.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_cc-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_cc-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_cc-3 > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(16) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(17) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(18) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_cc_139771943-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_cc_139771943-1 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/bioprocess-applications/vaccine-manufacturing.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed_151918982.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed_151918982.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed_151918982.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.video.video--youtube",
      "#rtp-storysnippetcards5e-par-storysnippetcards_ad-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_ad-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_ad-3 > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/nams.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(16) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(13) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(13) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(13) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/form-corning-matrigel-matrix-and-organoids-guide.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/form-corning-matrigel-matrix-and-organoids-guide/thank-you.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/liver-organoid-articles.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/lung-organoids.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/neural-organoid-articles.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/organoid-models/prostate-organoid-articles.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/spheroid-models.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_7d-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_7d-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_7d-3 > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/tissue-models.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.video.video--youtube",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_81-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_81-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/angiogenesis.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/intravasation-metastasis-extravasation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.threesixty-modal-container",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cancer-research/tumor-formation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.threesixty-modal-container",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/cell-growth-and-differentiation-applications.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_30-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_30-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/immunology-applications.html": [
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_8d-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_8d-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/neurobiology-applications.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_80-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_80-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_30-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_30-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_30-3 > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.video.video--youtube",
      "div.threesixty-modal-container",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_93-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_93-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_93-3 > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.cards__container.cards--loaded > div:nth-child(2) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(16) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(17) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/aav-adherent-scale-up.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/lv-adherent-scale-up.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_bc-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_bc-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/gene-therapy-applications/vv-suspension-scale-up.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/immune-cell-therapy-applications.html": [
      "div.video.video--youtube",
      "div.container.single-tab > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_d0-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_d0-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-therapy/stem-cell-therapy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_22-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_22-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_22-3 > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(16) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.video.video--youtube",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(16) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/air-liquid-interface.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.container.single-tab > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/air-liquid-interface/e-book-air-liquid-interface-models.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/infectious-disease.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_ad-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_ad-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/disease-modeling/personalized-medicine.html": [
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.video.video--youtube",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/drug-discovery-applications.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/drug-discovery-applications/high-content-screening.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications/molecular-biology.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.video.video--youtube",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications/obtaining-pure-nucleic-acids-from-your-sample-is-precious.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/genomics-applications/obtaining-pure-nucleic-acids-from-your-sample-is-precious/magnetic-bead-purification-kit-sample-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications/stem-cell-differentiation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/stem-cell-applications/stem-cell-expansion.html": [
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(16) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(17) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2022/08/14th-annual-bioprocessing-summit.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/02/slas2024.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/2024-3d-cell-culture-summit-livestream.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/3d-summit-3d-cell-culture-models-video-gallery.html": [
      "body.page_home.en_us > div:nth-child(13) > div:nth-child(1)",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/3d-summit-drug-discovery-and-drug-development-video-gallery1.html": [
      "body.page_home.en_us > div:nth-child(11) > div:nth-child(1)"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/2024-3d-cell-culture-summit/3d-summit-tips-tricks-trends-tools-for-3d-cell-culture-video-gallery.html": [
      "body.page_home.en_us > div:nth-child(11) > div:nth-child(1)"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/corning-3d-summit-2024-call-for-speakers.html": [
      "div.threesixty-modal-container",
      "div.video.video--youtube"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/01/slas-2025.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/04/3d-exhibitor-spotlight.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/05/isct-2025.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/07/corning-2025-cell-culture-upscaling-workshop.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/09/3d-summit-2025.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/09/3d-summit-virtual.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/10/3d-cell-culture-summit-cambridge/3d-summit-cambridge-livestream.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/02/advanced-therapies-week-2026.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.slick-track > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/02/slas-2026.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/04/3d-exhibitor-spotlight.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/05/isct-2026.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/07/ISSCR-2026.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/09/3d-summit-2026.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/news-homepage.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/cell-culture.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/equipment.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/general-labware.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/genomics.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/glassware.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/liquid-handling.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/microbiology.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/microplates.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/permeable-supports.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/product-catalog/surfaces.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  }
};

const parsers = {
  'cards-tile': cardsTileParser,
  'tabs-content': tabsContentParser,
  'columns-media': columnsMediaParser,
  'hero-banner': heroBannerParser,
  'cards-horizontal': cardsHorizontalParser,
  'embed-video': embedVideoParser,
  'cards-teaser': cardsTeaserParser,
  'table-data': tableDataParser,
  'callout': calloutParser,
  'columns-text': columnsTextParser,
  'columns-promo': columnsPromoParser,
  'carousel-hero': carouselHeroParser,
  'columns-form': columnsFormParser,
  'cards-news': cardsNewsParser,
  'form': formParser,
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
