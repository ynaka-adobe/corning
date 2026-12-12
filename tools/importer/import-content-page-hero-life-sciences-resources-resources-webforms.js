/* eslint-disable */
/* global WebImporter */

import heroBannerParser from './parsers/hero-banner.js';
import formParser from './parsers/form.js';
import columnsFormParser from './parsers/columns-form.js';
import cardsHorizontalParser from './parsers/cards-horizontal.js';
import calloutParser from './parsers/callout.js';
import columnsTextParser from './parsers/columns-text.js';
import embedVideoParser from './parsers/embed-video.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "content-page-hero-life-sciences-resources-resources-webforms",
  "urls": [
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/2025-3d-cell-culture-summit-roadshow-speakers.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/2026-3d-cell-culture-summit-roadshow-speakers.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/2026-3d-summit-city-nomination.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3D-Cell-Culture-Summit-Recording-Cambridge.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3D-Cell-Culture-Summit-Recording-Houston.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3D-Cell-Culture-Summit-Recordings.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-culture-and-assay-systems.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-model-systems-spheroids-organoids-tissue-models-ebook.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-summit-2025-qr-form.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-summit-san-francisco-event.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/96-well-assay-microplates-sample-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/Toronto-3D-Cell-Culture-Summit-Recording.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/University-of-Chicago-3d-cell-culture-seminar.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/agitation-guide-for-life-sciences-applications.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/axygen-hybridrack-pipet-tips-sample-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/axygen-lts-compatible-pipet-tips-sample-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/axygen-maxrecovery-plus-technology.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/axygen-pcr-sample-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/axygen-pipette-tip.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/bc-robotic-tips-sample-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-contact-corning-account-manager.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-contamination-guide/thank-you.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-fundamentals-e-book-download.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-fundamentals-e-book-download/thank-you.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-molecular-biology-grade-water-contact-form.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-resource-guide-e-book-download/thank-you.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-strainers-sample-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/centrifugation-guide-for-life-sciences-applications.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/closed-system-flask-sample-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-cellcube-ebook.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-coolcell-cryogenic-storage-form.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-instagram-influencer-gifting-program.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-lab-essentials-sample.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-spheroid-sample-requests.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-stripwell-sample-quote-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-vacuum-filtration-systems-sample-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cryovial-sample-request-form.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/custom-media-quote-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/customer-collaboration.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/e-book-automating-your-3d-cell-cultures.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/e-book-cell-therapy-production.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/e-book-expert-guide-to-advanced-3d-cell-culture.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/ebook-introduction-3d-cell-culture.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/ebook-stem-cell-playbook.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/elplasia-12k-open-well-plate-sample-request-form.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/enamel-pins.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/facilitating-scale-up-adherent-cultures-cell-gene-therapy.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/falcon-centrifuge-tubes.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/gel-doc-tablet-replacement.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/global-email-preference-center.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/global-email-preference-center/email-preference-confirmation.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/greenstone-biosciences-lunch-learn.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/hb-3d-seminar-registration.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/hyperstack-ebook-form.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lab-equipment-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lab-life-essential-top-tips-ebook.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lab-life-essential-top-tips-ebook/ebook-download-lab-life-essentials-thank-you.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lab-managers-guide-to-matrigel.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lab-managers-guide-to-sustainability.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lets-stick-together-contact-us.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/mass-3d-seminar.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/msc-media-sample-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/msc-whitepaper.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/msc-whitepaper/thank-you.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/northwestern-lunch-learn-seminar1.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/oem-industrial-services-inquiry-form.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/packaging-take-back-program.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/pcr-consumables-sample-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/permeable-supports-sample-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/pet-media-bottle-sample-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/powdered-media-sample-request-form.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/product-demonstration-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/product-sample-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/redeem-your-corning-life-sciences-promotion.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/redeem-your-corning-life-sciences-promotion/thank-you.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/registration-3d-cell-culture-summit-roadshow-2026.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/request-biop-tech-consult.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/request-corning-hyperstack-consultation.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/robotic-tips-sample-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/sample-request-corning-stripette-serological-pipets.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/sample-request-corning-u-shaped-flasks.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/serum-technical-team-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/serum-whitepaper-solving-traceability-challenges.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/social-registration-3d-cell-culture-summit-roadshow-2026.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-25-bio-vendor-showcase-georgia-tech.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-25-musc-hollings-cancer-center.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-5-15-pr-supporting-scientific-journey.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-arkansas-state.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-bt-accounts-vendor.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-cdc-emory1.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-cell-therapy-symposium-2025.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-ct-accounts-vendor.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-dph-des-vendor-show.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-duke-april-2026.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-georgetown-show-2025.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-georgia-state-vendor-psc-building.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-haleon-vendor-show.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-hb-accounts-vendor.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-incyte.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-ja-accounts-vendor.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-jj-biomarke.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-julie-le-accounts.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-life-science-tech-expo-ca.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-mariam-accounts-vendor.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-merck-chemical-show.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-ml-accounts-vendor.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-musc-dd.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-musc-hollings-cancer-center1.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-north-carolina-state.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-petit-science-center.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-salk-2025.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-supacha-accounts.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-uams.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-uc-systemwide-bioengineering-symposium.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-ucsd-2025.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-university-case-western-2025.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-university-indiana-2025.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-university-michigan-dept-health-human-services.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-unt-hsc.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-unt.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-upenn-april-2026.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-usc-research-core-25.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-uva-life-science-exhibit-show.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-uva-show-october.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-vcu-cookie-show.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-vcu-march-2026.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-wake-forest.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/taking-cell-culture-into-next-dimension-supacha.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/technical-guide-waste-disposal-sustainability-lab.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/technical-seminar-fisher-scientific-cls-ny-2026.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/trends-precision-medicine-cancer.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/uic-3d-cell-culture-seminar.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/we-get-you-a-guide-for-identifying-and-correcting-common-cell-growth-problems-with-adherent-cells/thank-you.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/we-get-you-guide-for-cryogenically-storing-animal-cell-cultures/thank-you.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/we-get-you-new-lab-start-up-program.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/wf-mv-ccc-confirmation.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-a-guide-to-adherent-scale-up.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-bench-bedside-trends-regenerative-medicine.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-guide-seeding-expanding-harvesting-stem-cells.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-guide-to-extracellular-vesicles.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-introductory-guide-cell-culture-basics/thank-you.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webinars.html"
  ],
  "description": "Life Sciences resource page (guides, webforms, stories) that opens with a title banner over a photo, then mixed block sections (section products/life-sciences/resources/webforms..products/life-sciences/resources/webinars)",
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/2025-3d-cell-culture-summit-roadshow-speakers.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/2026-3d-cell-culture-summit-roadshow-speakers.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/2026-3d-summit-city-nomination.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3D-Cell-Culture-Summit-Recording-Cambridge.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3D-Cell-Culture-Summit-Recording-Houston.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3D-Cell-Culture-Summit-Recordings.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-culture-and-assay-systems.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-model-systems-spheroids-organoids-tissue-models-ebook.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-summit-2025-qr-form.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-summit-san-francisco-event.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/96-well-assay-microplates-sample-request.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/Toronto-3D-Cell-Culture-Summit-Recording.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/University-of-Chicago-3d-cell-culture-seminar.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/agitation-guide-for-life-sciences-applications.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/axygen-hybridrack-pipet-tips-sample-request.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/axygen-lts-compatible-pipet-tips-sample-request.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/axygen-maxrecovery-plus-technology.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/axygen-pcr-sample-request.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/axygen-pipette-tip.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/bc-robotic-tips-sample-request.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-contact-corning-account-manager.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-contamination-guide/thank-you.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-fundamentals-e-book-download.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-fundamentals-e-book-download/thank-you.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-molecular-biology-grade-water-contact-form.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-resource-guide-e-book-download/thank-you.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/centrifugation-guide-for-life-sciences-applications.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/closed-system-flask-sample-request.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-cellcube-ebook.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-coolcell-cryogenic-storage-form.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-instagram-influencer-gifting-program.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-lab-essentials-sample.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-spheroid-sample-requests.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-stripwell-sample-quote-request.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-vacuum-filtration-systems-sample-request.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cryovial-sample-request-form.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/custom-media-quote-request.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/customer-collaboration.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/e-book-automating-your-3d-cell-cultures.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/e-book-cell-therapy-production.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/e-book-expert-guide-to-advanced-3d-cell-culture.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/ebook-stem-cell-playbook.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/elplasia-12k-open-well-plate-sample-request-form.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/enamel-pins.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/facilitating-scale-up-adherent-cultures-cell-gene-therapy.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/falcon-centrifuge-tubes.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/gel-doc-tablet-replacement.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/global-email-preference-center/email-preference-confirmation.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/greenstone-biosciences-lunch-learn.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/hb-3d-seminar-registration.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/hyperstack-ebook-form.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lab-equipment-request.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lab-life-essential-top-tips-ebook.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lab-life-essential-top-tips-ebook/ebook-download-lab-life-essentials-thank-you.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lab-managers-guide-to-matrigel.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lab-managers-guide-to-sustainability.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lets-stick-together-contact-us.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/mass-3d-seminar.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/msc-media-sample-request.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/msc-whitepaper.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/msc-whitepaper/thank-you.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/northwestern-lunch-learn-seminar1.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/oem-industrial-services-inquiry-form.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/packaging-take-back-program.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/pcr-consumables-sample-request.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/permeable-supports-sample-request.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/pet-media-bottle-sample-request.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/powdered-media-sample-request-form.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/product-demonstration-request.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/product-sample-request.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/redeem-your-corning-life-sciences-promotion.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/redeem-your-corning-life-sciences-promotion/thank-you.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/registration-3d-cell-culture-summit-roadshow-2026.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/request-biop-tech-consult.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/request-corning-hyperstack-consultation.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/robotic-tips-sample-request.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/sample-request-corning-stripette-serological-pipets.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/sample-request-corning-u-shaped-flasks.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/serum-technical-team-request.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/serum-whitepaper-solving-traceability-challenges.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/social-registration-3d-cell-culture-summit-roadshow-2026.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-25-bio-vendor-showcase-georgia-tech.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-25-musc-hollings-cancer-center.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-5-15-pr-supporting-scientific-journey.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-arkansas-state.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-bt-accounts-vendor.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-cdc-emory1.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-cell-therapy-symposium-2025.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-ct-accounts-vendor.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-dph-des-vendor-show.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-duke-april-2026.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-georgetown-show-2025.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-georgia-state-vendor-psc-building.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-haleon-vendor-show.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-hb-accounts-vendor.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-incyte.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-ja-accounts-vendor.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-jj-biomarke.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-julie-le-accounts.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-life-science-tech-expo-ca.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-mariam-accounts-vendor.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-merck-chemical-show.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-ml-accounts-vendor.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-musc-dd.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-musc-hollings-cancer-center1.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-north-carolina-state.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-petit-science-center.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-salk-2025.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-supacha-accounts.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-uams.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-uc-systemwide-bioengineering-symposium.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-ucsd-2025.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-university-case-western-2025.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-university-indiana-2025.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-university-michigan-dept-health-human-services.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-unt-hsc.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-unt.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-upenn-april-2026.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-usc-research-core-25.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-uva-life-science-exhibit-show.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-uva-show-october.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-vcu-cookie-show.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-vcu-march-2026.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-wake-forest.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/taking-cell-culture-into-next-dimension-supacha.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/technical-guide-waste-disposal-sustainability-lab.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/technical-seminar-fisher-scientific-cls-ny-2026.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/trends-precision-medicine-cancer.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/uic-3d-cell-culture-seminar.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/we-get-you-a-guide-for-identifying-and-correcting-common-cell-growth-problems-with-adherent-cells/thank-you.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/we-get-you-guide-for-cryogenically-storing-animal-cell-cultures/thank-you.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/wf-mv-ccc-confirmation.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-a-guide-to-adherent-scale-up.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-bench-bedside-trends-regenerative-medicine.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-guide-seeding-expanding-harvesting-stem-cells.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-guide-to-extracellular-vesicles.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-introductory-guide-cell-culture-basics/thank-you.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webinars.html": [
          "body > main > div.page > div > div:nth-child(2)"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/2025-3d-cell-culture-summit-roadshow-speakers.html": [
          "#post-submission > div.inline-headingdesc > div > div > div > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-summit-2025-qr-form.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-summit-san-francisco-event.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/96-well-assay-microplates-sample-request.html": [
          "#post-submission > div.inline-headingdesc > div > div > div > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/University-of-Chicago-3d-cell-culture-seminar.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-contact-corning-account-manager.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/closed-system-flask-sample-request.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-instagram-influencer-gifting-program.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/customer-collaboration.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/greenstone-biosciences-lunch-learn.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lets-stick-together-contact-us.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/msc-media-sample-request.html": [
          "#post-submission > div.inline-headingdesc > div > div > div > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/northwestern-lunch-learn-seminar1.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/oem-industrial-services-inquiry-form.html": [
          "#post-submission > div.inline-headingdesc > div > div > div > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/redeem-your-corning-life-sciences-promotion.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/social-registration-3d-cell-culture-summit-roadshow-2026.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-25-bio-vendor-showcase-georgia-tech.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-25-musc-hollings-cancer-center.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-5-15-pr-supporting-scientific-journey.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-arkansas-state.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-bt-accounts-vendor.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-cdc-emory1.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-cell-therapy-symposium-2025.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-ct-accounts-vendor.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-dph-des-vendor-show.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-duke-april-2026.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-georgetown-show-2025.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-georgia-state-vendor-psc-building.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-haleon-vendor-show.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-hb-accounts-vendor.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-incyte.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-jj-biomarke.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-julie-le-accounts.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-life-science-tech-expo-ca.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-mariam-accounts-vendor.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-merck-chemical-show.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-ml-accounts-vendor.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-musc-dd.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-musc-hollings-cancer-center1.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-north-carolina-state.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-petit-science-center.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-salk-2025.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-supacha-accounts.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-uams.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-uc-systemwide-bioengineering-symposium.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-ucsd-2025.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-university-case-western-2025.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-university-indiana-2025.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-university-michigan-dept-health-human-services.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-unt-hsc.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-unt.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-upenn-april-2026.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-usc-research-core-25.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-uva-life-science-exhibit-show.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-uva-show-october.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-vcu-cookie-show.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-vcu-march-2026.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-wake-forest.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/uic-3d-cell-culture-seminar.html": [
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/2026-3d-cell-culture-summit-roadshow-speakers.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/2026-3d-summit-city-nomination.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3D-Cell-Culture-Summit-Recording-Cambridge.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3D-Cell-Culture-Summit-Recording-Houston.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3D-Cell-Culture-Summit-Recordings.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-culture-and-assay-systems.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-model-systems-spheroids-organoids-tissue-models-ebook.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/Toronto-3D-Cell-Culture-Summit-Recording.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/agitation-guide-for-life-sciences-applications.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/axygen-hybridrack-pipet-tips-sample-request.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/axygen-lts-compatible-pipet-tips-sample-request.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/axygen-maxrecovery-plus-technology.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/axygen-pcr-sample-request.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/axygen-pipette-tip.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/bc-robotic-tips-sample-request.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-fundamentals-e-book-download.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-molecular-biology-grade-water-contact-form.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-strainers-sample-request.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/centrifugation-guide-for-life-sciences-applications.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-cellcube-ebook.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-coolcell-cryogenic-storage-form.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-lab-essentials-sample.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-spheroid-sample-requests.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-stripwell-sample-quote-request.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-vacuum-filtration-systems-sample-request.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cryovial-sample-request-form.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/custom-media-quote-request.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/e-book-automating-your-3d-cell-cultures.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/e-book-cell-therapy-production.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/e-book-expert-guide-to-advanced-3d-cell-culture.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/ebook-stem-cell-playbook.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/elplasia-12k-open-well-plate-sample-request-form.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/enamel-pins.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/facilitating-scale-up-adherent-cultures-cell-gene-therapy.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/falcon-centrifuge-tubes.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/gel-doc-tablet-replacement.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/hb-3d-seminar-registration.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/hyperstack-ebook-form.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lab-equipment-request.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lab-life-essential-top-tips-ebook.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lab-managers-guide-to-matrigel.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lab-managers-guide-to-sustainability.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/mass-3d-seminar.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/msc-whitepaper.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/packaging-take-back-program.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/permeable-supports-sample-request.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/pet-media-bottle-sample-request.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/powdered-media-sample-request-form.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/product-demonstration-request.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/product-sample-request.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/request-biop-tech-consult.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/request-corning-hyperstack-consultation.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/robotic-tips-sample-request.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/sample-request-corning-stripette-serological-pipets.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/sample-request-corning-u-shaped-flasks.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/serum-technical-team-request.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/serum-whitepaper-solving-traceability-challenges.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-ja-accounts-vendor.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/taking-cell-culture-into-next-dimension-supacha.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/technical-guide-waste-disposal-sustainability-lab.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/technical-seminar-fisher-scientific-cls-ny-2026.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/trends-precision-medicine-cancer.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-a-guide-to-adherent-scale-up.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-bench-bedside-trends-regenerative-medicine.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-guide-seeding-expanding-harvesting-stem-cells.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-guide-to-extracellular-vesicles.html": [
          "#post-submission > div.inline-headingdesc > div"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3D-Cell-Culture-Summit-Recording-Cambridge.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3D-Cell-Culture-Summit-Recording-Houston.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/Toronto-3D-Cell-Culture-Summit-Recording.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-strainers-sample-request.html": [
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/pcr-consumables-sample-request.html": [
          "#post-submission > div"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webinars.html": [
          "body > main > div.page > div > div:nth-child(5) > div.htmlcontainer"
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
        "form",
        "columns-form",
        "cards-horizontal",
        "callout",
        "columns-text",
        "embed-video"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/2025-3d-cell-culture-summit-roadshow-speakers.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/2026-3d-cell-culture-summit-roadshow-speakers.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/2026-3d-summit-city-nomination.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3D-Cell-Culture-Summit-Recording-Cambridge.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3D-Cell-Culture-Summit-Recording-Houston.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3D-Cell-Culture-Summit-Recordings.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-culture-and-assay-systems.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-model-systems-spheroids-organoids-tissue-models-ebook.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-summit-2025-qr-form.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-summit-san-francisco-event.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/96-well-assay-microplates-sample-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/Toronto-3D-Cell-Culture-Summit-Recording.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/University-of-Chicago-3d-cell-culture-seminar.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/agitation-guide-for-life-sciences-applications.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/axygen-hybridrack-pipet-tips-sample-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/axygen-lts-compatible-pipet-tips-sample-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/axygen-maxrecovery-plus-technology.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/axygen-pcr-sample-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/axygen-pipette-tip.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/bc-robotic-tips-sample-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-contact-corning-account-manager.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-contamination-guide/thank-you.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-fundamentals-e-book-download.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-fundamentals-e-book-download/thank-you.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-molecular-biology-grade-water-contact-form.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-culture-resource-guide-e-book-download/thank-you.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cell-strainers-sample-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/centrifugation-guide-for-life-sciences-applications.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/closed-system-flask-sample-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-cellcube-ebook.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-coolcell-cryogenic-storage-form.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-instagram-influencer-gifting-program.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-lab-essentials-sample.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-spheroid-sample-requests.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-stripwell-sample-quote-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-vacuum-filtration-systems-sample-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/cryovial-sample-request-form.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/custom-media-quote-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/customer-collaboration.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/e-book-automating-your-3d-cell-cultures.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/e-book-cell-therapy-production.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/e-book-expert-guide-to-advanced-3d-cell-culture.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/ebook-stem-cell-playbook.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/elplasia-12k-open-well-plate-sample-request-form.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/enamel-pins.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/facilitating-scale-up-adherent-cultures-cell-gene-therapy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/falcon-centrifuge-tubes.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/gel-doc-tablet-replacement.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/global-email-preference-center/email-preference-confirmation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/greenstone-biosciences-lunch-learn.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/hb-3d-seminar-registration.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/hyperstack-ebook-form.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lab-equipment-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lab-life-essential-top-tips-ebook.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lab-life-essential-top-tips-ebook/ebook-download-lab-life-essentials-thank-you.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lab-managers-guide-to-matrigel.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lab-managers-guide-to-sustainability.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/lets-stick-together-contact-us.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/mass-3d-seminar.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/msc-media-sample-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/msc-whitepaper.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/msc-whitepaper/thank-you.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/northwestern-lunch-learn-seminar1.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/oem-industrial-services-inquiry-form.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/packaging-take-back-program.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/pcr-consumables-sample-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.modal-content"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/permeable-supports-sample-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/pet-media-bottle-sample-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/powdered-media-sample-request-form.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/product-demonstration-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/product-sample-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/redeem-your-corning-life-sciences-promotion.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/redeem-your-corning-life-sciences-promotion/thank-you.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/registration-3d-cell-culture-summit-roadshow-2026.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/request-biop-tech-consult.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/request-corning-hyperstack-consultation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/robotic-tips-sample-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/sample-request-corning-stripette-serological-pipets.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/sample-request-corning-u-shaped-flasks.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/serum-technical-team-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/serum-whitepaper-solving-traceability-challenges.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/social-registration-3d-cell-culture-summit-roadshow-2026.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-25-bio-vendor-showcase-georgia-tech.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-25-musc-hollings-cancer-center.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-5-15-pr-supporting-scientific-journey.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-arkansas-state.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-bt-accounts-vendor.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-cdc-emory1.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-cell-therapy-symposium-2025.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-ct-accounts-vendor.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-dph-des-vendor-show.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-duke-april-2026.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-georgetown-show-2025.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-georgia-state-vendor-psc-building.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-haleon-vendor-show.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-hb-accounts-vendor.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-incyte.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-ja-accounts-vendor.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-jj-biomarke.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-julie-le-accounts.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-life-science-tech-expo-ca.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-mariam-accounts-vendor.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-merck-chemical-show.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-ml-accounts-vendor.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-musc-dd.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-musc-hollings-cancer-center1.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-north-carolina-state.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-petit-science-center.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-salk-2025.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-supacha-accounts.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-uams.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-uc-systemwide-bioengineering-symposium.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-ucsd-2025.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-university-case-western-2025.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-university-indiana-2025.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-university-michigan-dept-health-human-services.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-unt-hsc.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-unt.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-upenn-april-2026.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-usc-research-core-25.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-uva-life-science-exhibit-show.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-uva-show-october.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-vcu-cookie-show.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-vcu-march-2026.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/tableshow-wake-forest.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/taking-cell-culture-into-next-dimension-supacha.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/technical-guide-waste-disposal-sustainability-lab.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/technical-seminar-fisher-scientific-cls-ny-2026.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/trends-precision-medicine-cancer.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/uic-3d-cell-culture-seminar.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/we-get-you-a-guide-for-identifying-and-correcting-common-cell-growth-problems-with-adherent-cells/thank-you.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/we-get-you-guide-for-cryogenically-storing-animal-cell-cultures/thank-you.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/wf-mv-ccc-confirmation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-a-guide-to-adherent-scale-up.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-bench-bedside-trends-regenerative-medicine.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-guide-seeding-expanding-harvesting-stem-cells.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-guide-to-extracellular-vesicles.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/whitepaper-introductory-guide-cell-culture-basics/thank-you.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webinars.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  }
};

const parsers = {
  'hero-banner': heroBannerParser,
  'form': formParser,
  'columns-form': columnsFormParser,
  'cards-horizontal': cardsHorizontalParser,
  'callout': calloutParser,
  'columns-text': columnsTextParser,
  'embed-video': embedVideoParser,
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
