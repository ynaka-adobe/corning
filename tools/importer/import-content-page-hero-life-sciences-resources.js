/* eslint-disable */
/* global WebImporter */

import heroBannerParser from './parsers/hero-banner.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import cardsHorizontalParser from './parsers/cards-horizontal.js';
import embedVideoParser from './parsers/embed-video.js';
import cardsTileParser from './parsers/cards-tile.js';
import calloutParser from './parsers/callout.js';
import tabsContentParser from './parsers/tabs-content.js';
import columnsMediaParser from './parsers/columns-media.js';
import tableDataParser from './parsers/table-data.js';
import carouselHeroParser from './parsers/carousel-hero.js';
import columnsPromoParser from './parsers/columns-promo.js';
import columnsFormParser from './parsers/columns-form.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "content-page-hero-life-sciences-resources",
  "urls": [
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/3d-cell-culture.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/Webforms.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/aacr-2025-watch-on-demand.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/announcements/a-letter-from-ronald-verkleeren.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/announcements/customer-faq.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/axygen-brand-products.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/corning-brand-products.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/corning-brand-products/corning-175-overview.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/corning-brand-products/corning-175-overview/a-spirit-of-innovation.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/corning-brand-products/corning-175-overview/making-a-difference.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/corning-brand-products/corning-175-overview/shaping-the-next-175-years.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-centrifuge-tubes.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-liquid-handling.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-pipets.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/pyrex-anniversary.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/pyrex-brand-products.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/trueline-lab.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/corning-lab-essentials.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/customer-help-and-support-center.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/axygen-maxrecovery-plus-technology.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/case-for-3D-cell-culture.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/cell-culture-fundamentals-e-book-download.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-cell-counter.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-cell-culture-fundamentals-masterclass-bundle.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-elplasia-technology.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-matrigel-matrix-and-collagen-availability-update.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-matrigel-matrix-and-collagen-availability-update/thank-you.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/cryogenic-storage.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/e-book-download-improving-scale-up-efficiency-form.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/fetal-bovine-serum.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/how-to-control-bacterial-contamination-and-other-unwelcome-micro.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/hyperflask.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/hyperstack.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/matrigel-matrix-3d-plates.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/media-cell-culture-ebook-bundle.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/organoid-models.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/organoid-models/lung-organoids.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/organoid-vs-spheroid-what-is-the-difference.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/organoid-vs-spheroid-what-is-the-difference/infographic.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/organoid-vs-spheroid-what-is-the-difference/poster-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/spheroid-models.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/what-is-killing-my-cell-cultures-troubleshooting-cell-growth-issues.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/your-guide-to-the-cryopreservation-of-cells.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/e-books-guides.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/frequently-asked-questions.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/frequently-asked-questions/customer-support-videos.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/infographics/adherent-vs-suspension-infographic.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/infographics/infographic-top-10-ways-to-reduce-contamination-risk.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/inforgraphics/evolution-of-cell-culture-with-3d-applications.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/environmental.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/ne-single-use-plastics-circular-sustainability-summit-on-demand-form/on-demand-gallery.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/package-recycle-program.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/products-and-packaging.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/social-responsibility.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/subscribe-sustainability-updates.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/matribot-guidelines.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/matribot-guidelines/software-download.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/matribot-guidelines/software-firmware-confirmation.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/matribot-guidelines/software-firmware-form-download.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/new-order-status-features.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/offers/request-poster-cell-culture-contamination.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/products-for-diagnostic-laboratories.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/products-for-diagnostic-laboratories/diagnostics-customization-form.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/softwarematribottest.html"
  ],
  "description": "Life Sciences resource page (guides, webforms, stories) that opens with a title banner over a photo, then mixed block sections",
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/3d-cell-culture.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/Webforms.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/aacr-2025-watch-on-demand.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/announcements/a-letter-from-ronald-verkleeren.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/announcements/customer-faq.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/axygen-brand-products.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/corning-brand-products.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/corning-brand-products/corning-175-overview.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/corning-brand-products/corning-175-overview/making-a-difference.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products.html": [
          "main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-centrifuge-tubes.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-liquid-handling.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-pipets.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/pyrex-anniversary.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/pyrex-brand-products.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/trueline-lab.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/corning-lab-essentials.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/customer-help-and-support-center.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/axygen-maxrecovery-plus-technology.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/case-for-3D-cell-culture.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/cell-culture-fundamentals-e-book-download.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-cell-counter.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-cell-culture-fundamentals-masterclass-bundle.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-elplasia-technology.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-matrigel-matrix-and-collagen-availability-update/thank-you.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/cryogenic-storage.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/e-book-download-improving-scale-up-efficiency-form.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/fetal-bovine-serum.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/hyperflask.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/hyperstack.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/matrigel-matrix-3d-plates.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/media-cell-culture-ebook-bundle.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/organoid-models.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(14)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/organoid-models/lung-organoids.html": [
          "body > main > div:nth-of-type(2) > div > div:nth-of-type(2)",
          "div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/organoid-vs-spheroid-what-is-the-difference.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/organoid-vs-spheroid-what-is-the-difference/infographic.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/organoid-vs-spheroid-what-is-the-difference/poster-request.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/spheroid-models.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/what-is-killing-my-cell-cultures-troubleshooting-cell-growth-issues.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/e-books-guides.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/frequently-asked-questions.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/frequently-asked-questions/customer-support-videos.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/infographics/adherent-vs-suspension-infographic.html": [
          "#rtp-banner-banner-par-bannercontainer_a3bf > div.banner-item__media.banner-item__media-default"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/infographics/infographic-top-10-ways-to-reduce-contamination-risk.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/inforgraphics/evolution-of-cell-culture-with-3d-applications.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/environmental.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/ne-single-use-plastics-circular-sustainability-summit-on-demand-form/on-demand-gallery.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/package-recycle-program.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/products-and-packaging.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/social-responsibility.html": [
          "main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/subscribe-sustainability-updates.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/matribot-guidelines/software-download.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/matribot-guidelines/software-firmware-confirmation.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/matribot-guidelines/software-firmware-form-download.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/new-order-status-features.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/offers/request-poster-cell-culture-contamination.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/products-for-diagnostic-laboratories.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/products-for-diagnostic-laboratories/diagnostics-customization-form.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/softwarematribottest.html": [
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/3d-cell-culture.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/axygen-brand-products.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/corning-brand-products/corning-175-overview.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products.html": [
          "main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div.cards-wrap",
          "main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-centrifuge-tubes.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-liquid-handling.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-pipets.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/pyrex-brand-products.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/customer-help-and-support-center.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/axygen-maxrecovery-plus-technology.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-cell-counter.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-cell-culture-fundamentals-masterclass-bundle.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-elplasia-technology.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/fetal-bovine-serum.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/hyperstack.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/matrigel-matrix-3d-plates.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/organoid-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(12) > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/organoid-models/lung-organoids.html": [
          "div > div:nth-child(5) > div:nth-child(2) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "div > div.cards-wrap",
          "div > div:nth-child(5) > div:nth-child(4) > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/spheroid-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/e-books-guides.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/environmental.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/products-and-packaging.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > div > div.cards-wrap"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/3d-cell-culture.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/axygen-brand-products.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div.cards-wrap > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div.cards-wrap > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div.cards-wrap > div > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-centrifuge-tubes.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div.cards-wrap > div > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-pipets.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div.cards-wrap > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div.cards-wrap > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div.cards-wrap > div > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/customer-help-and-support-center.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-cell-culture-fundamentals-masterclass-bundle.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > div > div.cards-wrap > div > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/hyperflask.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/media-cell-culture-ebook-bundle.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/e-books-guides.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > div > div.cards-wrap > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > div > div.cards-wrap > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > div > div.cards-wrap > div > div > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/environmental.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div:nth-child(1) > div.cards > div > div > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div:nth-child(1) > div.cards > div > div > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div:nth-child(1) > div.cards > div > div > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div:nth-child(1) > div.cards > div > div > div > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/package-recycle-program.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/aacr-2025-watch-on-demand.html": [
          "body > main > div.page > div > div:nth-child(5) > div.htmlcontainer"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/corning-lab-essentials.html": [
          "body > main > div.page > div > div:nth-child(5) > div.htmlcontainer"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-cell-culture-fundamentals-masterclass-bundle.html": [
          "#iframeWrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/frequently-asked-questions/customer-support-videos.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/infographics/infographic-top-10-ways-to-reduce-contamination-risk.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/inforgraphics/evolution-of-cell-culture-with-3d-applications.html": [
          "#iframeWrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/ne-single-use-plastics-circular-sustainability-summit-on-demand-form/on-demand-gallery.html": [
          "body > main > div.page > div > div:nth-child(5) > div.openmodule.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/products-and-packaging.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9)"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/axygen-brand-products.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-liquid-handling.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/fetal-bovine-serum.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/media-cell-culture-ebook-bundle.html": [
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase > div > div > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/organoid-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/infographics/adherent-vs-suspension-infographic.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > div > div > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/infographics/infographic-top-10-ways-to-reduce-contamination-risk.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/products-for-diagnostic-laboratories.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/axygen-brand-products.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_67-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_67-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_67-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/corning-brand-products.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_e5-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_e5-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_e5-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_74-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_74-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_74-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_80-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_80-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_80-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-liquid-handling.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/pyrex-anniversary.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_23-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_23-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_23-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/pyrex-brand-products.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item",
          "#rtp-storysnippetcards5e-par-storysnippetcards_62-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_62-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_62-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/cryogenic-storage.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_65-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_65-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_65-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/hyperflask.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_66-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_66-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_66-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/matrigel-matrix-3d-plates.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_c0-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_c0-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_c0-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_90-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_90-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_90-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/spheroid-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/e-books-guides.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > div > div.cards-wrap > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > div > div.cards-wrap > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > div > div.cards-wrap > div > div > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > div > div.cards-wrap > div > div > div:nth-child(5)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > div > div.cards-wrap > div > div > div:nth-child(6)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap > div > div > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap > div > div > div:nth-child(5)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap > div > div > div:nth-child(6)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap > div > div > div:nth-child(7)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap > div > div > div:nth-child(8)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap > div > div > div:nth-child(9)"
        ]
      }
    },
    {
      "name": "tabs-content",
      "instances": [
        "div.tabs.story > nav"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-centrifuge-tubes.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-liquid-handling.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-cell-counter.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-elplasia-technology.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/hyperflask.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/hyperstack.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > div > div > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/matrigel-matrix-3d-plates.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/organoid-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(13) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/spheroid-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/infographics/adherent-vs-suspension-infographic.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/products-and-packaging.html": [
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-centrifuge-tubes.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-liquid-handling.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/axygen-maxrecovery-plus-technology.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-cell-counter.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-elplasia-technology.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/hyperflask.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/hyperstack.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > div > div > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/matrigel-matrix-3d-plates.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/organoid-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(13) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/spheroid-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/infographics/adherent-vs-suspension-infographic.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/products-and-packaging.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-pipets.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_6681-1 > div.table-container"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/pyrex-anniversary.html": [
          "body > main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/organoid-models.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/social-responsibility.html": [
          "main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/customer-help-and-support-center.html": [
          "body > main > div.page > div > div:nth-child(5) > div.multicolumnLayout.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-elplasia-technology.html": [
          "body > main > div.page > div > div:nth-child(5) > div.multicolumnLayout.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/hyperflask.html": [
          "#carouselItems"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/spheroid-models.html": [
          "#carouselItems"
        ]
      }
    },
    {
      "name": "columns-form",
      "instances": [
        "div.inline-headingdesc > div.marketo__content"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/cell-culture-fundamentals-e-book-download.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/e-book-download-improving-scale-up-efficiency-form.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/organoid-vs-spheroid-what-is-the-difference/poster-request.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/subscribe-sustainability-updates.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/matribot-guidelines/software-firmware-form-download.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/offers/request-poster-cell-culture-contamination.html": [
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
        "cards-teaser",
        "cards-horizontal",
        "embed-video",
        "cards-tile",
        "callout",
        "tabs-content",
        "columns-media",
        "table-data",
        "carousel-hero",
        "columns-promo",
        "columns-form"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/3d-cell-culture.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/announcements/a-letter-from-ronald-verkleeren.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/announcements/customer-faq.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.slick-track > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/axygen-brand-products.html": [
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
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(16) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_67-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_67-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/corning-brand-products.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_e5-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_e5-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_e5-3 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_74-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_74-1 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/corning-brand-products/corning-175-overview.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cards__background--.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__background--.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube",
      "#rtp-storysnippetcards5e-par-storysnippetcards_80-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_80-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-centrifuge-tubes.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-liquid-handling.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/falcon-brand-products/falcon-pipets.html": [
      "div.threesixty-modal-container",
      "div.cards__background--smoke.has-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__background--smoke.has-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/pyrex-anniversary.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_23-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_23-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/pyrex-brand-products.html": [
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
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(16) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(17) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_62-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_62-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/brands/trueline-lab.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/corning-lab-essentials.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/customer-help-and-support-center.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.slick-track > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/axygen-maxrecovery-plus-technology.html": [
      "div.threesixty-modal-container",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/case-for-3D-cell-culture.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/cell-culture-fundamentals-e-book-download.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-cell-counter.html": [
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
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-cell-culture-fundamentals-masterclass-bundle.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-elplasia-technology.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container",
      "div.cards__background--.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__background--.no-bg > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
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
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/corning-matrigel-matrix-and-collagen-availability-update/thank-you.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/cryogenic-storage.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_65-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_65-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/fetal-bovine-serum.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/hyperflask.html": [
      "#rtp-storysnippetcards5e-par-storysnippetcards_66-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_66-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/hyperstack.html": [
      "div.tabbed_f320.tabbed > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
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
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/matrigel-matrix-3d-plates.html": [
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
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_90-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_90-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/media-cell-culture-ebook-bundle.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/organoid-models.html": [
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
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(12) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(12) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(12) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(12) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(12) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(12) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(12) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(12) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(12) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(12) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(12) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(12) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/organoid-models/lung-organoids.html": [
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
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/organoid-vs-spheroid-what-is-the-difference/poster-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/spheroid-models.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/e-books-guides.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/frequently-asked-questions.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/frequently-asked-questions/customer-support-videos.html": [
      "body.page_home.en_us > div:nth-child(11) > div:nth-child(1)"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/infographics/adherent-vs-suspension-infographic.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/environmental.html": [
      "div.video.video--youtube"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/package-recycle-program.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/products-and-packaging.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/social-responsibility.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/life-sciences-sustainability/subscribe-sustainability-updates.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/matribot-guidelines/software-download.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/matribot-guidelines/software-firmware-form-download.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/new-order-status-features.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/offers/request-poster-cell-culture-contamination.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/products-for-diagnostic-laboratories.html": [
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
  'embed-video': embedVideoParser,
  'cards-tile': cardsTileParser,
  'callout': calloutParser,
  'tabs-content': tabsContentParser,
  'columns-media': columnsMediaParser,
  'table-data': tableDataParser,
  'carousel-hero': carouselHeroParser,
  'columns-promo': columnsPromoParser,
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
