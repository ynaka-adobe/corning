/* eslint-disable */
/* global WebImporter */

import heroBannerParser from './parsers/hero-banner.js';
import cardsHorizontalParser from './parsers/cards-horizontal.js';
import cardsTileParser from './parsers/cards-tile.js';
import columnsMediaParser from './parsers/columns-media.js';
import columnsTextParser from './parsers/columns-text.js';
import embedVideoParser from './parsers/embed-video.js';
import calloutParser from './parsers/callout.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "content-page-hero-life-sciences-stories-stories-the-cutting-edge",
  "urls": [
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/3d-bioprinting-revolutionizes-tissue-engineering.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/3d-cell-culture-applications-and-bioprinting-will-change-how-we-research-cancers.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/3d-cell-culture-could-drive-the-fight-against-infectious-diseases.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/3d-cell-culture-from-academia-to-big-pharma.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/3d-cell-culture-promises-tissue-model-success-for-drug-screening.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/3d-models-in-drug-discovery-transform-advanced-therapeutics.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/7-fast-facts-about-pyrex-lab-glass.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/a-3d-cell-culture-primer-freezing-culturing-and-measuring-organoids.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/a-guide-to-synthetic-hydrogels-for-3d-cell-culture.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/a-novel-approach-to-type-1-diabetes-treatment.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/advancements-in-precision-medicine-the-crucial-role-of-3d-cell-culture.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/advances-in-3d-cell-culture-for-high-throughput-drug-screening.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/best-practices-for-3d-cell-imaging.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/bringing-3d-organoid-models-into-a-high-throughput-environment.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/cancer-treatment-and-other-therapies-impacted-by-stem-cell-source.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/cat-t-cells-immunotherapy-and-3d-models-are-paving-the-way-in-cancer-research.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/cellular-scaffolding-and-modern-tissue-engineering.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/coatings-for-bioreactor-scale-up-vs-other-stem-cell-production-systems.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/cornings-axygen-microtube-shaker-marries-uniformity-and-compaction.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/cryopreservation-in-stem-cell-therapy.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/cut-the-supply-chain-plastic-footprint-with-innovation-and-inten.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/digital-transformation-with-new-laboratory-technology.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/disruptive-technologies-in-life-sciences-personalized-medicines.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/dynamic-cell-cultures--organoids-and-spheroids-in-suspension.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/fast-moving-trends-in-drug-discovery.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/gene-therapies-from-research-to-reality.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/harnessing-next-generation-cell-culture-methods-in-the-fight-against-cancer.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/harvard-researcher-tackles-the-big-question-in-cancer-research-drug-resistance.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/high-yield-msc-expansion-at-the-forefront-of-cell-therapy-advancement.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/how-cdmos-have-become-emerging-technology-influencers.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/how-collaborative-r-d-delivered-revolutionary-adherent-culture-scale-up-technology.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/identifying-tumor-specific-cancer-treatments-using-patient-derived-tumor-organoids.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/in-house-vs-cdmo-cell-therapy-development-which-is-right-for-your-lab.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/integrating-next-generation-sequencing-into-drug-discovery.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/new-corning-solution-streamlines-3d-cell-culture-analysis.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/optimising-vaccine-production-through-customisation.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/organoid-and-organ-regeneration-cracking-the-code.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/organoid-library-development-testing-patient-sensitivity-to-potential-cancer-therapies.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/ottawa-researchers-conduct-first-clinical-trial-using-stem-cell-therapy-to-treat-septic-shock.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/overcoming-bioprocessing-bottlenecks-by-combining-adherent-and-suspension-systems.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/patient-derived-organoids-are-pioneering-personalized-treatment-strategies.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/producing-msc-derived-cell-therapies-workflows-technologies-and-case-studies.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/prostate-cancer-researchers-use-organoids-to-identify-critical-risk-factors.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/ramping-up-drug-vaccine-and-infectivity-testing-with-airway-organoids.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/scale-up-spheroid-production-FibroBiologics-path-to-clinical-scale.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/scale-up-technology-for-aav-production.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/scaling-msc-therapies-overcoming-risks-and-barriers.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/scaling-up-with-spheroids.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/spheroids-organoids-replacing-standard-cultures-for-cell-based-assays.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/supporting-a-maturing-modality.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/the-3d-cell-culture-market-is-set-for-rapid-sustained-growth.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/the-benefits-of-coatings-for-bioproduction-stem-cells-and-coatings.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/the-future-of-joint-replacement-is-tissue-engineering.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/the-growing-role-of-mscs-in-regenerative-medicine.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/tissue-engineering-the-latest-3d-cellular-models-for-respiratory-drug-development.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/transfection-best-practices-for-aav-gene-therapy-programs.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/ultra-high-throughput-screening-uhts-how-scientists-at-scripps-research-target-global-medical-breakthroughs.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/using-a-fixed-bed-reactor-system-for-expansion-of-human-embryonic-stem-cells.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/using-organoids-for-disease-modeling.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/using-organoids-in-the-study-of-infectious-diseases.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/viral-vector-manufacturing-and-cell-harvesting-from-a-single-bio.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/what-are-mscs-and-how-are-they-used.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/what-makes-a-3d-cell-culture-model-truly-nams-ready.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/what-to-know-about-crispr-screens-and-bulk-spheroid-production.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/why-are-msc-evs-important-and-how-can-you-scale-up.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/why-hub-organoids-are-key-to-advancing-personalized-cancer-therapies.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/why-we-should-be-interested-in-human-tissue-chips.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/corning-history-echoes-of-life-science-innovations-trailblazers.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/cornings-first-my-green-lab-act-label-certified-lab-product.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/making-lab-waste-disposal-sustainable-through-collaboration.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/making-strides-toward-a-sustainable-life-sciences-industry.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/measuring-sustainability-in-the-lab-a-lab-managers-guide.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/meet-the-sustainability-innovators-at-corning.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/overcoming-barriers-to-cellular-immunotherapy-manufacturing.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/sustainable-innovations-in-manual-and-automated-liquid-handling.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/sustainable-solutions-for-labs-offer-a-greener-choice.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/the-tumor-microenvironment-and-advances-in-spheroid-tumor-studies.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career/exploring-a-career-in-oncology-research.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career/exploring-the-field-application-scientist-career.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career/how-life-science-apprenticeships-can-launch-new-careers-in-biote.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career/international-day-of-women-and-girls-in-science.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career/life-in-academia-becoming-a-post-doc-researcher.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career/pursuing-research-and-development-in-pharma-scientist-spotlight.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career/q-a-creating-opportunities-for-women-in-stem.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career/so-you-want-to-be-a-lab-manager.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/the-corning-advantage.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/videos/customer-support-videos.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/videos/precision-medicine-video-gallery.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/videos/rise-of-organoids-and-spheroids-video-gallery.html"
  ],
  "description": "Life Sciences story and video page that opens with a title banner over a photo, then mixed block sections (section products/life-sciences/resources/stories/the-cutting-edge..products/life-sciences/resources/stories/your-career..products/life-sciences/resources/videos)",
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/3d-bioprinting-revolutionizes-tissue-engineering.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/3d-cell-culture-applications-and-bioprinting-will-change-how-we-research-cancers.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/3d-cell-culture-could-drive-the-fight-against-infectious-diseases.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/3d-cell-culture-from-academia-to-big-pharma.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/3d-cell-culture-promises-tissue-model-success-for-drug-screening.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/3d-models-in-drug-discovery-transform-advanced-therapeutics.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/7-fast-facts-about-pyrex-lab-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/a-3d-cell-culture-primer-freezing-culturing-and-measuring-organoids.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/a-guide-to-synthetic-hydrogels-for-3d-cell-culture.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/a-novel-approach-to-type-1-diabetes-treatment.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/advancements-in-precision-medicine-the-crucial-role-of-3d-cell-culture.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/advances-in-3d-cell-culture-for-high-throughput-drug-screening.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/best-practices-for-3d-cell-imaging.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/bringing-3d-organoid-models-into-a-high-throughput-environment.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/cancer-treatment-and-other-therapies-impacted-by-stem-cell-source.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/cat-t-cells-immunotherapy-and-3d-models-are-paving-the-way-in-cancer-research.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/cellular-scaffolding-and-modern-tissue-engineering.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/coatings-for-bioreactor-scale-up-vs-other-stem-cell-production-systems.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/cornings-axygen-microtube-shaker-marries-uniformity-and-compaction.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/cryopreservation-in-stem-cell-therapy.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/cut-the-supply-chain-plastic-footprint-with-innovation-and-inten.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/digital-transformation-with-new-laboratory-technology.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/disruptive-technologies-in-life-sciences-personalized-medicines.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/dynamic-cell-cultures--organoids-and-spheroids-in-suspension.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/fast-moving-trends-in-drug-discovery.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/gene-therapies-from-research-to-reality.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/harnessing-next-generation-cell-culture-methods-in-the-fight-against-cancer.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/harvard-researcher-tackles-the-big-question-in-cancer-research-drug-resistance.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/high-yield-msc-expansion-at-the-forefront-of-cell-therapy-advancement.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/how-cdmos-have-become-emerging-technology-influencers.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/how-collaborative-r-d-delivered-revolutionary-adherent-culture-scale-up-technology.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/identifying-tumor-specific-cancer-treatments-using-patient-derived-tumor-organoids.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/in-house-vs-cdmo-cell-therapy-development-which-is-right-for-your-lab.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/integrating-next-generation-sequencing-into-drug-discovery.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/new-corning-solution-streamlines-3d-cell-culture-analysis.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/optimising-vaccine-production-through-customisation.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/organoid-and-organ-regeneration-cracking-the-code.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/organoid-library-development-testing-patient-sensitivity-to-potential-cancer-therapies.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/ottawa-researchers-conduct-first-clinical-trial-using-stem-cell-therapy-to-treat-septic-shock.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/overcoming-bioprocessing-bottlenecks-by-combining-adherent-and-suspension-systems.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/patient-derived-organoids-are-pioneering-personalized-treatment-strategies.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/producing-msc-derived-cell-therapies-workflows-technologies-and-case-studies.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/prostate-cancer-researchers-use-organoids-to-identify-critical-risk-factors.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/ramping-up-drug-vaccine-and-infectivity-testing-with-airway-organoids.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/scale-up-spheroid-production-FibroBiologics-path-to-clinical-scale.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/scale-up-technology-for-aav-production.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/scaling-msc-therapies-overcoming-risks-and-barriers.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/scaling-up-with-spheroids.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/spheroids-organoids-replacing-standard-cultures-for-cell-based-assays.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/supporting-a-maturing-modality.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/the-3d-cell-culture-market-is-set-for-rapid-sustained-growth.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/the-benefits-of-coatings-for-bioproduction-stem-cells-and-coatings.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/the-future-of-joint-replacement-is-tissue-engineering.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/the-growing-role-of-mscs-in-regenerative-medicine.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/tissue-engineering-the-latest-3d-cellular-models-for-respiratory-drug-development.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/transfection-best-practices-for-aav-gene-therapy-programs.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/ultra-high-throughput-screening-uhts-how-scientists-at-scripps-research-target-global-medical-breakthroughs.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/using-a-fixed-bed-reactor-system-for-expansion-of-human-embryonic-stem-cells.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/using-organoids-for-disease-modeling.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/using-organoids-in-the-study-of-infectious-diseases.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/viral-vector-manufacturing-and-cell-harvesting-from-a-single-bio.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/what-are-mscs-and-how-are-they-used.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/what-makes-a-3d-cell-culture-model-truly-nams-ready.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/what-to-know-about-crispr-screens-and-bulk-spheroid-production.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/why-are-msc-evs-important-and-how-can-you-scale-up.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/why-hub-organoids-are-key-to-advancing-personalized-cancer-therapies.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/why-we-should-be-interested-in-human-tissue-chips.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/corning-history-echoes-of-life-science-innovations-trailblazers.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/cornings-first-my-green-lab-act-label-certified-lab-product.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/making-lab-waste-disposal-sustainable-through-collaboration.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/making-strides-toward-a-sustainable-life-sciences-industry.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/measuring-sustainability-in-the-lab-a-lab-managers-guide.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/meet-the-sustainability-innovators-at-corning.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/overcoming-barriers-to-cellular-immunotherapy-manufacturing.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/sustainable-innovations-in-manual-and-automated-liquid-handling.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/sustainable-solutions-for-labs-offer-a-greener-choice.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/the-tumor-microenvironment-and-advances-in-spheroid-tumor-studies.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career/exploring-a-career-in-oncology-research.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career/exploring-the-field-application-scientist-career.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career/how-life-science-apprenticeships-can-launch-new-careers-in-biote.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career/international-day-of-women-and-girls-in-science.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career/life-in-academia-becoming-a-post-doc-researcher.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career/pursuing-research-and-development-in-pharma-scientist-spotlight.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career/q-a-creating-opportunities-for-women-in-stem.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career/so-you-want-to-be-a-lab-manager.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/the-corning-advantage.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/videos/customer-support-videos.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/videos/precision-medicine-video-gallery.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/videos/rise-of-organoids-and-spheroids-video-gallery.html": [
          "body > main > div.page > div > div:nth-child(2)"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/videos/rise-of-organoids-and-spheroids-video-gallery.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/your-career.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/a-novel-approach-to-type-1-diabetes-treatment.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/best-practices-for-3d-cell-imaging.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/cut-the-supply-chain-plastic-footprint-with-innovation-and-inten.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/producing-msc-derived-cell-therapies-workflows-technologies-and-case-studies.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/why-are-msc-evs-important-and-how-can-you-scale-up.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/the-corning-advantage.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/videos/precision-medicine-video-gallery.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/bringing-3d-organoid-models-into-a-high-throughput-environment.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/scale-up-technology-for-aav-production.html": [
          "body > main > div.page > div > div:nth-child(5) > div.htmlcontainer"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/sustainable-solutions-for-labs-offer-a-greener-choice.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/videos/customer-support-videos.html": [
          "body > main > div.page > div > div:nth-child(5) > div.htmlcontainer"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/videos/precision-medicine-video-gallery.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/videos/rise-of-organoids-and-spheroids-video-gallery.html": [
          "body > main > div.page > div > div:nth-child(5) > div.openmodule.baseComponent"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/the-corning-advantage.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > section > div > div.wrapper > div.featured.second-item",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(13) > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(13) > section > div > div.wrapper > div.featured.second-item"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/the-corning-advantage.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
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
        "cards-horizontal",
        "cards-tile",
        "columns-media",
        "columns-text",
        "embed-video",
        "callout",
        "cards-teaser"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/7-fast-facts-about-pyrex-lab-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/a-3d-cell-culture-primer-freezing-culturing-and-measuring-organoids.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/a-novel-approach-to-type-1-diabetes-treatment.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/advances-in-3d-cell-culture-for-high-throughput-drug-screening.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/best-practices-for-3d-cell-imaging.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/cut-the-supply-chain-plastic-footprint-with-innovation-and-inten.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/overcoming-bioprocessing-bottlenecks-by-combining-adherent-and-suspension-systems.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/producing-msc-derived-cell-therapies-workflows-technologies-and-case-studies.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/scale-up-spheroid-production-FibroBiologics-path-to-clinical-scale.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/using-a-fixed-bed-reactor-system-for-expansion-of-human-embryonic-stem-cells.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/why-are-msc-evs-important-and-how-can-you-scale-up.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/why-we-should-be-interested-in-human-tissue-chips.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-greater-good/corning-history-echoes-of-life-science-innovations-trailblazers.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/the-corning-advantage.html": [
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-described-video-menu-button.vjs-descriptions-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "#vjs_video_3 > div:nth-child(8)",
      "div.vjs-player-info-modal.vjs-modal-dialog",
      "div.vjs-social-overlay.vjs-modal-dialog",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/videos/customer-support-videos.html": [
      "body.page_home.en_us > div:nth-child(11) > div:nth-child(1)"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/videos/precision-medicine-video-gallery.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/videos/rise-of-organoids-and-spheroids-video-gallery.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  }
};

const parsers = {
  'hero-banner': heroBannerParser,
  'cards-horizontal': cardsHorizontalParser,
  'cards-tile': cardsTileParser,
  'columns-media': columnsMediaParser,
  'columns-text': columnsTextParser,
  'embed-video': embedVideoParser,
  'callout': calloutParser,
  'cards-teaser': cardsTeaserParser,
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
