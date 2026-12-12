/* eslint-disable */
/* global WebImporter */

import heroBannerParser from './parsers/hero-banner.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import tableDataParser from './parsers/table-data.js';
import calloutParser from './parsers/callout.js';
import tabsContentParser from './parsers/tabs-content.js';
import columnsMediaParser from './parsers/columns-media.js';
import cardsTileParser from './parsers/cards-tile.js';
import carouselHeroParser from './parsers/carousel-hero.js';
import cardsHorizontalParser from './parsers/cards-horizontal.js';
import columnsTextParser from './parsers/columns-text.js';
import heroInvestorParser from './parsers/hero-investor.js';
import embedVideoParser from './parsers/embed-video.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "content-page-hero-company",
  "urls": [
    "https://www.corning.com/worldwide/en/about-us/2020-annual-report.html",
    "https://www.corning.com/worldwide/en/about-us/2020-annual-report/2020-shareholder-letter.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/avery-nelson--iii.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/edward-schlesinger.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/achieving-manufacturing-excellence.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/art---science---innovation.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/artists-make-better-scientists.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/building-blocks-evolution.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/building-relationships-that-drive-personal-and-business-growth.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/celebrating-failures-day-dead.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/designing-in-quality.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/getting-most-mature-businesses.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/recipe-for-success.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/tech-talent.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/the-periodic-tables-untapped-potential-will-keep-chemistry-exciting.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/jaymin-amin.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/john-z--zhang.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/lewis-a--steverson.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/li-fang.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/michael-p-oday.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/michaune-tillman.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/michelle-gullo.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ronald-l--verkleeren.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/soumya-seetharam.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/stefan-becker.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/wendell-p--weeks.html",
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-people.html",
    "https://www.corning.com/worldwide/en/about-us/corning-business-segments.html",
    "https://www.corning.com/worldwide/en/about-us/corporate-citizenship/commitment-to-environmental-protection.html",
    "https://www.corning.com/worldwide/en/about-us/corporate-citizenship/commitment-to-environmental-protection/management-system.html",
    "https://www.corning.com/worldwide/en/about-us/corporate-citizenship/corning-safety-health-policy.html",
    "https://www.corning.com/worldwide/en/about-us/corporate-citizenship/energy-management.html",
    "https://www.corning.com/worldwide/en/about-us/guthrie-centerway-guthrie-clinic-north.html",
    "https://www.corning.com/worldwide/en/about-us/guthrie-centerway-guthrie-clinic-north/contact-information.html",
    "https://www.corning.com/worldwide/en/about-us/investor-relations.html",
    "https://www.corning.com/worldwide/en/about-us/investor-relations/2019-annual-report-sustainability.html",
    "https://www.corning.com/worldwide/en/about-us/investor-relations/2021-annual-meeting.html",
    "https://www.corning.com/worldwide/en/about-us/investor-relations/2021-annual-report.html",
    "https://www.corning.com/worldwide/en/about-us/investor-relations/2022-annual-meeting.html",
    "https://www.corning.com/worldwide/en/about-us/investor-relations/2023-annual-meeting.html",
    "https://www.corning.com/worldwide/en/about-us/investor-relations/2026-annual-meeting.html",
    "https://www.corning.com/worldwide/en/about-us/post-creek-study-area.html",
    "https://www.corning.com/worldwide/en/about-us/post-creek-study-area/community-involvement.html",
    "https://www.corning.com/worldwide/en/about-us/post-creek-study-area/contact-information.html",
    "https://www.corning.com/worldwide/en/about-us/post-creek-study-area/study-information.html",
    "https://www.corning.com/worldwide/en/careers/azsolar.html",
    "https://www.corning.com/worldwide/en/careers/cable.html",
    "https://www.corning.com/worldwide/en/careers/diversity.html",
    "https://www.corning.com/worldwide/en/careers/fiber.html",
    "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/korean-community.html",
    "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/lgbtq-erg.html",
    "https://www.corning.com/worldwide/en/careers/our-people/2025/kirstin-walter.html",
    "https://www.corning.com/worldwide/en/careers/our-people/mary-edwards.html",
    "https://www.corning.com/worldwide/en/careers/our-people/racelis-acosta.html",
    "https://www.corning.com/worldwide/en/careers/solar.html",
    "https://www.corning.com/worldwide/en/careers/terms-fairport.html",
    "https://www.corning.com/worldwide/en/careers/terms.html",
    "https://www.corning.com/worldwide/en/careers/welcome-to-corning.html"
  ],
  "description": "Company, careers and sustainability page that opens with a title banner over a photo, then mixed block sections",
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
        "https://www.corning.com/worldwide/en/about-us/2020-annual-report.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/about-us/2020-annual-report/2020-shareholder-letter.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/company-profile.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/avery-nelson--iii.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/edward-schlesinger.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/celebrating-failures-day-dead.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/jaymin-amin.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/john-z--zhang.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/lewis-a--steverson.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/li-fang.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/michael-p-oday.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/michaune-tillman.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/michelle-gullo.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ronald-l--verkleeren.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/soumya-seetharam.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/stefan-becker.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/wendell-p--weeks.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/company-profile/our-people.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/corning-business-segments.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/corporate-citizenship/commitment-to-environmental-protection.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/corporate-citizenship/commitment-to-environmental-protection/management-system.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/corporate-citizenship/corning-safety-health-policy.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/corporate-citizenship/energy-management.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/about-us/guthrie-centerway-guthrie-clinic-north.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/guthrie-centerway-guthrie-clinic-north/contact-information.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations/2019-annual-report-sustainability.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations/2021-annual-meeting.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations/2021-annual-report.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations/2022-annual-meeting.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations/2023-annual-meeting.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations/2026-annual-meeting.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/post-creek-study-area.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/post-creek-study-area/community-involvement.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/post-creek-study-area/contact-information.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/post-creek-study-area/study-information.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/careers/azsolar.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/careers/cable.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/careers/diversity.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/careers/fiber.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/korean-community.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/lgbtq-erg.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/kirstin-walter.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/mary-edwards.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/racelis-acosta.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/careers/solar.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/careers/terms-fairport.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/careers/terms.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/careers/welcome-to-corning.html": [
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
        "https://www.corning.com/worldwide/en/about-us/2020-annual-report.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10) > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/about-us/2020-annual-report/2020-shareholder-letter.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations.html": [
          "#_ctrl0_ctl43_divModuleContainer > div > div > div > div > div.boxes"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations/2021-annual-meeting.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations/2022-annual-meeting.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations/2023-annual-meeting.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations/2026-annual-meeting.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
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
        "https://www.corning.com/worldwide/en/about-us/2020-annual-report.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6)"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations/2021-annual-report.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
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
        "https://www.corning.com/worldwide/en/about-us/2020-annual-report.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations.html": [
          "#_ctrl0_ctl51_divModuleContainer > div > div.evergreen-container.evergreen-container--inner > div > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations/2021-annual-report.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_af-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_af-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_af-3"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations/2022-annual-meeting.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_c6-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_c6-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_c6-3"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations/2023-annual-meeting.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_fe-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_fe-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_fe-3"
        ]
      }
    },
    {
      "name": "tabs-content",
      "instances": [
        "div.tabs.story > nav"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/about-us/2020-annual-report.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations.html": [
          "#_ctrl0_NavigationPaneContainer > div > div.NavigationPaneDiv8"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations/2021-annual-report.html": [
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
        "https://www.corning.com/worldwide/en/about-us/2020-annual-report.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations/2019-annual-report-sustainability.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations/2021-annual-report.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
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
        "https://www.corning.com/worldwide/en/about-us/2020-annual-report.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(13)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(14)"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations/2021-annual-report.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div.carousel.multiple.order.slick-initialized.slick-slider"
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
        "https://www.corning.com/worldwide/en/about-us/company-profile.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6)"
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
        "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights.html": [
          "body > main > div.page > div > div.container > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/careers/welcome-to-corning.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(4)"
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
        "https://www.corning.com/worldwide/en/about-us/corporate-citizenship/commitment-to-environmental-protection.html": [
          "body > main > div.page > div > div:nth-child(5) > div.grid-container"
        ],
        "https://www.corning.com/worldwide/en/about-us/investor-relations.html": [
          "#_ctrl0_ctl43_divModuleContainer > div > div > div > div > div.leadership-priorities > div",
          "#main-content > div > div.ContentPaneDiv3",
          "#_ctrl0_ctl48_divModuleContainer > div > div.evergreen-container.evergreen-container--inner > div"
        ]
      }
    },
    {
      "name": "hero-investor",
      "instances": [],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/about-us/investor-relations.html": [
          "#_ctrl0_EvergreenLayoutHeader > section.evergreen-section.evergreen-section--banner"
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
        "https://www.corning.com/worldwide/en/careers/azsolar.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/careers/cable.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div > div.content > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div > div.content > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div > div.content > div > div:nth-child(5)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div > div.content > div > div:nth-child(6)"
        ],
        "https://www.corning.com/worldwide/en/careers/fiber.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div > div.content > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div > div.content > div > div:nth-child(5)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div > div.content > div > div:nth-child(6)"
        ],
        "https://www.corning.com/worldwide/en/careers/solar.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2)"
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
        "callout",
        "tabs-content",
        "columns-media",
        "cards-tile",
        "carousel-hero",
        "cards-horizontal",
        "columns-text",
        "hero-investor",
        "embed-video"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/about-us/2020-annual-report.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(9) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(9) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(9) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(9) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(9) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(9) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(9) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(9) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(9) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(9) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(9) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(9) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(9) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(9) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(9) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(9) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(16) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(9) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(17) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(9) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(18) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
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
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(16) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/avery-nelson--iii.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/edward-schlesinger.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/achieving-manufacturing-excellence.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/art---science---innovation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/building-blocks-evolution.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/building-relationships-that-drive-personal-and-business-growth.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/celebrating-failures-day-dead.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/designing-in-quality.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/getting-most-mature-businesses.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/recipe-for-success.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ideas-and-insights/the-periodic-tables-untapped-potential-will-keep-chemistry-exciting.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/jaymin-amin.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/john-z--zhang.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/li-fang.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/michael-p-oday.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/michaune-tillman.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/michelle-gullo.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/ronald-l--verkleeren.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/soumya-seetharam.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/stefan-becker.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/company-profile/our-leadership/wendell-p--weeks.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/corning-business-segments.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/corporate-citizenship/commitment-to-environmental-protection.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/corporate-citizenship/energy-management.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/guthrie-centerway-guthrie-clinic-north.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/guthrie-centerway-guthrie-clinic-north/contact-information.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/investor-relations.html": [
      "#skip-link",
      "#onetrust-banner-sdk",
      "body.BodyBackground > div:nth-child(15) > div:nth-child(1)",
      "body.BodyBackground > div:nth-child(15) > div:nth-child(1)",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.evergreen-layout-header-overlay",
      "div.evergreen-section-overlay--banner"
    ],
    "https://www.corning.com/worldwide/en/about-us/investor-relations/2019-annual-report-sustainability.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/about-us/investor-relations/2021-annual-meeting.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/investor-relations/2021-annual-report.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_af-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_af-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/about-us/investor-relations/2022-annual-meeting.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_c6-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_c6-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/about-us/investor-relations/2023-annual-meeting.html": [
      "#rtp-storysnippetcards5e-par-storysnippetcards_fe-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_fe-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/about-us/post-creek-study-area.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/post-creek-study-area/contact-information.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/careers/azsolar.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/careers/cable.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/careers/fiber.html": [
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
  'callout': calloutParser,
  'tabs-content': tabsContentParser,
  'columns-media': columnsMediaParser,
  'cards-tile': cardsTileParser,
  'carousel-hero': carouselHeroParser,
  'cards-horizontal': cardsHorizontalParser,
  'columns-text': columnsTextParser,
  'hero-investor': heroInvestorParser,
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
