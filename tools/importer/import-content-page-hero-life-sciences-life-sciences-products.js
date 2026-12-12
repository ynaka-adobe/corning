/* eslint-disable */
/* global WebImporter */

import cardsTileParser from './parsers/cards-tile.js';
import tabsContentParser from './parsers/tabs-content.js';
import columnsMediaParser from './parsers/columns-media.js';
import heroBannerParser from './parsers/hero-banner.js';
import cardsHorizontalParser from './parsers/cards-horizontal.js';
import embedVideoParser from './parsers/embed-video.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import columnsFormParser from './parsers/columns-form.js';
import calloutParser from './parsers/callout.js';
import formParser from './parsers/form.js';
import tableDataParser from './parsers/table-data.js';
import columnsPromoParser from './parsers/columns-promo.js';
import carouselHeroParser from './parsers/carousel-hero.js';
import columnsTextParser from './parsers/columns-text.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "content-page-hero-life-sciences-life-sciences-products",
  "urls": [
    "https://www.corning.com/worldwide/en/products/life-sciences/products.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/ascent-fbr-system/ascent-100-request-more-info.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/ascent-fbr-system/ascent-demo-form.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/ascent-fbr-system/ascent-feedback.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/cellcube-culture-system.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/cellcube-culture-system/demo-form.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/closed-system-solutions.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/corning-erlenmeyer-shake-flasks.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/custom-assembly.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/e-book-download-improving-scale-up-efficiency-form.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/hyperflask.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/hyperstack-platform.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/poster-video-overcoming-challenges-rapid-stem-cell-expansion-form.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/webinar-revolutionizing-acellular-therapies-corning-hyper-technologies.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/microcarriers.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/single-use-technology.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-cell-culture-flasks.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-elplasia-12k-flask.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-elplasia-12k-open-well-plate.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-elplasia-technology.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/elplasia-48k.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/agitation-equipment.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/centrifuges.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/constant-temp-equipment.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-axypetpro-multirack.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-bottle-top-dispenser.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-cell-counter/organoid-counting-software-for-the-corning-cell-counter.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-lambda-elitetouch-pipettors.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-stripettor-pro.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/filtration.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/filtration/vacuum-filters.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/corning-bottles.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/corning-bottles/pet-media-bottles.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/cryogenic-storage.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/cryogenic-storage/cryogenic-vials.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/sample-cooling-systems.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/genomics.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/genomics/automation-tips.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/genomics/automation-tips/robotic-tips-campaign.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/glassware.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/lab-essentials.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/centrifuge-tubes.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/liquid-handling-equipment.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories/axygen-hybridrack-pipet-tips.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories/axygen-lts-compatible-pipet-tips.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories/axygen-maxrecovery-plus-technology.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipets.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/3d-clear-tissue-clearing-reagent.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/corning-msculture-max-media.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/corning-powdered-media.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/custom-media-sterile-solutions.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/high-quality-water.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/media.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/sera.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/sera/fetal-bovine-serum.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/sera/fetal-bovine-serum/premium-fetal-bovine-serum-aus-nz.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/supplements-and-reagents.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microbiology.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/assay-surfaces.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/axygen-pcr-microplates.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/dna-bind-surface.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/high-binding-surface.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/medium-binding-surface.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/non-binding-surface.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/cell-based-assay-microplates.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/elisa-microplates.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/elplasia-plates.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/elplasia-plates/sample-request-form.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/falcon-384-well-microplates.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/falcon-96wfbB-microplates.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/spheroid-microplates.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/stripwell-strips-and-microplates.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/fluoro-blok.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/permeable-support-systems.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/select-insert.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/transwell-guidelines.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/transwell-snapwell-netwell-falcon-permeable-supports.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/products-available-for-covid-19-test-kits.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/products-available-for-covid-19-test-kits/contact-form.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ECMs-and-biologically-coated-surfaces.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/biocoat.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/cell-bind.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/collagens.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ecm-mimetic.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/enhanced-tissue-culture-surfaces.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/fibronectin.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/laminin.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix-3d-plates.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix-for-organoids.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix/corning-matrigel-matrix-and-collagen-availability-update.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/primaria.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/purecoat-amine-carboxyl.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/purecoat-ecm-mimetic.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/rlaminin.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/synthegel-synthetic-hydrogel-matrix-kits.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/synthemax-vitronectin-substrate.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ultra-low-attachment-surface.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/u-shaped-flask.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resource-library/report-an-issue.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/customer-service.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/customer-service/vendor-information-for-ordering.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/equipment-repair/poland-equipment-forms-pipets.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/life-sciences-supply-update.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/life-sciences-supply-update/product-lead-times.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/privacy-notice.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/return-repair-policies.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/services.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/services/oem-services.html"
  ],
  "description": "Life Sciences product and application page that opens with a title banner over a photo, then mixed block sections (section products/life-sciences/products..products/life-sciences/support-main)",
  "blocks": [
    {
      "name": "cards-tile",
      "instances": [
        "section.module-product-tiles-visual > div.story-wrapper",
        "section.module-secondary-story-visual > div.carousel",
        "div.container > div:has(> div.tilesVisual)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/life-sciences/products.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/corning-erlenmeyer-shake-flasks.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/single-use-technology.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/agitation-equipment.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/centrifuges.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/constant-temp-equipment.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/filtration.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/corning-bottles.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/corning-bottles/pet-media-bottles.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/cryogenic-storage/cryogenic-vials.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/sample-cooling-systems.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/genomics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/glassware.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/lab-essentials.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/centrifuge-tubes.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/liquid-handling-equipment.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipets.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/media.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/sera.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/sera/fetal-bovine-serum.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/supplements-and-reagents.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microbiology.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/assay-surfaces.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/spheroid-microplates.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/fluoro-blok.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/permeable-support-systems.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/transwell-guidelines.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ECMs-and-biologically-coated-surfaces.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/cell-bind.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/collagens.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ecm-mimetic.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/enhanced-tissue-culture-surfaces.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/laminin.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix-for-organoids.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/primaria.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/purecoat-amine-carboxyl.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/purecoat-ecm-mimetic.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/synthemax-vitronectin-substrate.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ultra-low-attachment-surface.html": [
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
        "https://www.corning.com/worldwide/en/products/life-sciences/products.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/cellcube-culture-system.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/corning-erlenmeyer-shake-flasks.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/custom-assembly.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/hyperflask.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/hyperstack-platform.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/microcarriers.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-cell-culture-flasks.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-elplasia-12k-flask.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-elplasia-12k-open-well-plate.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-elplasia-technology.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/elplasia-48k.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/constant-temp-equipment.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/filtration.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/corning-bottles.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/corning-bottles/pet-media-bottles.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/cryogenic-storage.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/sample-cooling-systems.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/genomics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/genomics/automation-tips.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/glassware.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/lab-essentials.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/centrifuge-tubes.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/liquid-handling-equipment.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories/axygen-hybridrack-pipet-tips.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories/axygen-lts-compatible-pipet-tips.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories/axygen-maxrecovery-plus-technology.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipets.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/3d-clear-tissue-clearing-reagent.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/corning-msculture-max-media.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/custom-media-sterile-solutions.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/sera.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/supplements-and-reagents.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microbiology.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/assay-surfaces.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/axygen-pcr-microplates.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/dna-bind-surface.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/high-binding-surface.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/medium-binding-surface.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/non-binding-surface.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/cell-based-assay-microplates.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/elisa-microplates.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/elplasia-plates.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/spheroid-microplates.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/fluoro-blok.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/permeable-support-systems.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/select-insert.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/transwell-guidelines.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/transwell-snapwell-netwell-falcon-permeable-supports.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ECMs-and-biologically-coated-surfaces.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/cell-bind.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/collagens.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ecm-mimetic.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/enhanced-tissue-culture-surfaces.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/fibronectin.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/laminin.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix-3d-plates.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix-for-organoids.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(12) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix/corning-matrigel-matrix-and-collagen-availability-update.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/primaria.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/purecoat-amine-carboxyl.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/purecoat-ecm-mimetic.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/rlaminin.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/synthegel-synthetic-hydrogel-matrix-kits.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/synthemax-vitronectin-substrate.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ultra-low-attachment-surface.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/u-shaped-flask.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/customer-service.html": [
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
        "https://www.corning.com/worldwide/en/products/life-sciences/products.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/cellcube-culture-system.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/corning-erlenmeyer-shake-flasks.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/custom-assembly.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/hyperflask.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/hyperstack-platform.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/microcarriers.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-cell-culture-flasks.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-elplasia-12k-flask.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-elplasia-12k-open-well-plate.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div.carousel.tabs-carousel.content.multiple.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-elplasia-technology.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/elplasia-48k.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/constant-temp-equipment.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-cell-counter/organoid-counting-software-for-the-corning-cell-counter.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-stripettor-pro.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/filtration.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/corning-bottles.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/corning-bottles/pet-media-bottles.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/cryogenic-storage.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/sample-cooling-systems.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/genomics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/genomics/automation-tips.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/glassware.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/lab-essentials.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/centrifuge-tubes.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/liquid-handling-equipment.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories/axygen-hybridrack-pipet-tips.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories/axygen-lts-compatible-pipet-tips.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div.carousel.tabs-carousel.content.multiple.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories/axygen-maxrecovery-plus-technology.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipets.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/3d-clear-tissue-clearing-reagent.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/corning-msculture-max-media.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/custom-media-sterile-solutions.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/sera.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/supplements-and-reagents.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microbiology.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/assay-surfaces.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/axygen-pcr-microplates.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/dna-bind-surface.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/high-binding-surface.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/medium-binding-surface.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/non-binding-surface.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/cell-based-assay-microplates.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/elisa-microplates.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/elplasia-plates.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/spheroid-microplates.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/permeable-support-systems.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ECMs-and-biologically-coated-surfaces.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/cell-bind.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/collagens.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ecm-mimetic.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/enhanced-tissue-culture-surfaces.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/fibronectin.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/laminin.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix-3d-plates.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix-for-organoids.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(12) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix/corning-matrigel-matrix-and-collagen-availability-update.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/primaria.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/purecoat-amine-carboxyl.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/purecoat-ecm-mimetic.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/rlaminin.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/synthegel-synthetic-hydrogel-matrix-kits.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/synthemax-vitronectin-substrate.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ultra-low-attachment-surface.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/u-shaped-flask.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/customer-service.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/life-sciences-supply-update.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/products.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/ascent-fbr-system/ascent-100-request-more-info.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/ascent-fbr-system/ascent-demo-form.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/ascent-fbr-system/ascent-feedback.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/cellcube-culture-system.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/cellcube-culture-system/demo-form.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/closed-system-solutions.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/corning-erlenmeyer-shake-flasks.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/custom-assembly.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms.html": [
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/e-book-download-improving-scale-up-efficiency-form.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/hyperflask.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/hyperstack-platform.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/poster-video-overcoming-challenges-rapid-stem-cell-expansion-form.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/webinar-revolutionizing-acellular-therapies-corning-hyper-technologies.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/microcarriers.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/single-use-technology.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-cell-culture-flasks.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-elplasia-12k-flask.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-elplasia-12k-open-well-plate.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-elplasia-technology.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/elplasia-48k.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/agitation-equipment.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/centrifuges.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/constant-temp-equipment.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-axypetpro-multirack.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-bottle-top-dispenser.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-cell-counter/organoid-counting-software-for-the-corning-cell-counter.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-lambda-elitetouch-pipettors.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-stripettor-pro.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/filtration.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/filtration/vacuum-filters.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/corning-bottles.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/corning-bottles/pet-media-bottles.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/cryogenic-storage.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/cryogenic-storage/cryogenic-vials.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/sample-cooling-systems.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(12)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/genomics.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/genomics/automation-tips.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/genomics/automation-tips/robotic-tips-campaign.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/glassware.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/lab-essentials.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/centrifuge-tubes.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/liquid-handling-equipment.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories/axygen-hybridrack-pipet-tips.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories/axygen-lts-compatible-pipet-tips.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories/axygen-maxrecovery-plus-technology.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipets.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/3d-clear-tissue-clearing-reagent.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/corning-msculture-max-media.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/corning-powdered-media.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/custom-media-sterile-solutions.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/high-quality-water.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/media.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/sera.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/sera/fetal-bovine-serum.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/sera/fetal-bovine-serum/premium-fetal-bovine-serum-aus-nz.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/supplements-and-reagents.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microbiology.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/assay-surfaces.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/axygen-pcr-microplates.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/dna-bind-surface.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/high-binding-surface.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/medium-binding-surface.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/non-binding-surface.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/cell-based-assay-microplates.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/elisa-microplates.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/elplasia-plates.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/elplasia-plates/sample-request-form.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/falcon-384-well-microplates.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/falcon-96wfbB-microplates.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/spheroid-microplates.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/stripwell-strips-and-microplates.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/fluoro-blok.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/permeable-support-systems.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/select-insert.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/transwell-guidelines.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(11)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/transwell-snapwell-netwell-falcon-permeable-supports.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/products-available-for-covid-19-test-kits.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/products-available-for-covid-19-test-kits/contact-form.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ECMs-and-biologically-coated-surfaces.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/cell-bind.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/collagens.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ecm-mimetic.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(11)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/enhanced-tissue-culture-surfaces.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/fibronectin.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/laminin.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix-3d-plates.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix-for-organoids.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix/corning-matrigel-matrix-and-collagen-availability-update.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/primaria.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/purecoat-amine-carboxyl.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/purecoat-ecm-mimetic.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/rlaminin.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/synthegel-synthetic-hydrogel-matrix-kits.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/synthemax-vitronectin-substrate.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ultra-low-attachment-surface.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/u-shaped-flask.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resource-library/report-an-issue.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/customer-service.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/customer-service/vendor-information-for-ordering.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/equipment-repair/poland-equipment-forms-pipets.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/life-sciences-supply-update.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/life-sciences-supply-update/product-lead-times.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/privacy-notice.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/return-repair-policies.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/services.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/services/oem-services.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/products.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/cellcube-culture-system.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-cell-culture-flasks.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10) > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10) > div > div.cards-wrap > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10) > div > div.cards-wrap > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10) > div > div.cards-wrap > div > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/filtration/vacuum-filters.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/cryogenic-storage/cryogenic-vials.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/lab-essentials.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap > div > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/corning-powdered-media.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/media.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div.cards-wrap > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div.cards-wrap > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > div > div.cards-wrap > div > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/sera.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix/corning-matrigel-matrix-and-collagen-availability-update.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/customer-service.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/life-sciences-supply-update.html": [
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
        "https://www.corning.com/worldwide/en/products/life-sciences/products.html": [
          "body > main > div.page > div > div:nth-child(5) > div.htmlcontainer"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resource-library/report-an-issue.html": [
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
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase > div > div > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/closed-system-solutions.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/hyperflask.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/hyperstack-platform.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/single-use-technology.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(11) > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-cell-culture-flasks.html": [
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase > div > div > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-elplasia-12k-flask.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-elplasia-12k-open-well-plate.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-elplasia-technology.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/elplasia-48k.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/centrifuges.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-axypetpro-multirack.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-bottle-top-dispenser.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-cell-counter/organoid-counting-software-for-the-corning-cell-counter.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-lambda-elitetouch-pipettors.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-stripettor-pro.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/corning-bottles/pet-media-bottles.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/cryogenic-storage.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/cryogenic-storage/cryogenic-vials.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/sample-cooling-systems.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/genomics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/genomics/automation-tips.html": [
          "body > main > div.page > div > div:nth-child(5) > div.producttilesimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/centrifuge-tubes.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/liquid-handling-equipment.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories/axygen-hybridrack-pipet-tips.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories/axygen-lts-compatible-pipet-tips.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories/axygen-maxrecovery-plus-technology.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipets.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10) > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/3d-clear-tissue-clearing-reagent.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/corning-msculture-max-media.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/corning-powdered-media.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/custom-media-sterile-solutions.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/media.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/sera.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microbiology.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/assay-surfaces.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/cell-based-assay-microplates.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/elisa-microplates.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/elplasia-plates.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/spheroid-microplates.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/permeable-support-systems.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/transwell-guidelines.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > div > div > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/transwell-snapwell-netwell-falcon-permeable-supports.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ECMs-and-biologically-coated-surfaces.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/collagens.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ecm-mimetic.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/enhanced-tissue-culture-surfaces.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix-3d-plates.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix-for-organoids.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(11) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.storySnippetCards.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix/corning-matrigel-matrix-and-collagen-availability-update.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storySnippetCards.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/primaria.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/synthegel-synthetic-hydrogel-matrix-kits.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/u-shaped-flask.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/customer-service.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/services.html": [
          "body > main > div.page > div > div:nth-child(5) > div.producttilesimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/services/oem-services.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ]
      }
    },
    {
      "name": "columns-form",
      "instances": [
        "div.inline-headingdesc > div.marketo__content"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/ascent-fbr-system/ascent-100-request-more-info.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/ascent-fbr-system/ascent-demo-form.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/e-book-download-improving-scale-up-efficiency-form.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/poster-video-overcoming-challenges-rapid-stem-cell-expansion-form.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/webinar-revolutionizing-acellular-therapies-corning-hyper-technologies.html": [
          "#post-submission > div.inline-headingdesc > div"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/ascent-fbr-system/ascent-feedback.html": [
          "#post-submission > div.inline-headingdesc > div > div > div > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_18-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_18-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_18-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_2e-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_2e-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_2e-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/hyperstack-platform.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_3e-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_3e-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_3e-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/microcarriers.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_2e-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_2e-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_2e-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/single-use-technology.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_b1-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_b1-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_b1-3",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/agitation-equipment.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/constant-temp-equipment.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item",
          "#rtp-storysnippetcards5e-par-storysnippetcards_52-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_52-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_52-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-cell-counter/organoid-counting-software-for-the-corning-cell-counter.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_e1-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_e1-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_e1-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-stripettor-pro.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_75-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_75-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_75-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/filtration.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_ad-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_ad-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_ad-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/corning-bottles.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_7f-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_7f-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_7f-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/corning-bottles/pet-media-bottles.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/cryogenic-storage.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_65-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_65-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_65-3",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/cryogenic-storage/cryogenic-vials.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_49-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_49-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_49-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/sample-cooling-systems.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_bf-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_bf-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_bf-3",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/genomics.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_c4-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_c4-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_c4-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/centrifuge-tubes.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_74-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_74-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_74-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/liquid-handling-equipment.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories/axygen-hybridrack-pipet-tips.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipets.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_8f-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_8f-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_8f-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/3d-clear-tissue-clearing-reagent.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/corning-powdered-media.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_61-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_61-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_61-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_ca-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_ca-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_ca-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/custom-media-sterile-solutions.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_3d-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_3d-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_3d-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/high-quality-water.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_ea-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_ea-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_ea-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_1b-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_1b-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_1b-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_f5-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_f5-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_f5-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_1a-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_1a-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_1a-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/media.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_96-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_96-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_96-3",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/sera.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_f7-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_f7-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_f7-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/supplements-and-reagents.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_41-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_41-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_41-3",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_3e-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_3e-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_3e-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_eb-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_eb-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_eb-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/dna-bind-surface.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_b3-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_b3-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_b3-3",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/high-binding-surface.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_b3-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_b3-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_b3-3",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/medium-binding-surface.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_b3-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_b3-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_b3-3",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/non-binding-surface.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_b3-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_b3-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_b3-3",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/stripwell-strips-and-microplates.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_23-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_23-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_23-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_f1-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_f1-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_f1-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/fluoro-blok.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_37-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_37-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_37-3",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/permeable-support-systems.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/transwell-snapwell-netwell-falcon-permeable-supports.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_1b-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_1b-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_1b-3",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/products-available-for-covid-19-test-kits/contact-form.html": [
          "#post-submission > div.inline-headingdesc > div > div > div > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ECMs-and-biologically-coated-surfaces.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/cell-bind.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ecm-mimetic.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/enhanced-tissue-culture-surfaces.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_66-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_66-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_66-3",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/fibronectin.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/laminin.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix-3d-plates.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_c0-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_c0-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_c0-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_90-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_90-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_90-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/primaria.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_89-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_89-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_89-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/purecoat-amine-carboxyl.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_bb-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_bb-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_bb-3",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/purecoat-ecm-mimetic.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/rlaminin.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/synthegel-synthetic-hydrogel-matrix-kits.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/synthemax-vitronectin-substrate.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.wrapper > div.featured.second-item",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ultra-low-attachment-surface.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/services/oem-services.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_7c-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_7c-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_7c-3"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/cellcube-culture-system/demo-form.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/elplasia-plates/sample-request-form.html": [
          "body > main > div.page > div > div:nth-child(5)"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/corning-erlenmeyer-shake-flasks.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_ed4c-1 > div.table-container > div > table"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/single-use-technology.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_6a54-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-cell-culture-flasks.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_dc33-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_e0b0-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/genomics/automation-tips.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_5e0d-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/genomics/automation-tips/robotic-tips-campaign.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_ab79-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/custom-media-sterile-solutions.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table > div > section > div > div > div > table"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/sera/fetal-bovine-serum/premium-fetal-bovine-serum-aus-nz.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_2902-1 > div.table-container > div > table"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_f457-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/assay-surfaces.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_35be-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/axygen-pcr-microplates.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_3fd3-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/dna-bind-surface.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/high-binding-surface.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/medium-binding-surface.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/non-binding-surface.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/elisa-microplates.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_b3d3-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/elplasia-plates.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_6ec8-1 > div.table-container > div > table"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/falcon-384-well-microplates.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_12fe-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/falcon-96wfbB-microplates.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_6019-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/stripwell-strips-and-microplates.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_e96-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/fluoro-blok.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/permeable-support-systems.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_f6e3-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/select-insert.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_8f7c-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_d412-1 > div.table-container > div > table"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/transwell-guidelines.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_9958-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_e685-1 > div.table-container",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/transwell-snapwell-netwell-falcon-permeable-supports.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > div",
          "#rtp-storysnippettabbed5c-par-tabbed_8e15-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/products-available-for-covid-19-test-kits.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_4022-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_5d6a-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_5228-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_e478-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/cell-bind.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/collagens.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_6d60-1 > div.table-container > div > table"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ecm-mimetic.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_43d-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/fibronectin.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/laminin.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix/corning-matrigel-matrix-and-collagen-availability-update.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_def9-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/primaria.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/purecoat-amine-carboxyl.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/rlaminin.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ultra-low-attachment-surface.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/life-sciences-supply-update/product-lead-times.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_2f98-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_8d9c-1 > div.table-container > div > table",
          "#rtp-storysnippettabbed5c-par-tabbed_6f6d-1 > div.table-container > div > table"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/return-repair-policies.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_f9d7-1 > div.table-container"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/hyperflask.html": [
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
        "https://www.corning.com/worldwide/en/products/life-sciences/products/filtration.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/cryogenic-storage.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/sample-cooling-systems.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/cell-bind.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/fibronectin.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/laminin.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/purecoat-amine-carboxyl.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/purecoat-ecm-mimetic.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ultra-low-attachment-surface.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/services.html": [
          "body > main > div.page > div > div:nth-child(2)"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/elisa-microplates.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/equipment-repair/poland-equipment-forms-pipets.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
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
        "columns-form",
        "callout",
        "form",
        "table-data",
        "columns-promo",
        "carousel-hero",
        "columns-text"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/products/life-sciences/products.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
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
      "div.cards__container.cards--loaded > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__container.cards--loaded > div:nth-child(2) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube",
      "div.storysnippetmultimed_1648259496.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed_1648259496.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed_1648259496.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed_1648259496.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed_1648259496.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed_1648259496.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed_1648259496.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed_1648259496.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed_1648259496.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed_1648259496.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed_1648259496.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed_1648259496.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed_1648259496.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed_1648259496.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed_1648259496.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed_1648259496.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(16) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(9) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/ascent-fbr-system/ascent-100-request-more-info.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/ascent-fbr-system/ascent-demo-form.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/cellcube-culture-system.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.video.video--brightcove",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/cellcube-culture-system/demo-form.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/closed-system-solutions.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/corning-erlenmeyer-shake-flasks.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.container.single-tab > div:nth-child(2) > div:nth-child(1)",
      "div.cards__container.cards--loaded > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__container.cards--loaded > div:nth-child(2) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/custom-assembly.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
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
      "div.media__wrapper > div:nth-child(2) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_18-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_18-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_18-3 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_2e-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_2e-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/hyperflask.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_66-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_66-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_66-3 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_e2-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_e2-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/hyperstack-platform.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_3e-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_3e-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/hyper-platforms/webinar-revolutionizing-acellular-therapies-corning-hyper-technologies.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/microcarriers.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_2e-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_2e-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/bioprocess/single-use-technology.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_b1-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_b1-1 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(11) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(11) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(11) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(11) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(11) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(11) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(11) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(11) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(11) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(11) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(11) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(11) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(11) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(11) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-cell-culture-flasks.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-elplasia-12k-flask.html": [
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
      "div.item-image.video-modal-launch-wrapper",
      "div.cards__container.cards--loaded > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__container.cards--loaded > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-elplasia-12k-open-well-plate.html": [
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
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/cell-Culture/corning-elplasia-technology.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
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
      "div.cards__background--.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__background--.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__background--.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__background--.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__background--.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/elplasia-48k.html": [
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
      "div.item-image.video-modal-launch-wrapper",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.cards__container.cards--loaded > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__container.cards--loaded > div:nth-child(2) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__container.cards--loaded > div:nth-child(2) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__container.cards--loaded > div:nth-child(2) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/agitation-equipment.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/centrifuges.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/constant-temp-equipment.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_52-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_52-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-axypetpro-multirack.html": [
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-bottle-top-dispenser.html": [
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
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-cell-counter/organoid-counting-software-for-the-corning-cell-counter.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_e1-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_e1-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-lambda-elitetouch-pipettors.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-stripettor-pro.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container",
      "div.video.video--youtube",
      "#rtp-storysnippetcards5e-par-storysnippetcards_75-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_75-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/filtration.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cards__container.cards--loaded > div:nth-child(2) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube",
      "#rtp-storysnippetcards5e-par-storysnippetcards_ad-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_ad-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/filtration/vacuum-filters.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware.html": [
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
      "div.cards__background--.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__background--.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__background--.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__background--.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__background--.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__background--.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__background--.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__background--.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(16) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/corning-bottles.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.container.single-tab > div:nth-child(2) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_7f-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_7f-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/corning-bottles/pet-media-bottles.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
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
    "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/cryogenic-storage.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_65-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_65-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.ui-dialog.ui-corner-all"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/cryogenic-storage/cryogenic-vials.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_49-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_49-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_49-3 > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/general-labware/sample-cooling-systems.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_bf-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_bf-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/genomics.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.video.video--youtube",
      "#rtp-storysnippetcards5e-par-storysnippetcards_c4-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_c4-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/genomics/automation-tips.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/genomics/automation-tips/robotic-tips-campaign.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/glassware.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cards__background--.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__background--.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__background--.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__background--none.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/lab-essentials.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling.html": [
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
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(16) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(17) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/centrifuge-tubes.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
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
      "#rtp-storysnippetcards5e-par-storysnippetcards_74-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_74-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/liquid-handling-equipment.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories.html": [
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
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories/axygen-hybridrack-pipet-tips.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.modal-content",
      "div.threesixty-modal-container",
      "div.video.video--youtube"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories/axygen-lts-compatible-pipet-tips.html": [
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
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipet-tips-and-accessories/axygen-maxrecovery-plus-technology.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/liquid-handling/pipets.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_8f-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_8f-1 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.cards__container.cards--loaded > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__container.cards--loaded > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents.html": [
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
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/3d-clear-tissue-clearing-reagent.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/corning-msculture-max-media.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/corning-powdered-media.html": [
      "#rtp-storysnippetcards5e-par-storysnippetcards_61-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_61-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_61-3 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_ca-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_ca-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/custom-media-sterile-solutions.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_3d-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_3d-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/high-quality-water.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_ea-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_ea-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_ea-3 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_1b-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_1b-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_1b-3 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_f5-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_f5-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_f5-3 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_1a-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_1a-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/media.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_96-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_96-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/sera.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_f7-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_f7-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/sera/fetal-bovine-serum.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/sera/fetal-bovine-serum/premium-fetal-bovine-serum-aus-nz.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/media-sera-reagents/supplements-and-reagents.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_41-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_41-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microbiology.html": [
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
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates.html": [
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
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_3e-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_3e-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/assay-surfaces.html": [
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
      "div.container.single-tab > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/axygen-pcr-microplates.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_eb-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_eb-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/dna-bind-surface.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.container.single-tab > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_b3-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_b3-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/high-binding-surface.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.container.single-tab > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_b3-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_b3-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/medium-binding-surface.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.container.single-tab > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_b3-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_b3-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/biochemical-assay-microplates/non-binding-surface.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.container.single-tab > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_b3-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_b3-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/cell-based-assay-microplates.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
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
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/elisa-microplates.html": [
      "div.container.single-tab > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube",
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
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/elplasia-plates.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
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
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/elplasia-plates/sample-request-form.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/falcon-384-well-microplates.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/falcon-96wfbB-microplates.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/spheroid-microplates.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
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
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/stripwell-strips-and-microplates.html": [
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_23-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_23-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_f1-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_f1-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_f1-3 > div:nth-child(1) > div:nth-child(1)",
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
      "div.video.video--youtube",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/fluoro-blok.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_37-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_37-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/permeable-support-systems.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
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
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/select-insert.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.container.single-tab > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/transwell-guidelines.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container",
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
      "div.storysnippetmultimed.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(16) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(17) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.storysnippetmultimed.storysnippetmultimediacarousel > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(18) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/permeable-supports/transwell-snapwell-netwell-falcon-permeable-supports.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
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
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(16) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(17) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(18) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_1b-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_1b-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/products-available-for-covid-19-test-kits.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube",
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
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ECMs-and-biologically-coated-surfaces.html": [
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
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/cell-bind.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.container.single-tab > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/collagens.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ecm-mimetic.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.container.single-tab > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/enhanced-tissue-culture-surfaces.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_66-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_66-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_66-3 > div:nth-child(1) > div:nth-child(1)",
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
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/fibronectin.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/laminin.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix-3d-plates.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_c0-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_c0-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_c0-3 > div:nth-child(1) > div:nth-child(1)",
      "div.video.video--youtube",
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
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_90-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_90-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix-for-organoids.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.container.single-tab > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(11) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(11) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(11) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(11) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_68-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_68-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/matrigel-matrix/corning-matrigel-matrix-and-collagen-availability-update.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--brightcove",
      "#rtp-storysnippetcards5e-par-storysnippetcards_7e-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_7e-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/primaria.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_89-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_89-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/purecoat-amine-carboxyl.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.container.single-tab > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_bb-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_bb-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/purecoat-ecm-mimetic.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.container.single-tab > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/rlaminin.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/synthegel-synthetic-hydrogel-matrix-kits.html": [
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/synthemax-vitronectin-substrate.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/surfaces/ultra-low-attachment-surface.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.container.single-tab > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/u-shaped-flask.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container",
      "div.cards__container.cards--loaded > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resource-library/report-an-issue.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/customer-service.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/customer-service/vendor-information-for-ordering.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/equipment-repair/poland-equipment-forms-pipets.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/life-sciences-supply-update.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/life-sciences-supply-update/product-lead-times.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/privacy-notice.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/return-repair-policies.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/services.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/services/oem-services.html": [
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(16) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_7c-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_7c-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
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
  'columns-form': columnsFormParser,
  'callout': calloutParser,
  'form': formParser,
  'table-data': tableDataParser,
  'columns-promo': columnsPromoParser,
  'carousel-hero': carouselHeroParser,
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
