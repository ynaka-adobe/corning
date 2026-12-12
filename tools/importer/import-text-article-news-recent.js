/* eslint-disable */
/* global WebImporter */

import heroBannerParser from './parsers/hero-banner.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "text-article-news-recent",
  "urls": [
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/01/news_center_news_releases_2015_2015010201.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/01/news_center_news_releases_2015_2015010601.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/01/news_center_news_releases_2015_2015010701.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/01/news_center_news_releases_2015_2015010901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/01/news_center_news_releases_2015_2015012701.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/01/specialtymaterials_news_center_news_releases_2015_2015012201.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/02/news_center_news_releases_2015_2015020301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/02/news_center_news_releases_2015_2015020501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/02/news_center_news_releases_2015_2015020601.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/02/news_center_news_releases_2015_2015020901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/02/products_services_afr_news_center_news_releases_2015_2015020401.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/03/news_center_news_releases_2015_2015030301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/03/news_center_news_releases_2015_2015033101.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/04/news_center_news_releases_2015_2015040101.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/04/news_center_news_releases_2015_2015040601.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/04/news_center_news_releases_2015_2015041301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/04/news_center_news_releases_2015_2015042801.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/04/news_center_news_releases_2015_2015042901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/04/news_center_news_releases_2015_2015042902.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/04/news_center_news_releases_2015_2015043001.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/05/news_center_news_releases_2015_2015050601.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/06/corning-agrees-to-purchase-gerresheimers-pharmaceutical-glass-tubing-business.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/06/corning-and-nitech-demonstrate-an-integrated-continuous-flow-chemical-manufacturing-process.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/06/corning-announces-evolution-in-large-gen-size-glass-at-SID-2015.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/06/corning-ceo-honors-the-companys-class-of-40-and-class-of-65.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/06/corning-introduces-corning-lotus-nxt-glass.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/06/corning-to-invest-in-lcd-glass-substrate-finishing-facility-in-chongqing.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/06/tianma-chooses-corning-lotus-nxt-glass-for-two-new-models.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/07/corning-announces-2-billion-share-repurchase-program.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/07/corning-announces-second-quarter-core-sales-of-two-and-a-half-billion.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/07/corning-announces-series-of-management-promotions.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/07/corning-gorilla-glass-helps-meizu-make-its-slimmest-smartphone-yet.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/07/corning-introduces-edge8-solutions-for-data-centers.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/07/corning-optical-assembly-key-component-of-nasas-new-horizons-mission-past-pluto.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/07/james-flaws-to-retire-as-corning-vice-chairman-and-chief-financial-officer.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/08/corning-showcases-advanced-glass-innovations-at-touch-taiwan-2015.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/08/obi-worldphone-latest-to-adopt-corning-gorilla-glass-four-for-new-smartphones.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/09/news-advisory-sec-filing.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/10/corning-announces-accelerated-share-repurchase.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/10/corning-declares-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/10/corning-lotus-nxt-glass-chosen-for-samsung-displays-ltps-oled-line.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/10/corning-one-wireless-platform-enables-best-in-class-fan-experience-at-texas-a-and-m-kyle-field-stadium.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/10/corning-provides-reference-materials-for-strategic-and-capital-allocation-framework.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/10/corning-reports-third-quarter-2015-results-and-announces-strategic-and-capital-allocation-framework-designed-to-return-more-than-10-billion-to-shareholders-through-2019.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/11/corning-completes-acquisition-of-gerresheimers-pharmaceutical-glass-tubing-business-companies-form-equity-venture-to-accelerate-corning-innovations.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/11/corning-named-top-vendor-of-distributed-antenna-systems-by-abi-research.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/12/corning-and-duke-energy-strike-twenty-five-year-solar-energy-pact.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/12/corning-and-nalas-announce-the-first-advanced-flow-reactor-lab-in-the-united-states.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/12/corning-incorporated-announces-strategic-realignment-of-interest-in-dow-corning-corporation.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/12/corning-iris-glass-chosen-for-letvs-new-super-tv-max-seventy.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/12/corning-to-invest-in-lcd-glass-substrate-facility-in-hefei.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/12/ford-gt-first-production-vehicle-to-use-lightweight-corning-gorilla-glass-for-windshield.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/01/corning-reports-fourth-quarter-and-full-year-financial-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/01/corning-to-showcase-vision-for-advanced-glass-technologies-at-ces-2016.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/01/saint-gobain-and-corning-announce-new-joint-venture-to-produce-lightweight-glazing-for-the-automotive-market.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/02/corning-and-altechna-r-and-d-pursue-new-laser-glass-processing-technologies.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/02/corning-announces-dividend-increase-as-it-continues-to-execute-the-companys-new-strategy-and-capital-allocation-framework.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/02/corning-expanding-high-purity-fused-silica-finishing-capabilities-in-asia.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/02/corning-new-vision-display-to-offer-new-screen-protector-designs.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/03/corning-named-energy-star-partner-of-the-year.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/03/eight-corning-sites-named-epa-challenge-for-industry-achievers.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/04/corning-and-ford-deliver-joint-research-on-lightweight-glass-solutions.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/04/corning-and-ford-to-deliver-joint-research-on-lightweight-glass-solutions-at-sae-world-congress-and-exhibition.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/04/corning-announces-first-quarter-2016-financial-performance.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/04/corning-announces-oled-lighting-design-open-innovation-contest.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/04/corning-ceo-addresses-shareholders-at-annual-meeting.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/04/corning-collaborates-with-acer-to-bring-vibrant-corning-gorilla-glass-to-the-mobile-consumer-electronics-market.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/04/corning-declares-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/04/corning-expands-cover-glass-portfolio-with-vibrant-corning-gorilla-glass.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/05/corning-announces-extension-of-tender-offer-for-shares-of-afop.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/05/corning-international-k-k-reaches-settlement-with-us-department-of-justice-regarding-pricing-of-certain-automotive-products.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/05/corning-iris-glass-named-a-display-component-of-the-year-by-society-for-information-display.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/05/corning-showcases-advanced-glass-innovations-at-display-week-2016.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/06/corning-announces-investment-in-versalume-llc.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/06/corning-ceo-honors-the-companys-class-of-41-and-class-of-66.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/06/corning-completes-tender-offer-to-acquire-alliance-fiber-optic-products-inc.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/06/corning-incorporated-completes-strategic-realignment-of-interest-in-dow-corning-corporation.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/07/corning-announces-second-quarter-2016-financial-performance.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/07/corning-declares-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/07/corning-unveils-corning-gorilla-glass-5.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/08/corning-showcases-advanced-glass-innovations-at-touch-taiwan-2016.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/08/corning-unveils-corning-gorilla-glass-sr.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/09/corning-and-oledworks-announce-winners-of-oled-lighting-design-contest.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/09/corning-gorilla-glass-for-automotive-featured-in-curved-cover-lens-applications-at-the-paris-motor-show.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/09/corning-recognized-for-excellence-by-daimler-trucks-north-america.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/09/corning-research-center-celebrates-a-decade-in-taiwan-with-forum-on-innovation.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/10/corning-announces-third-quarter-2016-financial-performance.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/10/corning-declares-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/12/corning-acquires-stran-technologies.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/12/corning-announces-new-4-billion-share-repurchase-program.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/12/corning-makes-equity-investment-in-menlo-micro.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/12/new-emission-standards-drive-global-demand-for-corning-duratrap-gc-gasoline-particulate-filters.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/01/corning-honored-with-technology-and-engineering-emmy-award.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/01/corning-reports-fourth-quarter-and-full-Year-2016-financial-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/01/corning-to-feature-evolution-of-glass-age-vision-at-ces-2017.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/01/corning-unveils-vision-for-ultimate-driving-experience-at-ces-2017.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/02/corning-announces-quarterly-dividend-increase.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/02/corning-works-with-micromax-to-deliver-corning-gorilla-glass.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/03/corning-announces-lab-reactor-system-at-annual-reactor-technology-conference.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/03/corning-to-showcase-optical-fiber-cable-innovation-at-the-2017-optical-networking-and-communication-conference.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/03/cornings-latest-cabling-innovation-honored-by-2017-lightwave.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/04/corning-declares-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/04/corning-holds-annual-meeting-of-shareholders.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/04/corning-named-2017-energy-star-partner-of-the-year.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/04/corning-reports-first-quarter-2017-financial-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/04/two-corning-sites-named-epa-challenge-for-industry-achievers.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/04/verizon-agrees-to-1-point-05-billion-dollar-three-year-minimum-purchase-agreement-with-corning-for-next-generation-optical-solutions.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/05/corning-debuts-dashboard-prototype-featuring-corning-gorilla-glass-for-automotive-interiors-at-sids-display-week.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/05/corning-lotus-nxt-glass-chosen-for-samsung-displays-flexible-ltps-oled-line.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/06/corning-gorilla-glass-five-chosen-for-essential-products-first-smartphone.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/06/corning-launches-multiuse-platform-to-cost-effectively-prepare-networks-for-4G-densification-and-5G.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/06/corning-wins-data-center-cabling-product-of-the-year-at-dcs-awards-for-fifth-straight-year.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/07/corning-acquires-spidercloud-wireless.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/07/corning-and-stevanato-group-enter-new-agreement-to-supply-new-corning-valor-glass-to-the-pharmaceutical-packaging-market.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/07/corning-declares-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/07/corning-reports-second-quarter-2017-financial-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/07/merck-and-pfizer-collaborate-with-corning-to-modernize-pharmaceutical-glass-packaging.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/08/corning-duratrap-gc-filters-selected-by-groupe-psa-for-exclusive-supply-to-award-winning-puretech-engine-platform.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/08/corning-incorporated-prices-78-billion-of-yen-denominated-senior-notes.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/08/corning-marks-50th-anniversary-of-oneonta-manufacturing-operations0.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/09/corning-celebrates-its-1-billionth-kilometer-of-optical-fiber.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/09/corning-showcases-advanced-glass-technologies-at-touch-taiwan0.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/09/youngy-group-and-corning-form-joint-venture.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/10/corning-declares-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/10/corning-to-showcase-latest-in-pharmaceutical-glass-technologies-at-cphi-worldwide-in-frankfurt-germany.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/10/cornings-optical-innovations-garner-awards-globally.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/11/corning-adding-jobs-to-manufacture-new-valor-glass-in-new-york.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/11/corning-and-university-of-liege-announce-first-advanced-flow-reactor-qualified-lab-in-europe.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/12/corning-to-acquire-substantially-all-of-3ms-communication-markets-division.html"
  ],
  "description": "News release from 2015 on: title band and breadcrumb, then long-form body copy, no hero image",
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
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/02/news_center_news_releases_2015_2015020501.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/02/products_services_afr_news_center_news_releases_2015_2015020401.html": [
          "body > main > div.page > div > div:nth-child(1)"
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
      "blocks": [],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/01/news_center_news_releases_2015_2015010601.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/01/news_center_news_releases_2015_2015010701.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/01/news_center_news_releases_2015_2015010901.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/01/news_center_news_releases_2015_2015012701.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/01/specialtymaterials_news_center_news_releases_2015_2015012201.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/02/news_center_news_releases_2015_2015020301.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/02/news_center_news_releases_2015_2015020601.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/02/products_services_afr_news_center_news_releases_2015_2015020401.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/04/news_center_news_releases_2015_2015040101.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/04/news_center_news_releases_2015_2015040601.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/04/news_center_news_releases_2015_2015041301.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/04/news_center_news_releases_2015_2015042901.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/05/news_center_news_releases_2015_2015050601.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/06/corning-agrees-to-purchase-gerresheimers-pharmaceutical-glass-tubing-business.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/06/corning-announces-evolution-in-large-gen-size-glass-at-SID-2015.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/06/corning-ceo-honors-the-companys-class-of-40-and-class-of-65.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/06/corning-introduces-corning-lotus-nxt-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/06/corning-to-invest-in-lcd-glass-substrate-finishing-facility-in-chongqing.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/06/tianma-chooses-corning-lotus-nxt-glass-for-two-new-models.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/07/corning-announces-2-billion-share-repurchase-program.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/07/corning-announces-second-quarter-core-sales-of-two-and-a-half-billion.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/07/corning-gorilla-glass-helps-meizu-make-its-slimmest-smartphone-yet.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/07/corning-introduces-edge8-solutions-for-data-centers.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/07/corning-optical-assembly-key-component-of-nasas-new-horizons-mission-past-pluto.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/07/james-flaws-to-retire-as-corning-vice-chairman-and-chief-financial-officer.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/08/obi-worldphone-latest-to-adopt-corning-gorilla-glass-four-for-new-smartphones.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/10/corning-lotus-nxt-glass-chosen-for-samsung-displays-ltps-oled-line.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/10/corning-one-wireless-platform-enables-best-in-class-fan-experience-at-texas-a-and-m-kyle-field-stadium.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/11/corning-completes-acquisition-of-gerresheimers-pharmaceutical-glass-tubing-business-companies-form-equity-venture-to-accelerate-corning-innovations.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/12/corning-and-duke-energy-strike-twenty-five-year-solar-energy-pact.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/12/corning-and-nalas-announce-the-first-advanced-flow-reactor-lab-in-the-united-states.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/12/corning-incorporated-announces-strategic-realignment-of-interest-in-dow-corning-corporation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/12/corning-iris-glass-chosen-for-letvs-new-super-tv-max-seventy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2015/12/corning-to-invest-in-lcd-glass-substrate-facility-in-hefei.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/03/eight-corning-sites-named-epa-challenge-for-industry-achievers.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2016/06/corning-incorporated-completes-strategic-realignment-of-interest-in-dow-corning-corporation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/04/corning-declares-quarterly-dividend.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/04/corning-holds-annual-meeting-of-shareholders.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/07/corning-acquires-spidercloud-wireless.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/07/merck-and-pfizer-collaborate-with-corning-to-modernize-pharmaceutical-glass-packaging.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2017/10/corning-to-showcase-latest-in-pharmaceutical-glass-technologies-at-cphi-worldwide-in-frankfurt-germany.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  }
};

const parsers = {
  'hero-banner': heroBannerParser,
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
