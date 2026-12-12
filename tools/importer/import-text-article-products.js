/* eslint-disable */
/* global WebImporter */

import heroBannerParser from './parsers/hero-banner.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import tableDataParser from './parsers/table-data.js';
import carouselHeroParser from './parsers/carousel-hero.js';
import columnsTextParser from './parsers/columns-text.js';
import embedVideoParser from './parsers/embed-video.js';
import cardsTileParser from './parsers/cards-tile.js';
import formParser from './parsers/form.js';
import videoNativeParser from './parsers/video-native.js';
import tabsContentParser from './parsers/tabs-content.js';
import columnsMediaParser from './parsers/columns-media.js';
import calloutParser from './parsers/callout.js';
import newsListControlsParser from './parsers/news-list-controls.js';
import cardsNewsParser from './parsers/cards-news.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "text-article-products",
  "urls": [
    "https://www.corning.com/worldwide/en/products/advanced-optics/capabilities/assembly-and-test.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/capabilities/design-methodology.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/capabilities/in-process-optical-testing.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/capabilities/material-forming.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/capabilities/mechanical-fabrication.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/faq-canton.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/faq.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/news-events/news-and-media-legacy/corning-celebrates-50th-anniversary-of-moon-landing.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/4jet-acquires-corning-laser-technologies-gmbh.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/3d-incites0.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/advanced-packaging-carriers-release.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/corning-s-glass-carriers-significantly-reduce-warp-during-advanc.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/pgs-and-sch-electronics-news-release.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/custom-optical-components.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/diamond-turned-optics.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/eoir-systems.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/opto-mechanical-assemblies.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/remote-sensing.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/analytic-instruments/analytic-instrument-distributors.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/analytic-instruments/metrology-instruments/tropel-flatmaster-msp-system.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/analytic-instruments/metrology-instruments/tropel-flatmaster-saw-system.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/analytic-instruments/metrology-instruments/tropel-flatmaster-systems.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/analytic-instruments/metrology-instruments/tropel-ultraflat-system.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/analytic-instruments/metrology-instruments/tropel-wafer-analysis-systems.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/Applications.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series/varioptic-C-C-39N0-A1-120.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series/varioptic-C-C-39N0-A1-160.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-h-series.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-h-series/varioptic-C-H-16F0-036.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-026.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-033.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-036.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-038.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-047.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-075.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-096.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-39N0-158.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-t-series.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-t-series/varioptic-C-T-39N0-A1-005.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-t-series/varioptic-C-T-39N0-A1-010.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/corning-varioptic-lenses-distributors.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/improving-machine-vision-with-fluid-lens-technology.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/microscope-auto-focus-module-c-series.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/resources.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/resources/white-paper-3d-reconstruction.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/resources/white-paper-iris-recognition.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/resources/white-paper-microscopy.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/support_documents.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-16F-31.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-25H-33.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-25H-D0-33.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-39N-A1-35.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-58N-37.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-development-kits.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-development-kits/varioptic-development-kits.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-lenses-improve-image-applications.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-technology.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-technology/Electrowetting.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-technology/Lens_driving.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-technology/Multi-electrodes.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-technology/bare_lens.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-terms-conditions.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/capabilities.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/custom-optical-components.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/custom-solutions.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/eoir-systems.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/inspection-optics.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/ir-crystal-optics-components.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/opto-mechanical-assemblies.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/precision-inspection-optics-contact-us.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/resources.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/tropel-ucat-panther.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/tropel-ucat-uv-micro-objectives.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/remote-sensing.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/capabilities.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/directed-energy-windows.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/fluoride-crystal-optics.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/high-purity-fused-silica.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/ir-crystal-optics-components.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/opto-mechanical-assemblies.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/semiconductor-contact-us.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/semiconductor-materials-laser-optics-resources.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/ultra-low-expansion-glass.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber/light-diffusing-fiber2/distributors.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber/light-diffusing-fiber2/fibrance-light-diffusing-fiber-resources.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber/polarcor-glass-polarizers.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/IndustrialGlassProducts.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/capabilities.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/glass-ceramics.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/glass-ceramics/corning-glass-ceramics.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/glass-ceramics/corning-pyroceram.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/glass-ceramics/macor.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/grand-opening.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/how-to-buy.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/CorningClear15.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/Corningclear15distributors1.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/corning-manufacturing-techniques.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/glossary.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/high-index-glass-blanks.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/high-index-lenses.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/high-resistance-glass-for-molds.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/photochromism.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/polar-coat.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/sunglass.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/technical-literature.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics/lumiclean.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics/molded-optical-components.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics/optical-coatings.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics/optical-lenses.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics/rigid-and-flexible-optical-fiber.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/CorningMedXLT.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/Design-by-Sovis.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/Services.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/corning-Blanks-for-Radiation-Protection-Glasses.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/corning-med-x-glass.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/resources.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/spectral-sensing.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/spectral-sensing/resources.html",
    "https://www.corning.com/worldwide/en/products/display-glass/how-it-works.html",
    "https://www.corning.com/worldwide/en/products/display-glass/news/media-contacts.html",
    "https://www.corning.com/worldwide/en/products/display-glass/news/news-releases.html",
    "https://www.corning.com/worldwide/en/products/display-glass/products/corning-lotus-nxt-glass.html",
    "https://www.corning.com/worldwide/en/products/display-glass/products/eagle-xg-slim.html"
  ],
  "description": "Product-section article: title band and breadcrumb, then long-form body copy, no hero image",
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
        "https://www.corning.com/worldwide/en/products/advanced-optics/capabilities/design-methodology.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/capabilities/material-forming.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/remote-sensing.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/analytic-instruments/metrology-instruments/tropel-wafer-analysis-systems.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series/varioptic-C-C-39N0-A1-120.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series/varioptic-C-C-39N0-A1-160.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-h-series.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-h-series/varioptic-C-H-16F0-036.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-026.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-033.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-036.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-038.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-047.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-075.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-096.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-39N0-158.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-t-series.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-t-series/varioptic-C-T-39N0-A1-005.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-t-series/varioptic-C-T-39N0-A1-010.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/microscope-auto-focus-module-c-series.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/resources/white-paper-3d-reconstruction.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/resources/white-paper-iris-recognition.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/resources/white-paper-microscopy.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-16F-31.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-25H-33.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-25H-D0-33.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-39N-A1-35.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-development-kits.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-development-kits/varioptic-development-kits.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-terms-conditions.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/custom-solutions.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/tropel-ucat-panther.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/high-purity-fused-silica.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/ultra-low-expansion-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber/polarcor-glass-polarizers.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/IndustrialGlassProducts.html": [
          "body > main > div.page > div > div:nth-child(2) > div.par.iparys_inherited"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/capabilities.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/high-index-glass-blanks.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics/lumiclean.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics/molded-optical-components.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics/optical-coatings.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics/optical-lenses.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics/rigid-and-flexible-optical-fiber.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/resources.html": [
          "body > main > div.page > div > div:nth-child(2) > div.par.iparys_inherited"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/spectral-sensing.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/spectral-sensing/resources.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/products/corning-lotus-nxt-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/products/eagle-xg-slim.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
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
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/remote-sensing.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-technology/Multi-electrodes.html": [
          "body > main > div.page > div > div:nth-child(5) > div.multicolumnLayout.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/remote-sensing.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.producttilesimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/spectral-sensing.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/spectral-sensing/resources.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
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
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/opto-mechanical-assemblies.html": [
          "#rtp-story3a-par-story_9e5e > article > div"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series/varioptic-C-C-39N0-A1-120.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series/varioptic-C-C-39N0-A1-160.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-h-series/varioptic-C-H-16F0-036.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-026.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-033.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-036.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-038.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-047.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-075.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-096.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-39N0-158.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-t-series/varioptic-C-T-39N0-A1-005.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-t-series/varioptic-C-T-39N0-A1-010.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/microscope-auto-focus-module-c-series.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-16F-31.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-25H-33.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-25H-D0-33.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-39N-A1-35.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-58N-37.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-technology/Lens_driving.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/capabilities.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_f517-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_8730-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/sunglass.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_bd17-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_2739-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_dc0b-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/corning-med-x-glass.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_9090-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_7cac-1 > div.table-container"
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
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/remote-sensing.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/spectral-sensing.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/spectral-sensing/resources.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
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
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/analytic-instruments/metrology-instruments/tropel-flatmaster-msp-system.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/analytic-instruments/metrology-instruments/tropel-wafer-analysis-systems.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series/varioptic-C-C-39N0-A1-120.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series/varioptic-C-C-39N0-A1-160.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-h-series/varioptic-C-H-16F0-036.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-036.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-047.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-075.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-096.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-39N0-158.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/corning-varioptic-lenses-distributors.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-16F-31.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-25H-33.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-25H-D0-33.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-39N-A1-35.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-58N-37.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-technology.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-technology/Electrowetting.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/ultra-low-expansion-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/Corningclear15distributors1.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/glossary.html": [
          "body > main > div.page > div > div:nth-child(5) > div > div:nth-child(1) > div > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/sunglass.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > div > section > div > div.document-row",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/corning-Blanks-for-Radiation-Protection-Glasses.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/resources.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > div > div > div > section > div > div.document-row"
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
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/analytic-instruments/metrology-instruments/tropel-wafer-analysis-systems.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-technology/Lens_driving.html": [
          "body > main > div.page > div > div:nth-child(5) > div.video.baseComponent"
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
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/Applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/glass-ceramics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.producttilesexpanding.baseComponent > section > div.item-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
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
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/resources.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)"
        ]
      }
    },
    {
      "name": "video-native",
      "instances": [],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-technology/Multi-electrodes.html": [
          "body > main > div.page > div > div:nth-child(5) > div.video.baseComponent"
        ]
      }
    },
    {
      "name": "tabs-content",
      "instances": [
        "div.tabs.story > nav"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/eoir-systems.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/tropel-ucat-uv-micro-objectives.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/high-purity-fused-silica.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/ultra-low-expansion-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/glass-ceramics/macor.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics/rigid-and-flexible-optical-fiber.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/CorningMedXLT.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/Design-by-Sovis.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/corning-Blanks-for-Radiation-Protection-Glasses.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/how-it-works.html": [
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
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/eoir-systems.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/tropel-ucat-uv-micro-objectives.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/high-purity-fused-silica.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/ultra-low-expansion-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/glass-ceramics/macor.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics/rigid-and-flexible-optical-fiber.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/CorningMedXLT.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/Design-by-Sovis.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/corning-Blanks-for-Radiation-Protection-Glasses.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/how-it-works.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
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
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/glass-ceramics/corning-glass-ceramics.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_39-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_39-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_39-3"
        ]
      }
    },
    {
      "name": "news-list-controls",
      "instances": [
        "div.col-sm-12 > section.search-news",
        "div.col-sm-12 > section.horizontal_group",
        "div.cmp-article-list__pagination-pages"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/display-glass/news/news-releases.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div:nth-child(1) > section.search-news",
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div:nth-child(1) > section.horizontal_group"
        ]
      }
    },
    {
      "name": "cards-news",
      "instances": [
        "div.container > div.story-wrapper:has(> div.featured)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/display-glass/products/corning-lotus-nxt-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storySnippetMultiTile.baseComponent > div > section > div > div.story-wrapper"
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
        "table-data",
        "carousel-hero",
        "columns-text",
        "embed-video",
        "cards-tile",
        "form",
        "video-native",
        "tabs-content",
        "columns-media",
        "callout",
        "news-list-controls",
        "cards-news"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/products/advanced-optics/capabilities/assembly-and-test.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/capabilities/in-process-optical-testing.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/capabilities/mechanical-fabrication.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/faq-canton.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/faq.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/news-events/news-and-media-legacy/corning-celebrates-50th-anniversary-of-moon-landing.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/advanced-packaging-carriers-release.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/corning-s-glass-carriers-significantly-reduce-warp-during-advanc.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/custom-optical-components.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/diamond-turned-optics.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/eoir-systems.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/opto-mechanical-assemblies.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/remote-sensing.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/analytic-instruments/metrology-instruments/tropel-flatmaster-msp-system.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/analytic-instruments/metrology-instruments/tropel-flatmaster-saw-system.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/analytic-instruments/metrology-instruments/tropel-flatmaster-systems.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/analytic-instruments/metrology-instruments/tropel-ultraflat-system.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/analytic-instruments/metrology-instruments/tropel-wafer-analysis-systems.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/Applications.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-h-series.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-h-series/varioptic-C-H-16F0-036.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-038.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-047.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-25H0-075.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-t-series.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-t-series/varioptic-C-T-39N0-A1-005.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/corning-varioptic-lenses-distributors.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/microscope-auto-focus-module-c-series.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/resources.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-25H-D0-33.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-39N-A1-35.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-A-PE-series/A-PE-58N-37.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-development-kits.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-lenses-improve-image-applications.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-technology.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-technology/Lens_driving.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/capabilities.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/eoir-systems.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/precision-inspection-optics-contact-us.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics/tropel-ucat-uv-micro-objectives.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/remote-sensing.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/capabilities.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/directed-energy-windows.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/high-purity-fused-silica.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/ir-crystal-optics-components.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/opto-mechanical-assemblies.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/ultra-low-expansion-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber/polarcor-glass-polarizers.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/capabilities.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/glass-ceramics.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/glass-ceramics/corning-glass-ceramics.html": [
      "#rtp-storysnippetcards5e-par-storysnippetcards_39-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_39-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/glass-ceramics/corning-pyroceram.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/glass-ceramics/macor.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/grand-opening.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/CorningClear15.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/glossary.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/high-index-glass-blanks.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/high-index-lenses.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/high-resistance-glass-for-molds.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/polar-coat.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/sunglass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics/lumiclean.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics/molded-optical-components.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics/optical-coatings.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics/optical-lenses.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/optics/rigid-and-flexible-optical-fiber.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/CorningMedXLT.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/Design-by-Sovis.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/Services.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/corning-Blanks-for-Radiation-Protection-Glasses.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/corning-med-x-glass.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/spectral-sensing.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/spectral-sensing/resources.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/how-it-works.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/news/media-contacts.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/news/news-releases.html": [
      "#news-loader",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  }
};

const parsers = {
  'hero-banner': heroBannerParser,
  'cards-teaser': cardsTeaserParser,
  'table-data': tableDataParser,
  'carousel-hero': carouselHeroParser,
  'columns-text': columnsTextParser,
  'embed-video': embedVideoParser,
  'cards-tile': cardsTileParser,
  'form': formParser,
  'video-native': videoNativeParser,
  'tabs-content': tabsContentParser,
  'columns-media': columnsMediaParser,
  'callout': calloutParser,
  'news-list-controls': newsListControlsParser,
  'cards-news': cardsNewsParser,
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
