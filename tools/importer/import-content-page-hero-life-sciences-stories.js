/* eslint-disable */
/* global WebImporter */

import heroBannerParser from './parsers/hero-banner.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import cardsHorizontalParser from './parsers/cards-horizontal.js';
import cardsTileParser from './parsers/cards-tile.js';
import columnsFormParser from './parsers/columns-form.js';
import tableDataParser from './parsers/table-data.js';
import columnsMediaParser from './parsers/columns-media.js';
import embedVideoParser from './parsers/embed-video.js';
import formParser from './parsers/form.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "content-page-hero-life-sciences-stories",
  "urls": [
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/10-most-common-errors-made-in-cell-counting.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/10-ways-to-boost-lab-sustainability-with-best-lab-practices.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/3d-cell-cryopreservation-best-practices.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/3d-organoids-lead-the-way-for-personalized-cancer-therapy.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/3d-spheroid-culture-what-is-a-well-plate-used-for.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/5-things-to-consider-when-customizing-cell-culture-media-and-other-reagents.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/5-tips-for-better-cell-counting.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/adeno-associated-virus-vectors-scale-up-for-gene-therapy.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/adherent-cell-culture-research--from-start-up-to-scale-up.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/agitation-in-chemistry-and-biology.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/allogeneic-cell-therapy-what-options-do-sponsors-have-to-scale-up.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/allogenic-cell-therapeutics-successfully-creating-master-cell-banks-working-cell-banks-and-drug-product.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/an-overview-of-electrophoresis.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/biofabrication-and-cell-therapy-where-we-are-and-where-we-are-going.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/biotech-lab-safety-and-procedures-best-practices.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cancer-research.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-contamination-containment-and-correction-good-cell-culture-practices-in-3d.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-culture-media-change-protocol.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-culture-media-quality-control-strategies.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-suspension-culture-or-adherent-surface-which-is-right-for-your-lab.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-type-surface-guide-how-to-pick-the-right-coatings.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/colorimetric-assay-luminescent-or-fluorescent-which-detection.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/comparing-gene-transfer-tools-adeno-associated-virus-and-lentiviral-vectors.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/comparing-hypersack-vs-traditional-cell-culture-vessels.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/comprehensive-laboratory-solutions-to-ensure-safety-efficiency-and-sustainability.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/corning-transwell-migration-assay-ultimate-guide-from-setup-to-analysis.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cost-efficient-rd-scale-up-for-insect-cell-recombinant-protein-production.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cost-efficient-rd-scale-up-for-insect-cell-recombinant-protein-production/poster-form.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/could-halting-cancer-cell-motility-stop-metastasis-in-its-tracks.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/discover-how-corning-products-help-meary-center-paris-advance-personalized-medicine.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/emerging-trends-in-cancer-therapy-3d-cell-culture-solutions.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/extracellular-vesicle-production-characterization-and-quantification-methods.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/features-to-consider-in-the-top-5-lab-essentials.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/five-easy-ways-to-keep-your-cell-cultures-endotoxin-free.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/five-fundamental-tips-for-cell-harvesting.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/fixed-bed-bioreactors-bridging-the-gap-from-bench-to-market-for-cell-and-gene-therapy.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/guide-to-adherent-cell-culture-basics-seeding-expanding-and-harvesting.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-be-a-great-lab-manager.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-control-bacterial-contamination-and-other-unwelcome-micro.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-minimize-contamination-risk-and-protect-your-cultures.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-reduce-pipetting-errors.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-select-the-right-platform-for-your-vaccine-production-process.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-set-up-a-new-lab-from-scratch.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/innovative-break-resistant-leak-proof-pet-media-bottles.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/is-a-perfusion-cell-culture-system-right-for-your-adherent-cultures.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/lab-best-practices-10-ways-to-be-an-mvp-in-your-lab.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/lab-essentials-tips-for-making-your-cell-culture-work-more-efficient-productive-easier.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/lab-staples-top-10-list-of-laboratory-equipment.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/lessons-learned-an-inside-look-at-overcoming-stem-cell-therapy-scale-up.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/looking-for-an-easier-way-to-scale-up-your-benchtop-cell-cultures.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/maintaining-sample-temperature--q-a-from-a-corning-scientist.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/manufacturing-allogeneic-cell-therapy-products-at-scale.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/optimizing-stem-cell-production-with-modern-day-lab-technologies.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/organoid-vs-spheroid-what-is-the-difference.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/organoid-vs-spheroid-what-is-the-difference/infographic.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/overcoming-the-challenges-of-scaling-up-adherent-cells.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/personalized-medicine-emerging-organoid-models-to-better-treat-prostate-cancer.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/pharma-manufacturing-6-questions-to-ask-when-vetting-serum-suppliers.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/pipetting-best-practices-to-prevent-hand-strain.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/process-development-in-gene-therapy-4-things-to-know.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/production-opportunities-trends-in-stem-cell-therapy-research.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/scalable-high-yield-system-for-mass-culture-of-attachment-dependent-cells.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/scaling-up-allogeneic-cell-therapies-a-biomanufacturers-success-story.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/selecting-the-best-cold-storage-solution-for-your-lab-preserve-samples-for-experimental-success.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/suspension-culture-and-seed-train-considerations-for-viral-vector-scale-up.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/tailor-your-cell-culture-platform-to-achieve-your-research-objectives-scale-requirements.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/the-benefits-of-using-a-closed-system-for-high-density-cell-cult.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/the-dos-and-donts-of-cryopreservation.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/the-need-for-mass-produced-spheroids.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/the-race-to-billions-how-amplifying-adherent-cultures-can-get-you-there.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/the-role-of-cell-culture-media-growth-factors.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/tissue-engineering-the-short-and-long-term-benefits-of-bioprinting.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/top-tips-for-freezing-and-thawing-cells-to-maintain-viability.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/top-tips-for-handling-corning-matrigel-matrix.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/unveiling-centrifugation-techniques-theory-and-applications.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/upstream-manufacturing-is-an-open-or-closed-system-better.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/vaccine-production-process-development-4-best-practices-for-scaling-up.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/what-is-high-throughput-screening-and-how-is-it-evolving.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/what-is-killing-my-cell-cultures-troubleshooting-cell-growth-issues.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/what-is-transfection.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/working-with-viral-vectors-new-trends-to-optimize-your-workflow.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/your-guide-to-the-cryopreservation-of-cells.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/3d-cell-culture-and-drug-discovery.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/accelerating-cancer-therapies-development-platform-process-and-partnership.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/advance-noninvasive-colorectal-cancer-screening.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/animal-vaccine-manufacturing-critical-needs-an-expert-interview.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/apply-the-right-hydrogel-in-your-microplates-for-better-3d-cell-culture-research.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/breast-cancer-microenvironments-then-now-and-tomorrow.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/glioma-stem-cells-enable-the-production-of-3d-human-mini-brain-to-improve-glioblastoma-treatment.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/how-3d-tissue-culture-brings-your-experiments-to-life.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/modeling-kidney-disease-with-bioengineered-kidney-organoids.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/organoid-based-3d-model-of-human-glioblastoma-recreating-brain-tumors-in-a-dish.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/predictive-pharmacology-novel-3d-drug-testing-systems-for-improved-predictive-accuracy.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/preparing-for-a-fbs-shortage-4-ways-to-safeguard-your-supply.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/scientists-share-their-essential-lab-products.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/small-but-mighty-high-yield-cell-culture-with-a-minimal-footprint.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/spheroid-culture-advancements-microplates.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/the-cost-and-practicality-of-scaling-up-and-out-an-interview-with-mike-omara.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/the-power-of-partnership.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/therapeutic-potential-of-extracellular-vesicles.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/using-air-liquid-interface-in-your-research.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/nucleus-submit-your-ideas.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/subscribe-nucleus-content.html"
  ],
  "description": "Life Sciences story and video page that opens with a title banner over a photo, then mixed block sections",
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/10-most-common-errors-made-in-cell-counting.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/10-ways-to-boost-lab-sustainability-with-best-lab-practices.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/3d-cell-cryopreservation-best-practices.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/3d-organoids-lead-the-way-for-personalized-cancer-therapy.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/3d-spheroid-culture-what-is-a-well-plate-used-for.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/5-things-to-consider-when-customizing-cell-culture-media-and-other-reagents.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/5-tips-for-better-cell-counting.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/adeno-associated-virus-vectors-scale-up-for-gene-therapy.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/adherent-cell-culture-research--from-start-up-to-scale-up.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/agitation-in-chemistry-and-biology.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/allogeneic-cell-therapy-what-options-do-sponsors-have-to-scale-up.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/allogenic-cell-therapeutics-successfully-creating-master-cell-banks-working-cell-banks-and-drug-product.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/an-overview-of-electrophoresis.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/biofabrication-and-cell-therapy-where-we-are-and-where-we-are-going.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/biotech-lab-safety-and-procedures-best-practices.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cancer-research.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-contamination-containment-and-correction-good-cell-culture-practices-in-3d.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-culture-media-change-protocol.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-culture-media-quality-control-strategies.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-suspension-culture-or-adherent-surface-which-is-right-for-your-lab.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-type-surface-guide-how-to-pick-the-right-coatings.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/colorimetric-assay-luminescent-or-fluorescent-which-detection.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/comparing-gene-transfer-tools-adeno-associated-virus-and-lentiviral-vectors.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/comparing-hypersack-vs-traditional-cell-culture-vessels.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/comprehensive-laboratory-solutions-to-ensure-safety-efficiency-and-sustainability.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/corning-transwell-migration-assay-ultimate-guide-from-setup-to-analysis.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cost-efficient-rd-scale-up-for-insect-cell-recombinant-protein-production.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cost-efficient-rd-scale-up-for-insect-cell-recombinant-protein-production/poster-form.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/could-halting-cancer-cell-motility-stop-metastasis-in-its-tracks.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/discover-how-corning-products-help-meary-center-paris-advance-personalized-medicine.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/emerging-trends-in-cancer-therapy-3d-cell-culture-solutions.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/extracellular-vesicle-production-characterization-and-quantification-methods.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/features-to-consider-in-the-top-5-lab-essentials.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/five-easy-ways-to-keep-your-cell-cultures-endotoxin-free.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/five-fundamental-tips-for-cell-harvesting.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/fixed-bed-bioreactors-bridging-the-gap-from-bench-to-market-for-cell-and-gene-therapy.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/guide-to-adherent-cell-culture-basics-seeding-expanding-and-harvesting.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-be-a-great-lab-manager.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-control-bacterial-contamination-and-other-unwelcome-micro.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-minimize-contamination-risk-and-protect-your-cultures.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-reduce-pipetting-errors.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-select-the-right-platform-for-your-vaccine-production-process.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-set-up-a-new-lab-from-scratch.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/innovative-break-resistant-leak-proof-pet-media-bottles.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/is-a-perfusion-cell-culture-system-right-for-your-adherent-cultures.html": [
          "body > main > div:nth-of-type(2) > div > div:nth-of-type(2)",
          "div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/lab-best-practices-10-ways-to-be-an-mvp-in-your-lab.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/lab-essentials-tips-for-making-your-cell-culture-work-more-efficient-productive-easier.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/lab-staples-top-10-list-of-laboratory-equipment.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/lessons-learned-an-inside-look-at-overcoming-stem-cell-therapy-scale-up.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/looking-for-an-easier-way-to-scale-up-your-benchtop-cell-cultures.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/maintaining-sample-temperature--q-a-from-a-corning-scientist.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/manufacturing-allogeneic-cell-therapy-products-at-scale.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/optimizing-stem-cell-production-with-modern-day-lab-technologies.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/organoid-vs-spheroid-what-is-the-difference.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/organoid-vs-spheroid-what-is-the-difference/infographic.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/overcoming-the-challenges-of-scaling-up-adherent-cells.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/personalized-medicine-emerging-organoid-models-to-better-treat-prostate-cancer.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/pharma-manufacturing-6-questions-to-ask-when-vetting-serum-suppliers.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/pipetting-best-practices-to-prevent-hand-strain.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/process-development-in-gene-therapy-4-things-to-know.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/production-opportunities-trends-in-stem-cell-therapy-research.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/scalable-high-yield-system-for-mass-culture-of-attachment-dependent-cells.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/scaling-up-allogeneic-cell-therapies-a-biomanufacturers-success-story.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/selecting-the-best-cold-storage-solution-for-your-lab-preserve-samples-for-experimental-success.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/suspension-culture-and-seed-train-considerations-for-viral-vector-scale-up.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/tailor-your-cell-culture-platform-to-achieve-your-research-objectives-scale-requirements.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/the-dos-and-donts-of-cryopreservation.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/the-need-for-mass-produced-spheroids.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/the-race-to-billions-how-amplifying-adherent-cultures-can-get-you-there.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/the-role-of-cell-culture-media-growth-factors.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/tissue-engineering-the-short-and-long-term-benefits-of-bioprinting.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/top-tips-for-freezing-and-thawing-cells-to-maintain-viability.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/top-tips-for-handling-corning-matrigel-matrix.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/upstream-manufacturing-is-an-open-or-closed-system-better.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/vaccine-production-process-development-4-best-practices-for-scaling-up.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/what-is-high-throughput-screening-and-how-is-it-evolving.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/what-is-killing-my-cell-cultures-troubleshooting-cell-growth-issues.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/what-is-transfection.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/working-with-viral-vectors-new-trends-to-optimize-your-workflow.html": [
          "body > main > div:nth-of-type(2) > div > div:nth-of-type(2)",
          "div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/your-guide-to-the-cryopreservation-of-cells.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/3d-cell-culture-and-drug-discovery.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/accelerating-cancer-therapies-development-platform-process-and-partnership.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/advance-noninvasive-colorectal-cancer-screening.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/animal-vaccine-manufacturing-critical-needs-an-expert-interview.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/apply-the-right-hydrogel-in-your-microplates-for-better-3d-cell-culture-research.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/breast-cancer-microenvironments-then-now-and-tomorrow.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/glioma-stem-cells-enable-the-production-of-3d-human-mini-brain-to-improve-glioblastoma-treatment.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/how-3d-tissue-culture-brings-your-experiments-to-life.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/modeling-kidney-disease-with-bioengineered-kidney-organoids.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/organoid-based-3d-model-of-human-glioblastoma-recreating-brain-tumors-in-a-dish.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/predictive-pharmacology-novel-3d-drug-testing-systems-for-improved-predictive-accuracy.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/preparing-for-a-fbs-shortage-4-ways-to-safeguard-your-supply.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/scientists-share-their-essential-lab-products.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/small-but-mighty-high-yield-cell-culture-with-a-minimal-footprint.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/spheroid-culture-advancements-microplates.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/the-cost-and-practicality-of-scaling-up-and-out-an-interview-with-mike-omara.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/the-power-of-partnership.html": [
          "body > main > div:nth-of-type(2) > div > div:nth-of-type(2)",
          "div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/therapeutic-potential-of-extracellular-vesicles.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/using-air-liquid-interface-in-your-research.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/nucleus-submit-your-ideas.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/subscribe-nucleus-content.html": [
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(12) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(15) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-type-surface-guide-how-to-pick-the-right-coatings.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.random.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/guide-to-adherent-cell-culture-basics-seeding-expanding-and-harvesting.html": [
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase > div > div > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-control-bacterial-contamination-and-other-unwelcome-micro.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(4)"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-type-surface-guide-how-to-pick-the-right-coatings.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-control-bacterial-contamination-and-other-unwelcome-micro.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ]
      }
    },
    {
      "name": "columns-form",
      "instances": [
        "div.inline-headingdesc > div.marketo__content"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cost-efficient-rd-scale-up-for-insect-cell-recombinant-protein-production/poster-form.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/organoid-vs-spheroid-what-is-the-difference/infographic.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/subscribe-nucleus-content.html": [
          "#post-submission > div.inline-headingdesc > div"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-control-bacterial-contamination-and-other-unwelcome-micro.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_ce33-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_87d0-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_37c2-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_dbe4-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_aa21-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/tailor-your-cell-culture-platform-to-achieve-your-research-objectives-scale-requirements.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_7063-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_3950-1 > div.table-container"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/lessons-learned-an-inside-look-at-overcoming-stem-cell-therapy-scale-up.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/overcoming-the-challenges-of-scaling-up-adherent-cells.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/accelerating-cancer-therapies-development-platform-process-and-partnership.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/preparing-for-a-fbs-shortage-4-ways-to-safeguard-your-supply.html": [
          "body > main > div.page > div > div:nth-child(5) > div.video.baseComponent"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/nucleus-submit-your-ideas.html": [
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
        "cards-teaser",
        "cards-horizontal",
        "cards-tile",
        "columns-form",
        "table-data",
        "columns-media",
        "embed-video",
        "form"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/10-most-common-errors-made-in-cell-counting.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/10-ways-to-boost-lab-sustainability-with-best-lab-practices.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/3d-cell-cryopreservation-best-practices.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/3d-organoids-lead-the-way-for-personalized-cancer-therapy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/3d-spheroid-culture-what-is-a-well-plate-used-for.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/adeno-associated-virus-vectors-scale-up-for-gene-therapy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/biofabrication-and-cell-therapy-where-we-are-and-where-we-are-going.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/biotech-lab-safety-and-procedures-best-practices.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cell-type-surface-guide-how-to-pick-the-right-coatings.html": [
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
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/comparing-hypersack-vs-traditional-cell-culture-vessels.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/comprehensive-laboratory-solutions-to-ensure-safety-efficiency-and-sustainability.html": [
      "div.modal-content"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/corning-transwell-migration-assay-ultimate-guide-from-setup-to-analysis.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/cost-efficient-rd-scale-up-for-insect-cell-recombinant-protein-production.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/could-halting-cancer-cell-motility-stop-metastasis-in-its-tracks.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/emerging-trends-in-cancer-therapy-3d-cell-culture-solutions.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/features-to-consider-in-the-top-5-lab-essentials.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/five-easy-ways-to-keep-your-cell-cultures-endotoxin-free.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/five-fundamental-tips-for-cell-harvesting.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/fixed-bed-bioreactors-bridging-the-gap-from-bench-to-market-for-cell-and-gene-therapy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/guide-to-adherent-cell-culture-basics-seeding-expanding-and-harvesting.html": [
      "div.slick-track > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-be-a-great-lab-manager.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-control-bacterial-contamination-and-other-unwelcome-micro.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(13) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-reduce-pipetting-errors.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/how-to-select-the-right-platform-for-your-vaccine-production-process.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/is-a-perfusion-cell-culture-system-right-for-your-adherent-cultures.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/lab-best-practices-10-ways-to-be-an-mvp-in-your-lab.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/lab-staples-top-10-list-of-laboratory-equipment.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/lessons-learned-an-inside-look-at-overcoming-stem-cell-therapy-scale-up.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/maintaining-sample-temperature--q-a-from-a-corning-scientist.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/organoid-vs-spheroid-what-is-the-difference/infographic.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/overcoming-the-challenges-of-scaling-up-adherent-cells.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/personalized-medicine-emerging-organoid-models-to-better-treat-prostate-cancer.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/pharma-manufacturing-6-questions-to-ask-when-vetting-serum-suppliers.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/pipetting-best-practices-to-prevent-hand-strain.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/process-development-in-gene-therapy-4-things-to-know.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/production-opportunities-trends-in-stem-cell-therapy-research.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/suspension-culture-and-seed-train-considerations-for-viral-vector-scale-up.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/tailor-your-cell-culture-platform-to-achieve-your-research-objectives-scale-requirements.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/the-dos-and-donts-of-cryopreservation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/the-race-to-billions-how-amplifying-adherent-cultures-can-get-you-there.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/the-role-of-cell-culture-media-growth-factors.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/top-tips-for-freezing-and-thawing-cells-to-maintain-viability.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/what-is-killing-my-cell-cultures-troubleshooting-cell-growth-issues.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/working-with-viral-vectors-new-trends-to-optimize-your-workflow.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/your-guide-to-the-cryopreservation-of-cells.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/3d-cell-culture-and-drug-discovery.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/accelerating-cancer-therapies-development-platform-process-and-partnership.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/advance-noninvasive-colorectal-cancer-screening.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/glioma-stem-cells-enable-the-production-of-3d-human-mini-brain-to-improve-glioblastoma-treatment.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/organoid-based-3d-model-of-human-glioblastoma-recreating-brain-tumors-in-a-dish.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/predictive-pharmacology-novel-3d-drug-testing-systems-for-improved-predictive-accuracy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/scientists-share-their-essential-lab-products.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/small-but-mighty-high-yield-cell-culture-with-a-minimal-footprint.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/the-power-of-partnership.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/using-air-liquid-interface-in-your-research.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/nucleus-submit-your-ideas.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/subscribe-nucleus-content.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  }
};

const parsers = {
  'hero-banner': heroBannerParser,
  'cards-teaser': cardsTeaserParser,
  'cards-horizontal': cardsHorizontalParser,
  'cards-tile': cardsTileParser,
  'columns-form': columnsFormParser,
  'table-data': tableDataParser,
  'columns-media': columnsMediaParser,
  'embed-video': embedVideoParser,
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
