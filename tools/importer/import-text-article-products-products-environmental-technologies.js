/* eslint-disable */
/* global WebImporter */

import embedVideoParser from './parsers/embed-video.js';
import columnsMediaParser from './parsers/columns-media.js';
import heroBannerParser from './parsers/hero-banner.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import newsListControlsParser from './parsers/news-list-controls.js';
import tabsContentParser from './parsers/tabs-content.js';
import calloutParser from './parsers/callout.js';
import tableDataParser from './parsers/table-data.js';
import searchResourceLibraryParser from './parsers/search-resource-library.js';
import columnsFormParser from './parsers/columns-form.js';
import formParser from './parsers/form.js';
import cardsHorizontalParser from './parsers/cards-horizontal.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "text-article-products-products-environmental-technologies",
  "urls": [
    "https://www.corning.com/worldwide/en/products/environmental-technologies/emissions-control/emissions-regulations.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/emissions-control/exhaust-system.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/emissions-control/vehicle-exhaust.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/emissions-control/what-is-a-ceramic-substrate.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/emissions-control/what-is-a-diesel-particulate-filter.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/emissions-control/what-is-a-gasoline-particulate-filter.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/articles.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/media-contacts.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2011/07/environmentaltechnologies_news_and_events_news_releases_2011_2011072101.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2011/09/environmentaltechnologies_news_and_events_news_releases_2011_2011091501.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2012/01/environmentaltechnologies_news_and_events_news_releases_2012_2012010301.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2012/05/environmentaltechnologies_news_and_events_news_releases_2012_20120051501_aspx.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2012/05/environmentaltechnologies_news_and_events_news_releases_2012_2012050701.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2013/04/corning-announces-expansion-of-clean-air-products-facilities.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2013/09/environmentaltechnologies_news_and_events_news_releases_2013_2013092001.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2013/10/environmentaltechnologies_news_and_events_news_releases_2013_2013103102.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2014/10/environmentaltechnologies_news_and_events_news_releases_2014_2014103001.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2015/02/environmentaltechnologies_news_and_events_news_releases_2015_2015020501.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2015/11/corning-earns-2014-masters-of-quality-award-from-daimler-trucks-north-america.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2016/09/corning-to-lead-executive-session-at-36th-annual-fisita-world-automotive-congress.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2017/05/corning-to-invest-in-additional-manufacturing-in-hefei-.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2017/09/corning-recognized-among-top-2017-u-s--suppliers-by-cummins-.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2018/01/corning-honored-with-environment-technology-of-the-year-award.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2019/07/volkswagen-honors-corning-as-a-top-global-supplier.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/products.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-particulate-filters.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-particulate-filters/corning-dura-trap-at-filters.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-particulate-filters/corning-dura-trap-gc-filters.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-substrates.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-substrates/corning-celcor-lfa-substrates.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-substrates/corning-celcor-substrates.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-substrates/corning-flora-substrates.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/case-for-3D-cell-culture.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/inforgraphics/evolution-of-cell-culture-with-3d-applications.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2023/01/advanced-therapies-week-2023.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2023/05/asgct-2023.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2023/09/2023-bioprocess-international.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/01/advanced-therapies-week-2024.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/02/slas-2024.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/05/isct-2024.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/10/3d-cell-culture-summit-2024.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/11/isevxtech-2024.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/01/2025-slas.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/04/aacr-2025.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/05/3d-tissue-models-summit.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/05/isct.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/07/corning-cell-culture-upscaling-workshop.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/07/mechanisms-and-models-of-cancer.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/09/2025-3d-summit.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/09/3d-cell-culture-summit-houston.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/10/3d-cell-culture-summit-cambridge.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/10/3d-cell-culture-summit-toronto.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/02/2026-slas.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/02/2026-word.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/04/aacr-2026.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/05/2026-isct.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/06/2026-bacell-3d.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/news-releases.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-cell-counter/terms-and-conditions.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/3D-spheroids.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resource-library.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resource-library/SDS-Viewer.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resource-library/search.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/Webforms/purecoat-rlaminin.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/advanced-synthetic-peptide-hydrogel-for-physiologically-relevant-3d-cell-culture-webinar.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/cell-culture-fundamentals-webinar.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/falcon-cell-culture-multi-flasks.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/fetal-bovine-serum/thank-you.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/download-certs.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/frequently-asked-questions/account-support-na.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/frequently-asked-questions/online-ordering-na.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/frequently-asked-questions/online-specials-promotions-na.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/tales-tips-and-teachable-moments-from-applications-support-veterans.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/achieving-high-yield-versatility-and-scalability-for-adherent-cell-culture-with-circulation-perfusion-systems.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/corning-matrices-and-cultureware-solutions-for-3d-cell-culture.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/videos/axygen-gel-documentation-system.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-cell-culture-updates.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-spheroids-simplified.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-low-base-microplates-sample-request.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/email-unsubscribe.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/falcon-cell-culture-multi-flasks.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/fbs-sample-reservation-australia-new-zealand-origin.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/fbs-sample-reservation-contact-form.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/high-content-screening-microplates.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/ascentfbr-terms-and-conditions-controller-system-and-software.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/ascentfbr-terms-and-conditions-services-maintenance-agreement.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/dl-terms-and-conditions.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/mediatech-terms-and-conditions.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/privacy-policy.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/technical-support.html",
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/terms-and-conditions.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/news-events.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/news-events/corning-licenses-its-velocity-coating-technology-to-expand-access.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/news-events/news-releases.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/Glass_Tubing_Compositions.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/Glass_Tubing_by_Application.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharma-glass-forum.html"
  ],
  "description": "Product-section article: title band and breadcrumb, then long-form body copy, no hero image (section products/environmental-technologies..products/pharmaceutical-technologies)",
  "blocks": [
    {
      "name": "embed-video",
      "instances": [
        "div.video.baseComponent",
        "div.openmodule.baseComponent",
        "div.htmlcontainer:has(iframe)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/environmental-technologies/emissions-control/exhaust-system.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/inforgraphics/evolution-of-cell-culture-with-3d-applications.html": [
          "#iframeWrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resource-library/SDS-Viewer.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/Webforms/purecoat-rlaminin.html": [
          "#iframeWrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/advanced-synthetic-peptide-hydrogel-for-physiologically-relevant-3d-cell-culture-webinar.html": [
          "#iframeWrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/cell-culture-fundamentals-webinar.html": [
          "#iframeWrapper"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/tales-tips-and-teachable-moments-from-applications-support-veterans.html": [
          "body > main > div.page > div > div:nth-child(5) > div.htmlcontainer > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/achieving-high-yield-versatility-and-scalability-for-adherent-cell-culture-with-circulation-perfusion-systems.html": [
          "body > main > div.page > div > div:nth-child(5) > div.htmlcontainer > div:nth-child(1) > iframe"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/technical-support.html": [
          "body > main > div.page > div > div:nth-child(5) > div.htmlcontainer"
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
        "https://www.corning.com/worldwide/en/products/environmental-technologies/emissions-control/vehicle-exhaust.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/products.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-particulate-filters/corning-dura-trap-at-filters.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/videos/axygen-gel-documentation-system.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/technical-support.html": [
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
        "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/articles.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/media-contacts.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2015/02/environmentaltechnologies_news_and_events_news_releases_2015_2015020501.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/products.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-particulate-filters/corning-dura-trap-at-filters.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-particulate-filters/corning-dura-trap-gc-filters.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-substrates/corning-celcor-lfa-substrates.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-substrates/corning-celcor-substrates.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-substrates/corning-flora-substrates.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/news-releases.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/3D-spheroids.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/Webforms/purecoat-rlaminin.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/at-the-bench/tales-tips-and-teachable-moments-from-applications-support-veterans.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/achieving-high-yield-versatility-and-scalability-for-adherent-cell-culture-with-circulation-perfusion-systems.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-spheroids-simplified.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/fbs-sample-reservation-australia-new-zealand-origin.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/fbs-sample-reservation-contact-form.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/high-content-screening-microplates.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/technical-support.html": [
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
        "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/articles.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div.carousel.multiple.order.slick-initialized.slick-slider"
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
        "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div:nth-child(1) > section.search-news",
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div:nth-child(1) > section.horizontal_group"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/news-events/news-releases.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div:nth-child(1) > section.search-news",
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div:nth-child(1) > section.horizontal_group"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/news-events/news-releases.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div:nth-child(1) > section.search-news",
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div:nth-child(1) > section.horizontal_group"
        ]
      }
    },
    {
      "name": "tabs-content",
      "instances": [
        "div.tabs.story > nav"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/environmental-technologies/products.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-particulate-filters/corning-dura-trap-at-filters.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/technical-support.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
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
        "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-particulate-filters.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_42-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_42-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_42-3"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-substrates.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_1a-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_1a-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_1a-1"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/3D-spheroids.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_30-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_30-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_30-3"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/support-main/technical-support.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_2a-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_2a-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_2a-3"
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
        "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-particulate-filters/corning-dura-trap-gc-filters.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_b55a-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-substrates/corning-celcor-lfa-substrates.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_55f6-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-substrates/corning-celcor-substrates.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_1dac-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/download-certs.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_db76-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/news-events/corning-licenses-its-velocity-coating-technology-to-expand-access.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_7743-1 > div.table-container"
        ]
      }
    },
    {
      "name": "search-resource-library",
      "instances": [],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/life-sciences/resource-library/search.html": [
          "#resource-library-page"
        ]
      }
    },
    {
      "name": "columns-form",
      "instances": [
        "div.inline-headingdesc > div.marketo__content"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/falcon-cell-culture-multi-flasks.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-cell-culture-updates.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-spheroids-simplified.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-low-base-microplates-sample-request.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/falcon-cell-culture-multi-flasks.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/fbs-sample-reservation-australia-new-zealand-origin.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/fbs-sample-reservation-contact-form.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/high-content-screening-microplates.html": [
          "#post-submission > div.inline-headingdesc > div"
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
        "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/email-unsubscribe.html": [
          "body > main > div.page > div > div:nth-child(5)"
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
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/news-events.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/Glass_Tubing_Compositions.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase > div > div > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/Glass_Tubing_by_Application.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div.cards-wrap"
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
        "columns-media",
        "cards-teaser",
        "news-list-controls",
        "tabs-content",
        "callout",
        "table-data",
        "search-resource-library",
        "columns-form",
        "form",
        "cards-horizontal"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/products/environmental-technologies/emissions-control/emissions-regulations.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/emissions-control/exhaust-system.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/emissions-control/vehicle-exhaust.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/emissions-control/what-is-a-ceramic-substrate.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/emissions-control/what-is-a-diesel-particulate-filter.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/emissions-control/what-is-a-gasoline-particulate-filter.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/articles.html": [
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
      "div.slick-track > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(16) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases.html": [
      "#news-loader",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2011/07/environmentaltechnologies_news_and_events_news_releases_2011_2011072101.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2011/09/environmentaltechnologies_news_and_events_news_releases_2011_2011091501.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2012/05/environmentaltechnologies_news_and_events_news_releases_2012_20120051501_aspx.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2012/05/environmentaltechnologies_news_and_events_news_releases_2012_2012050701.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2013/04/corning-announces-expansion-of-clean-air-products-facilities.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2013/09/environmentaltechnologies_news_and_events_news_releases_2013_2013092001.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2013/10/environmentaltechnologies_news_and_events_news_releases_2013_2013103102.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2014/10/environmentaltechnologies_news_and_events_news_releases_2014_2014103001.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2015/02/environmentaltechnologies_news_and_events_news_releases_2015_2015020501.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2015/11/corning-earns-2014-masters-of-quality-award-from-daimler-trucks-north-america.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2016/09/corning-to-lead-executive-session-at-36th-annual-fisita-world-automotive-congress.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2017/05/corning-to-invest-in-additional-manufacturing-in-hefei-.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2017/09/corning-recognized-among-top-2017-u-s--suppliers-by-cummins-.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2018/01/corning-honored-with-environment-technology-of-the-year-award.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/products.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-particulate-filters.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_42-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_42-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-particulate-filters/corning-dura-trap-at-filters.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-particulate-filters/corning-dura-trap-gc-filters.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-substrates.html": [
      "#rtp-storysnippetcards5e-par-storysnippetcards_1a-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_1a-3 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-substrates/corning-celcor-lfa-substrates.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-substrates/corning-celcor-substrates.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/products/ceramic-substrates/corning-flora-substrates.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/applications/cell-culture/3D-cell-culture/case-for-3D-cell-culture.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/inforgraphics/evolution-of-cell-culture-with-3d-applications.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2023/05/asgct-2023.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2024/05/isct-2024.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/01/2025-slas.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/05/isct.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/07/corning-cell-culture-upscaling-workshop.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/07/mechanisms-and-models-of-cancer.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/10/3d-cell-culture-summit-cambridge.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2025/10/3d-cell-culture-summit-toronto.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/02/2026-slas.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/02/2026-word.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/04/aacr-2026.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/events/2026/05/2026-isct.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/news-events/news-releases.html": [
      "#news-loader",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/equipment/corning-cell-counter/terms-and-conditions.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/products/microplates/3D-spheroids.html": [
      "#rtp-storysnippetcards5e-par-storysnippetcards_30-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_30-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resource-library/SDS-Viewer.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resource-library/search.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "a.btn.btn-primary",
      "div.facet-container__modal-header",
      "div.facet-container__modal-content"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/digital-campaign/cell-culture-fundamentals-webinar.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/download-certs.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/frequently-asked-questions/account-support-na.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/frequently-asked-questions/online-ordering-na.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/in-the-field/achieving-high-yield-versatility-and-scalability-for-adherent-cell-culture-with-circulation-perfusion-systems.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/stories/the-cutting-edge/corning-matrices-and-cultureware-solutions-for-3d-cell-culture.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/videos/axygen-gel-documentation-system.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-cell-culture-updates.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/3d-spheroids-simplified.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/corning-low-base-microplates-sample-request.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/email-unsubscribe.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/falcon-cell-culture-multi-flasks.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/fbs-sample-reservation-australia-new-zealand-origin.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/fbs-sample-reservation-contact-form.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/resources/webforms/high-content-screening-microplates.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/ascentfbr-terms-and-conditions-controller-system-and-software.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/ascentfbr-terms-and-conditions-services-maintenance-agreement.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/dl-terms-and-conditions.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/mediatech-terms-and-conditions.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/privacy-policy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/technical-support.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_2a-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_2a-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/life-sciences/support-main/terms-and-conditions.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/news-events.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/news-events/corning-licenses-its-velocity-coating-technology-to-expand-access.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/news-events/news-releases.html": [
      "#news-loader",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/Glass_Tubing_Compositions.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/Glass_Tubing_by_Application.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  }
};

const parsers = {
  'embed-video': embedVideoParser,
  'columns-media': columnsMediaParser,
  'hero-banner': heroBannerParser,
  'cards-teaser': cardsTeaserParser,
  'news-list-controls': newsListControlsParser,
  'tabs-content': tabsContentParser,
  'callout': calloutParser,
  'table-data': tableDataParser,
  'search-resource-library': searchResourceLibraryParser,
  'columns-form': columnsFormParser,
  'form': formParser,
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
