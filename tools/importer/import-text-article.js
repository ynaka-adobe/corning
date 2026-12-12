/* eslint-disable */
/* global WebImporter */

import heroJobSearchParser from './parsers/hero-job-search.js';
import columnsMediaParser from './parsers/columns-media.js';
import ctaBarParser from './parsers/cta-bar.js';
import jobListingParser from './parsers/job-listing.js';
import columnsTextParser from './parsers/columns-text.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import cardsHorizontalParser from './parsers/cards-horizontal.js';
import tabsContentParser from './parsers/tabs-content.js';
import heroBannerParser from './parsers/hero-banner.js';
import carouselHeroParser from './parsers/carousel-hero.js';
import embedVideoParser from './parsers/embed-video.js';
import calloutParser from './parsers/callout.js';
import formParser from './parsers/form.js';
import tableDataParser from './parsers/table-data.js';
import columnsPromoParser from './parsers/columns-promo.js';
import cardsArticleParser from './parsers/cards-article.js';
import newsListControlsParser from './parsers/news-list-controls.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "text-article",
  "urls": [
    "https://www.corning.com/worldwide/en/careers-aug-24/work-at-corning/interview-process.html",
    "https://www.corning.com/worldwide/en/careers.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/2019-intern-luncheon.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/CLS.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/CommsIntern.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/Functional-Rotational-Programs.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/commercial-operations-rotation-program.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/finance-rotational-program.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/human-resources-rotation.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/interns-anusha-mannava.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/interns-ashley-cates.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/interns-bryan-bridges.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/interns-carl-marcin.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/interns-isaiah-edmonds.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/interns-jacqueline-bernhelm.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/interns-jonathan-osei-owusu.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/interns-katie-ehemann.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/interns-kristen-venditti.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/interns-michael-ringquist.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/interns-navya-ramagirl.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/interns-rachel-dahlberg.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/interns-ravi-kyasaram.html",
    "https://www.corning.com/worldwide/en/careers/campus-programs/leadership-and-development-program.html",
    "https://www.corning.com/worldwide/en/careers/careers-resources/accommodations.html",
    "https://www.corning.com/worldwide/en/careers/careers-resources/data-privacy.html",
    "https://www.corning.com/worldwide/en/careers/employee-referral-program.html",
    "https://www.corning.com/worldwide/en/careers/life-at-corning.html",
    "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups.html",
    "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/womens-partnership-for-growth.html",
    "https://www.corning.com/worldwide/en/careers/our-people.html",
    "https://www.corning.com/worldwide/en/careers/our-people/2025/lorena-quintanilla.html",
    "https://www.corning.com/worldwide/en/careers/our-people/brady-thistle.html",
    "https://www.corning.com/worldwide/en/careers/our-people/hernandez-edith.html",
    "https://www.corning.com/worldwide/en/careers/our-people/jordan-greene.html",
    "https://www.corning.com/worldwide/en/careers/our-people/yoshi-shyu.html",
    "https://www.corning.com/worldwide/en/careers/summer-internship.html",
    "https://www.corning.com/worldwide/en/careers/veterans/adam-barrett.html",
    "https://www.corning.com/worldwide/en/careers/veterans/ben-amsler.html",
    "https://www.corning.com/worldwide/en/careers/veterans/melissa-perry.html",
    "https://www.corning.com/worldwide/en/careers/work-at-corning/benefits-compensation.html",
    "https://www.corning.com/worldwide/en/careers/work-at-corning/interview-process.html",
    "https://www.corning.com/worldwide/en/corning-is-here.html",
    "https://www.corning.com/worldwide/en/industries/consumer-electronics/connecting-indian-communities-with-corning-technology.html",
    "https://www.corning.com/worldwide/en/industries/consumer-electronics/corning-and-apple-announce-continued-collaboration/a-story-of-evolution-and-innovation-.html",
    "https://www.corning.com/worldwide/en/industries/consumer-electronics/corning-and-apple-announce-continued-collaboration/a-story-of-evolution-and-innovation-/harrodsburg-celebrates-65-years.html",
    "https://www.corning.com/worldwide/en/industries/consumer-electronics/rapid-adoption-of-corning--gorilla--glass-5-demonstrates-continu.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/contact-corning-advanced-flow-reactors.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/contact-us/contact-us-afr.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-advanced-flow-reactors-rapid-efficient-scaleup-air-disinfectant-production.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/products---advanced-flow-reactors.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/corning-willow-glass/willow-glass-resources.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/interior-architecture/collaboration-corning-glass-for-interior-architecture.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/ribbon-ceramics/Ribbon-Ceramics-FAQs.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/articles.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/ceramics-innovation-corner.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/ceramics-innovation-corner/low-expansion-ceramic-materials.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/fulcher_sabbatical_program/2015_Fulcher_Sabbatical.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/fulcher_sabbatical_program/2016_Fulcher_Sabbatical.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/fulcher_sabbatical_program/2017_Fulcher_Sabbatical.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/fulcher_sabbatical_program/2018_Fulcher_Sabbatical.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/fulcher_sabbatical_program/2021_Fulcher_Sabbatical.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/fulcher_sabbatical_program/2024_Fulcher_Sabbatical.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/global-labs-culture-of-innovation-corning.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/innovation-corner-video-gallery.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/scientist-profiles.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/transformative-innovation.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/ceramics/flexibility-matters.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/ceramics/what-is-cordierite.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/glass-ultimate-tool-materials-science.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/history-strengthening-glass.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/how-glass-made.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/optical-physics/light-manipulates-matter-lasers.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/optical-physics/semiconductors-quantum-computing.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/about/anthen-video.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/about/glass-the-quintessential-nanotech-material.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/about/jamie-and-adam-videos.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-in-the-built-environment.html",
    "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/connecting-indian-communities-with-corning-technology.html",
    "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/corning-and-apple-announce-continued-collaboration/a-story-of-evolution-and-innovation-.html",
    "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/corning-and-apple-announce-continued-collaboration/a-story-of-evolution-and-innovation-/harrodsburg-celebrates-65-years.html",
    "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/corning-and-apple-announce-continued-collaboration/a-story-of-evolution-and-innovation-/harrodsburg-employee-spotlights.html",
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/optical-communications-showcases-industry-leadership-and-innnovation.html",
    "https://www.corning.com/worldwide/en/privacy-policy/career.html",
    "https://www.corning.com/worldwide/en/privacy-policy/ethicspoint-privacy.html",
    "https://www.corning.com/worldwide/en/privacy-policy/projectplace-data-privacy-notice.html",
    "https://www.corning.com/worldwide/en/regions.html",
    "https://www.corning.com/worldwide/en/search.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/alexis.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/alisa.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/christina.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/emily.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/hareg.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/indrani.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/laura.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/lin.html",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/barrons-corning-expanding-optical-cable-manufacturing-to-arizona",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/cnbc-corning-ceo-wendell-weeks-on-supply-headwinds-labor-shortages-and-company-outlook",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/corning-apple-ceos-highlight-collaboration-on-cnbcs-mad-money",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/corning-at-and-t-partner-to-expand-high-speed-internet-access-and-create-us-jobs",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/corning-stock-was-a-dot-com-darling-ai-could-help-it-rebound-say-analysts",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/cornings-feature-on-the-economists-boss-class-podcast",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/cornings-tymon-daniels-discusses-chips-act-on-bloomberg-tax-podcast",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/fast-company-corning-named-most-innovative-company-in-mobile-consumer-electronics",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/forbes-corning-among-americas-best-large-employers-for-2023",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/kentucky-plant-to-become-exclusive-producer-of-cover-glass-for-every-iphone-and-apple-watch",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/meta-enters-up-to-6-billion-data-center-fiber-optic-cable-deal-with-corning",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/national-geographic-corning-ribbon-ceramics-a-top-2022-picture-of-the-year",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/national-geographic-covers-corning",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/nvidia-to-invest-up-to-3-2-billion-in-corning-as-part-of-massive-optical-fiber-deal-with-3-new-factories-focused-on-ai",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/the-wall-street-journal-covid-19-vaccines-could-depend-on-the-strength-of-this-vial",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/washington-post-spotlights-corning-fiber-factory",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/wendell-weeks-reflects-on-cornings-legacy-and-future-in-fortune-interview",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/wendell-weeks-talks-gen-ai-and-growth-opportunities-on-cnbc-squawk-box",
    "https://www.corning.com/worldwide/en/the-progress-report/pushing-progress",
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices",
    "https://www.corning.com/worldwide/en/careers/campus-programs.html",
    "https://www.corning.com/worldwide/en/careers/careers-resources/resources.html",
    "https://www.corning.com/worldwide/en/careers/employee-referral-program1.html",
    "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/african-american-black-erg.html",
    "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/chinese-association.html",
    "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/veterans.html",
    "https://www.corning.com/worldwide/en/careers/our-people/2025/chioma-okoro.html",
    "https://www.corning.com/worldwide/en/careers/our-people/2025.html",
    "https://www.corning.com/worldwide/en/careers/our-people/2025/merrion-edwards.html",
    "https://www.corning.com/worldwide/en/careers/veterans.html",
    "https://www.corning.com/worldwide/en/industries/consumer-electronics/corning-and-apple-announce-continued-collaboration/a-story-of-evolution-and-innovation-/harrodsburg-employee-spotlights.html",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/cnbc-exclusive-first-look-inside-cornings-new-pharmaceutical-vial-factory",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/cnbc-from-glass-maker-to-tech-company-how-corning-reinvented-itself-with-the-changing-times",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/cnbc-glimpse-into-cornings-facilities-reveals-optical-fibers-crucial-role-in-connecting-the-world",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/corning-is-poised-for-dominance-in-ai-data-centers-its-all-about-the-optics",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/the-atlantic-glass-in-humankinds-most-important-material",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/wendell-weeks-shares-fiber-optic-mission-and-vision-on-60-minutes",
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/why-a-175-year-old-glassmaker-is-suddenly-an-ai-superstar"
  ],
  "description": "Text-first article page: title band and breadcrumb, then long-form body copy with optional images and tables, no hero image",
  "blocks": [
    {
      "name": "hero-job-search",
      "instances": [
        "section.phw-widget:has(> div.phw-g-i-91149Q)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/careers.html": [
          "#mainbanner"
        ],
        "https://www.corning.com/worldwide/en/careers/careers-resources/data-privacy.html": [
          "#mainbanner"
        ],
        "https://www.corning.com/worldwide/en/careers/employee-referral-program.html": [
          "#mainbanner"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning.html": [
          "#mainbanner"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups.html": [
          "#mainbanner"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/womens-partnership-for-growth.html": [
          "#mainbanner"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people.html": [
          "#mainbanner"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/lorena-quintanilla.html": [
          "#mainbanner"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/brady-thistle.html": [
          "#mainbanner"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/hernandez-edith.html": [
          "#mainbanner"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/jordan-greene.html": [
          "#mainbanner"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/yoshi-shyu.html": [
          "#mainbanner"
        ],
        "https://www.corning.com/worldwide/en/careers/careers-resources/resources.html": [
          "#mainbanner"
        ],
        "https://www.corning.com/worldwide/en/careers/employee-referral-program1.html": [
          "#mainbanner"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/african-american-black-erg.html": [
          "#mainbanner"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/chinese-association.html": [
          "#mainbanner"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/veterans.html": [
          "#mainbanner"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/chioma-okoro.html": [
          "#mainbanner"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025.html": [
          "#mainbanner"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/merrion-edwards.html": [
          "#mainbanner"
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
        "https://www.corning.com/worldwide/en/careers.html": [
          "body > main > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/campus-programs/Functional-Rotational-Programs.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/careers/careers-resources/data-privacy.html": [
          "body > main > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/employee-referral-program.html": [
          "body > main > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning.html": [
          "body > main > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups.html": [
          "body > main > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/womens-partnership-for-growth.html": [
          "body > main > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people.html": [
          "body > main > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/lorena-quintanilla.html": [
          "body > main > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/brady-thistle.html": [
          "body > main > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/hernandez-edith.html": [
          "body > main > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/jordan-greene.html": [
          "body > main > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/yoshi-shyu.html": [
          "body > main > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/corning-is-here.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/ceramics-innovation-corner.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/careers/careers-resources/resources.html": [
          "body > main > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/employee-referral-program1.html": [
          "body > main > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/african-american-black-erg.html": [
          "body > main > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/chinese-association.html": [
          "body > main > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/veterans.html": [
          "body > main > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/chioma-okoro.html": [
          "body > main > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025.html": [
          "body > main > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/merrion-edwards.html": [
          "body > main > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/industries/consumer-electronics/corning-and-apple-announce-continued-collaboration/a-story-of-evolution-and-innovation-/harrodsburg-employee-spotlights.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10) > section > div > div.tabs.story"
        ]
      }
    },
    {
      "name": "cta-bar",
      "instances": [],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/careers.html": [
          "body > main > section:nth-child(4) > div > div.phw-container > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/careers-resources/data-privacy.html": [
          "body > main > section:nth-child(4) > div > div.phw-container > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/employee-referral-program.html": [
          "body > main > section:nth-child(4) > div > div.phw-container > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning.html": [
          "body > main > section:nth-child(4) > div > div.phw-container > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups.html": [
          "body > main > section:nth-child(4) > div > div.phw-container > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/womens-partnership-for-growth.html": [
          "body > main > section:nth-child(4) > div > div.phw-container > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people.html": [
          "body > main > section:nth-child(4) > div > div.phw-container > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/lorena-quintanilla.html": [
          "body > main > section:nth-child(4) > div > div.phw-container > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/brady-thistle.html": [
          "body > main > section:nth-child(4) > div > div.phw-container > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/hernandez-edith.html": [
          "body > main > section:nth-child(4) > div > div.phw-container > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/jordan-greene.html": [
          "body > main > section:nth-child(4) > div > div.phw-container > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/yoshi-shyu.html": [
          "body > main > section:nth-child(4) > div > div.phw-container > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear": [
          "#article-list-398139dd3b > div.cmp-article-list-load > div > span > div"
        ],
        "https://www.corning.com/worldwide/en/careers/careers-resources/resources.html": [
          "body > main > section:nth-child(4) > div > div.phw-container > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/employee-referral-program1.html": [
          "body > main > section:nth-child(4) > div > div.phw-container > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/african-american-black-erg.html": [
          "body > main > section:nth-child(4) > div > div.phw-container > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/chinese-association.html": [
          "body > main > section:nth-child(4) > div > div.phw-container > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/veterans.html": [
          "body > main > section:nth-child(4) > div > div.phw-container > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/chioma-okoro.html": [
          "body > main > section:nth-child(4) > div > div.phw-container > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025.html": [
          "body > main > section:nth-child(4) > div > div.phw-container > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/merrion-edwards.html": [
          "body > main > section:nth-child(4) > div > div.phw-container > div > div:nth-child(1)"
        ]
      }
    },
    {
      "name": "job-listing",
      "instances": [
        "div.jobs-list > div.phw-grid-3"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/careers.html": [
          "body > main > section:nth-child(6) > div > div > div > div > div.phw-content-block > div > div > div > div > div > div.phw-grid-3.phw-content-block.phw-grid.phw-grid-lg-1"
        ],
        "https://www.corning.com/worldwide/en/careers/careers-resources/data-privacy.html": [
          "body > main > section:nth-child(6) > div > div > div > div > div.phw-content-block > div > div > div > div > div > div.phw-grid-3.phw-content-block.phw-grid.phw-grid-lg-1"
        ],
        "https://www.corning.com/worldwide/en/careers/employee-referral-program.html": [
          "body > main > section:nth-child(6) > div > div > div > div > div.phw-content-block > div > div > div > div > div > div.phw-grid-3.phw-content-block.phw-grid.phw-grid-lg-1"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning.html": [
          "body > main > section:nth-child(6) > div > div > div > div > div.phw-content-block > div > div > div > div > div > div.phw-grid-3.phw-content-block.phw-grid.phw-grid-lg-1"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups.html": [
          "body > main > section:nth-child(6) > div > div > div > div > div.phw-content-block > div > div > div > div > div > div.phw-grid-3.phw-content-block.phw-grid.phw-grid-lg-1"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/womens-partnership-for-growth.html": [
          "body > main > section:nth-child(6) > div > div > div > div > div.phw-content-block > div > div > div > div > div > div.phw-grid-3.phw-content-block.phw-grid.phw-grid-lg-1"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people.html": [
          "body > main > section:nth-child(6) > div > div > div > div > div.phw-content-block > div > div > div > div > div > div.phw-grid-3.phw-content-block.phw-grid.phw-grid-lg-1"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/lorena-quintanilla.html": [
          "body > main > section:nth-child(6) > div > div > div > div > div.phw-content-block > div > div > div > div > div > div.phw-grid-3.phw-content-block.phw-grid.phw-grid-lg-1"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/brady-thistle.html": [
          "body > main > section:nth-child(6) > div > div > div > div > div.phw-content-block > div > div > div > div > div > div.phw-grid-3.phw-content-block.phw-grid.phw-grid-lg-1"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/hernandez-edith.html": [
          "body > main > section:nth-child(6) > div > div > div > div > div.phw-content-block > div > div > div > div > div > div.phw-grid-3.phw-content-block.phw-grid.phw-grid-lg-1"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/jordan-greene.html": [
          "body > main > section:nth-child(6) > div > div > div > div > div.phw-content-block > div > div > div > div > div > div.phw-grid-3.phw-content-block.phw-grid.phw-grid-lg-1"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/yoshi-shyu.html": [
          "body > main > section:nth-child(6) > div > div > div > div > div.phw-content-block > div > div > div > div > div > div.phw-grid-3.phw-content-block.phw-grid.phw-grid-lg-1"
        ],
        "https://www.corning.com/worldwide/en/careers/careers-resources/resources.html": [
          "body > main > section:nth-child(6) > div > div > div > div > div.phw-content-block > div > div > div > div > div > div.phw-grid-3.phw-content-block.phw-grid.phw-grid-lg-1"
        ],
        "https://www.corning.com/worldwide/en/careers/employee-referral-program1.html": [
          "body > main > section:nth-child(6) > div > div > div > div > div.phw-content-block > div > div > div > div > div > div.phw-grid-3.phw-content-block.phw-grid.phw-grid-lg-1"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/african-american-black-erg.html": [
          "body > main > section:nth-child(6) > div > div > div > div > div.phw-content-block > div > div > div > div > div > div.phw-grid-3.phw-content-block.phw-grid.phw-grid-lg-1"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/chinese-association.html": [
          "body > main > section:nth-child(6) > div > div > div > div > div.phw-content-block > div > div > div > div > div > div.phw-grid-3.phw-content-block.phw-grid.phw-grid-lg-1"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/veterans.html": [
          "body > main > section:nth-child(6) > div > div > div > div > div.phw-content-block > div > div > div > div > div > div.phw-grid-3.phw-content-block.phw-grid.phw-grid-lg-1"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/chioma-okoro.html": [
          "body > main > section:nth-child(6) > div > div > div > div > div.phw-content-block > div > div > div > div > div > div.phw-grid-3.phw-content-block.phw-grid.phw-grid-lg-1"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025.html": [
          "body > main > section:nth-child(6) > div > div > div > div > div.phw-content-block > div > div > div > div > div > div.phw-grid-3.phw-content-block.phw-grid.phw-grid-lg-1"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/merrion-edwards.html": [
          "body > main > section:nth-child(6) > div > div > div > div > div.phw-content-block > div > div > div > div > div > div.phw-grid-3.phw-content-block.phw-grid.phw-grid-lg-1"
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
        "https://www.corning.com/worldwide/en/careers.html": [
          "body > main > section:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/careers/campus-programs/CommsIntern.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(2)",
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/careers/campus-programs/commercial-operations-rotation-program.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(2)",
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/careers/campus-programs/interns-bryan-bridges.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(2)",
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/careers/campus-programs/interns-carl-marcin.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(2)",
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/careers/campus-programs/leadership-and-development-program.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(2)",
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/careers/careers-resources/accommodations.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/careers/careers-resources/data-privacy.html": [
          "body > main > section:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/careers/employee-referral-program.html": [
          "body > main > section:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning.html": [
          "body > main > section:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups.html": [
          "body > main > section:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/womens-partnership-for-growth.html": [
          "body > main > section:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people.html": [
          "body > main > section:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/lorena-quintanilla.html": [
          "body > main > section:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/brady-thistle.html": [
          "body > main > section:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/hernandez-edith.html": [
          "body > main > section:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/jordan-greene.html": [
          "body > main > section:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/yoshi-shyu.html": [
          "body > main > section:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/careers/summer-internship.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(2)",
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/careers/veterans/ben-amsler.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(2)",
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(3) > div > div > div.phw-content-block.phw-content-block-top-space.phw-m-0-auto.phw-width-3.phw-width-sm-4.phw-grid.phw-grid-3.phw-grid-sm-1.phw-gap-2"
        ],
        "https://www.corning.com/worldwide/en/careers/veterans/melissa-perry.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(2)",
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(3) > div > div > div.phw-content-block.phw-content-block-top-space.phw-m-0-auto.phw-width-3.phw-width-sm-4.phw-grid.phw-grid-3.phw-grid-sm-1.phw-gap-2"
        ],
        "https://www.corning.com/worldwide/en/careers/work-at-corning/interview-process.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(2) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-6.phw-grid-lg-3.phw-grid-sm-1.phw-gap-0",
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/corning-is-here.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/contact-corning-advanced-flow-reactors.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/regions.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div > div"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear": [
          "#section-4d546d3773 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/in-the-news": [
          "#section-9ab6661fe0 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices": [
          "#section-49ac7b0f68 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/careers/campus-programs.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(2)",
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/careers/careers-resources/resources.html": [
          "body > main > section:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/careers/employee-referral-program1.html": [
          "body > main > section:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/african-american-black-erg.html": [
          "body > main > section:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/chinese-association.html": [
          "body > main > section:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/veterans.html": [
          "body > main > section:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/chioma-okoro.html": [
          "body > main > section:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025.html": [
          "body > main > section:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/merrion-edwards.html": [
          "body > main > section:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/careers/veterans.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(2)",
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(3) > div > div > div.phw-content-block.phw-content-block-top-space.phw-m-0-auto.phw-width-3.phw-width-sm-4.phw-grid.phw-grid-3.phw-grid-sm-1.phw-gap-2"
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
        "https://www.corning.com/worldwide/en/careers.html": [
          "body > main > section:nth-child(8) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/campus-programs/CommsIntern.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(3) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/campus-programs/commercial-operations-rotation-program.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(3) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/campus-programs/interns-bryan-bridges.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(3) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/campus-programs/interns-carl-marcin.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(3) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/campus-programs/leadership-and-development-program.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(3) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/careers-resources/data-privacy.html": [
          "body > main > section:nth-child(8) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/employee-referral-program.html": [
          "body > main > section:nth-child(8) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning.html": [
          "body > main > section:nth-child(8) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups.html": [
          "body > main > section:nth-child(8) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/womens-partnership-for-growth.html": [
          "body > main > section:nth-child(8) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people.html": [
          "body > main > section:nth-child(8) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/lorena-quintanilla.html": [
          "body > main > section:nth-child(8) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/brady-thistle.html": [
          "body > main > section:nth-child(8) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/hernandez-edith.html": [
          "body > main > section:nth-child(8) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/jordan-greene.html": [
          "body > main > section:nth-child(8) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/yoshi-shyu.html": [
          "body > main > section:nth-child(8) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/summer-internship.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(3) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/products---advanced-flow-reactors.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/ceramics-innovation-corner.html": [
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase > div > div > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/ceramics/flexibility-matters.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/ceramics/what-is-cordierite.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/glass-ultimate-tool-materials-science.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/history-strengthening-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/how-glass-made.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/optical-physics/light-manipulates-matter-lasers.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/optical-physics/semiconductors-quantum-computing.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/optical-communications-showcases-industry-leadership-and-innnovation.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/careers/campus-programs.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(3) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/careers-resources/resources.html": [
          "body > main > section:nth-child(8) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/employee-referral-program1.html": [
          "body > main > section:nth-child(8) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/african-american-black-erg.html": [
          "body > main > section:nth-child(8) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/chinese-association.html": [
          "body > main > section:nth-child(8) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/veterans.html": [
          "body > main > section:nth-child(8) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/chioma-okoro.html": [
          "body > main > section:nth-child(8) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025.html": [
          "body > main > section:nth-child(8) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/merrion-edwards.html": [
          "body > main > section:nth-child(8) > div > div > div.phw-content-block.phw-content-block-top-space.phw-grid.phw-grid-3.phw-grid-sm-1"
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
        "https://www.corning.com/worldwide/en/careers.html": [
          "body > main > section:nth-child(10) > div > div.phw-container > div.phw-content-block.phw-content-block-top-space > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/careers-resources/data-privacy.html": [
          "body > main > section:nth-child(10) > div > div.phw-container > div.phw-content-block.phw-content-block-top-space > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/employee-referral-program.html": [
          "body > main > section:nth-child(10) > div > div.phw-container > div.phw-content-block.phw-content-block-top-space > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning.html": [
          "body > main > section:nth-child(10) > div > div.phw-container > div.phw-content-block.phw-content-block-top-space > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups.html": [
          "body > main > section:nth-child(10) > div > div.phw-container > div.phw-content-block.phw-content-block-top-space > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/womens-partnership-for-growth.html": [
          "body > main > section:nth-child(10) > div > div.phw-container > div.phw-content-block.phw-content-block-top-space > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people.html": [
          "body > main > section:nth-child(10) > div > div.phw-container > div.phw-content-block.phw-content-block-top-space > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/lorena-quintanilla.html": [
          "body > main > section:nth-child(10) > div > div.phw-container > div.phw-content-block.phw-content-block-top-space > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/brady-thistle.html": [
          "body > main > section:nth-child(10) > div > div.phw-container > div.phw-content-block.phw-content-block-top-space > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/hernandez-edith.html": [
          "body > main > section:nth-child(10) > div > div.phw-container > div.phw-content-block.phw-content-block-top-space > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/jordan-greene.html": [
          "body > main > section:nth-child(10) > div > div.phw-container > div.phw-content-block.phw-content-block-top-space > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/yoshi-shyu.html": [
          "body > main > section:nth-child(10) > div > div.phw-container > div.phw-content-block.phw-content-block-top-space > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/careers-resources/resources.html": [
          "body > main > section:nth-child(10) > div > div.phw-container > div.phw-content-block.phw-content-block-top-space > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/employee-referral-program1.html": [
          "body > main > section:nth-child(10) > div > div.phw-container > div.phw-content-block.phw-content-block-top-space > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/african-american-black-erg.html": [
          "body > main > section:nth-child(10) > div > div.phw-container > div.phw-content-block.phw-content-block-top-space > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/chinese-association.html": [
          "body > main > section:nth-child(10) > div > div.phw-container > div.phw-content-block.phw-content-block-top-space > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/veterans.html": [
          "body > main > section:nth-child(10) > div > div.phw-container > div.phw-content-block.phw-content-block-top-space > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/chioma-okoro.html": [
          "body > main > section:nth-child(10) > div > div.phw-container > div.phw-content-block.phw-content-block-top-space > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025.html": [
          "body > main > section:nth-child(10) > div > div.phw-container > div.phw-content-block.phw-content-block-top-space > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/careers/our-people/2025/merrion-edwards.html": [
          "body > main > section:nth-child(10) > div > div.phw-container > div.phw-content-block.phw-content-block-top-space > div > div:nth-child(1)"
        ]
      }
    },
    {
      "name": "tabs-content",
      "instances": [
        "div.tabs.story > nav"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/careers/campus-programs/Functional-Rotational-Programs.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/ceramics-innovation-corner.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav"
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
        "https://www.corning.com/worldwide/en/careers/campus-programs/interns-isaiah-edmonds.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/careers/campus-programs/interns-kristen-venditti.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/careers/campus-programs/interns-ravi-kyasaram.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/industries/consumer-electronics/connecting-indian-communities-with-corning-technology.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/industries/consumer-electronics/corning-and-apple-announce-continued-collaboration/a-story-of-evolution-and-innovation-.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/connecting-indian-communities-with-corning-technology.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/corning-and-apple-announce-continued-collaboration/a-story-of-evolution-and-innovation-.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/privacy-policy/career.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/privacy-policy/projectplace-data-privacy-notice.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/industries/consumer-electronics/corning-and-apple-announce-continued-collaboration/a-story-of-evolution-and-innovation-/harrodsburg-employee-spotlights.html": [
          "body > main > div.page > div > div:nth-child(2)"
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
        "https://www.corning.com/worldwide/en/careers/veterans/ben-amsler.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(4) > div > div > div.phw-content-block.phw-content-block-top-space"
        ],
        "https://www.corning.com/worldwide/en/careers/veterans/melissa-perry.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(4) > div > div > div.phw-content-block.phw-content-block-top-space"
        ],
        "https://www.corning.com/worldwide/en/industries/consumer-electronics/corning-and-apple-announce-continued-collaboration/a-story-of-evolution-and-innovation-.html": [
          "body > main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
        ],
        "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/corning-and-apple-announce-continued-collaboration/a-story-of-evolution-and-innovation-.html": [
          "body > main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
        ],
        "https://www.corning.com/worldwide/en/careers/veterans.html": [
          "body > main > div.ph-page-container.body-wrapper > section:nth-child(4) > div > div > div.phw-content-block.phw-content-block-top-space"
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
        "https://www.corning.com/worldwide/en/corning-is-here.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div > div:nth-child(1) > div.video.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/cnbc-corning-ceo-wendell-weeks-on-supply-headwinds-labor-shortages-and-company-outlook": [
          "#main-content > div > article > div > div > div > div.grid-container.cmp-grid-container--width-nine-eighty-px.cmp-grid-container--padding.cmp-grid-container--padding-large.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/corning-at-and-t-partner-to-expand-high-speed-internet-access-and-create-us-jobs": [
          "div > article > div > div > div > div.grid-container.cmp-grid-container--width-nine-eighty-px.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/cnbc-glimpse-into-cornings-facilities-reveals-optical-fibers-crucial-role-in-connecting-the-world": [
          "#main-content > div > article > div > div > div > div:nth-child(3)"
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
        "https://www.corning.com/worldwide/en/industries/consumer-electronics/rapid-adoption-of-corning--gorilla--glass-5-demonstrates-continu.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_df-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_df-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_df-1"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/innovation-corner-video-gallery.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_a3-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_a3-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_a3-3"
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
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/contact-us/contact-us-afr.html": [
          "body > main > div.page > div"
        ]
      }
    },
    {
      "name": "table-data",
      "instances": [
        "div.table",
        "div.tab-pane > div.table-container"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/privacy-policy/career.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table > div > section > div > div > div > table"
        ],
        "https://www.corning.com/worldwide/en/privacy-policy/projectplace-data-privacy-notice.html": [
          "#rtp-story3a-par-story_dd90 > article > div"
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
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/alexis.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/alisa.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/christina.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/emily.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/hareg.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/indrani.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/laura.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/lin.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ]
      }
    },
    {
      "name": "cards-article",
      "instances": [
        "div.aem-Grid > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding-medium"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear": [
          "#article-list-398139dd3b > div.cmp-article-list__posts"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/in-the-news": [
          "#article-list-4e47e17ba5 > div.cmp-article-list__posts"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices": [
          "#article-list-6fac8180e2 > div.cmp-article-list__posts"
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
        "https://www.corning.com/worldwide/en/the-progress-report/in-the-news": [
          "#article-list-4e47e17ba5 > div.cmp-article-list-load > div > span > div"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices": [
          "#article-list-6fac8180e2 > div.cmp-article-list-load > div > span > div"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "page-banner",
      "name": "page-banner",
      "selector": [
        "div.content > div:has(> div.storybannershort.baseComponent)",
        "div.content > div:has(> div.bannerContainer.baseComponent)",
        "section.phw-widget:has(> div.phw-g-i-91149Q)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "hero-job-search"
      ],
      "defaultContent": []
    },
    {
      "id": "main-content",
      "name": "main-content",
      "selector": [
        "main > div.page > div.content",
        "main.ph-page",
        "main > div.page"
      ],
      "style": null,
      "blocks": [
        "carousel-hero",
        "tabs-content",
        "columns-media",
        "cta-bar",
        "job-listing",
        "columns-text",
        "cards-teaser",
        "cards-horizontal",
        "cards-article",
        "callout",
        "table-data",
        "embed-video",
        "news-list-controls",
        "columns-promo",
        "form"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/careers.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.phw-c-90dfeb13-popup-button.phw-video-btn",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/campus-programs/CommsIntern.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "a.phw-s-login-link.phw-btn"
    ],
    "https://www.corning.com/worldwide/en/careers/campus-programs/Functional-Rotational-Programs.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/careers/campus-programs/commercial-operations-rotation-program.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "a.phw-s-login-link.phw-btn"
    ],
    "https://www.corning.com/worldwide/en/careers/campus-programs/interns-bryan-bridges.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "a.phw-s-login-link.phw-btn"
    ],
    "https://www.corning.com/worldwide/en/careers/campus-programs/interns-carl-marcin.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "a.phw-s-login-link.phw-btn"
    ],
    "https://www.corning.com/worldwide/en/careers/campus-programs/leadership-and-development-program.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "a.phw-s-login-link.phw-btn"
    ],
    "https://www.corning.com/worldwide/en/careers/careers-resources/accommodations.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "a.phw-s-login-link.phw-btn"
    ],
    "https://www.corning.com/worldwide/en/careers/careers-resources/data-privacy.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.phw-c-90dfeb13-popup-button.phw-video-btn",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/employee-referral-program.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.phw-c-90dfeb13-popup-button.phw-video-btn",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/life-at-corning.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.phw-c-90dfeb13-popup-button.phw-video-btn",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.phw-c-90dfeb13-popup-button.phw-video-btn",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/womens-partnership-for-growth.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.phw-c-90dfeb13-popup-button.phw-video-btn",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/our-people.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.phw-c-90dfeb13-popup-button.phw-video-btn",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/our-people/2025/lorena-quintanilla.html": [
      "#phenomChatbotWrapper",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.phw-c-90dfeb13-popup-button.phw-video-btn",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/our-people/brady-thistle.html": [
      "#phenomChatbotWrapper",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.phw-c-90dfeb13-popup-button.phw-video-btn",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/our-people/hernandez-edith.html": [
      "#phenomChatbotWrapper",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.phw-c-90dfeb13-popup-button.phw-video-btn",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/our-people/jordan-greene.html": [
      "#phenomChatbotWrapper",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.phw-c-90dfeb13-popup-button.phw-video-btn",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/our-people/yoshi-shyu.html": [
      "#phenomChatbotWrapper",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.phw-c-90dfeb13-popup-button.phw-video-btn",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/summer-internship.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "a.phw-s-login-link.phw-btn"
    ],
    "https://www.corning.com/worldwide/en/careers/veterans/ben-amsler.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "a.phw-s-login-link.phw-btn"
    ],
    "https://www.corning.com/worldwide/en/careers/veterans/melissa-perry.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "a.phw-s-login-link.phw-btn"
    ],
    "https://www.corning.com/worldwide/en/careers/work-at-corning/interview-process.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "a.phw-s-login-link.phw-btn"
    ],
    "https://www.corning.com/worldwide/en/corning-is-here.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/industries/consumer-electronics/rapid-adoption-of-corning--gorilla--glass-5-demonstrates-continu.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_df-3 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_df-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/contact-corning-advanced-flow-reactors.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/contact-us/contact-us-afr.html": [
      "#onetrust-banner-sdk",
      "body.page_home.en_us > div:nth-child(20)",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-advanced-flow-reactors-rapid-efficient-scaleup-air-disinfectant-production.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/corning-willow-glass/willow-glass-resources.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/ribbon-ceramics/Ribbon-Ceramics-FAQs.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/articles.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/ceramics-innovation-corner.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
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
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/ceramics-innovation-corner/low-expansion-ceramic-materials.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/fulcher_sabbatical_program/2015_Fulcher_Sabbatical.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/innovation-corner-video-gallery.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_a3-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_a3-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/scientist-profiles.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/history-strengthening-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/how-glass-made.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/materials-science/optical-physics/light-manipulates-matter-lasers.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/materials-science/optical-physics/semiconductors-quantum-computing.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/about/jamie-and-adam-videos.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-in-the-built-environment.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/connecting-indian-communities-with-corning-technology.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/corning-and-apple-announce-continued-collaboration/a-story-of-evolution-and-innovation-.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/optical-communications-showcases-industry-leadership-and-innnovation.html": [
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
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/privacy-policy/career.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/privacy-policy/ethicspoint-privacy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/regions.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/search.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/alisa.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/emily.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/hareg.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/indrani.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/laura.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/shaping-a-brighter-clearer-future/lin.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/barrons-corning-expanding-optical-cable-manufacturing-to-arizona": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/cnbc-corning-ceo-wendell-weeks-on-supply-headwinds-labor-shortages-and-company-outlook": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/corning-apple-ceos-highlight-collaboration-on-cnbcs-mad-money": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/corning-at-and-t-partner-to-expand-high-speed-internet-access-and-create-us-jobs": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/corning-stock-was-a-dot-com-darling-ai-could-help-it-rebound-say-analysts": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/cornings-feature-on-the-economists-boss-class-podcast": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/cornings-tymon-daniels-discusses-chips-act-on-bloomberg-tax-podcast": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/fast-company-corning-named-most-innovative-company-in-mobile-consumer-electronics": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/forbes-corning-among-americas-best-large-employers-for-2023": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/kentucky-plant-to-become-exclusive-producer-of-cover-glass-for-every-iphone-and-apple-watch": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/meta-enters-up-to-6-billion-data-center-fiber-optic-cable-deal-with-corning": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/national-geographic-corning-ribbon-ceramics-a-top-2022-picture-of-the-year": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/national-geographic-covers-corning": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/nvidia-to-invest-up-to-3-2-billion-in-corning-as-part-of-massive-optical-fiber-deal-with-3-new-factories-focused-on-ai": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/the-wall-street-journal-covid-19-vaccines-could-depend-on-the-strength-of-this-vial": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/washington-post-spotlights-corning-fiber-factory": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/wendell-weeks-reflects-on-cornings-legacy-and-future-in-fortune-interview": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/wendell-weeks-talks-gen-ai-and-growth-opportunities-on-cnbc-squawk-box": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/pushing-progress": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/careers/campus-programs.html": [
      "#phenomChatbotWrapper",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "a.phw-s-login-link.phw-btn"
    ],
    "https://www.corning.com/worldwide/en/careers/careers-resources/resources.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.phw-c-90dfeb13-popup-button.phw-video-btn",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/employee-referral-program1.html": [
      "#phenomChatbotWrapper",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.phw-c-90dfeb13-popup-button.phw-video-btn",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/african-american-black-erg.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.phw-c-90dfeb13-popup-button.phw-video-btn",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/chinese-association.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.phw-c-90dfeb13-popup-button.phw-video-btn",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/life-at-corning/employee-resource-groups/veterans.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.phw-c-90dfeb13-popup-button.phw-video-btn",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/our-people/2025/chioma-okoro.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.phw-c-90dfeb13-popup-button.phw-video-btn",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/our-people/2025.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.phw-c-90dfeb13-popup-button.phw-video-btn",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/our-people/2025/merrion-edwards.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.phw-c-90dfeb13-popup-button.phw-video-btn",
      "a.phw-s-login-link.phw-btn",
      "div.phw-modal.phw-a11y-modal-area"
    ],
    "https://www.corning.com/worldwide/en/careers/veterans.html": [
      "#phenomChatbotWrapper",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "a.phw-s-login-link.phw-btn"
    ],
    "https://www.corning.com/worldwide/en/industries/consumer-electronics/corning-and-apple-announce-continued-collaboration/a-story-of-evolution-and-innovation-/harrodsburg-employee-spotlights.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/cnbc-exclusive-first-look-inside-cornings-new-pharmaceutical-vial-factory": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/cnbc-from-glass-maker-to-tech-company-how-corning-reinvented-itself-with-the-changing-times": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/cnbc-glimpse-into-cornings-facilities-reveals-optical-fibers-crucial-role-in-connecting-the-world": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/corning-is-poised-for-dominance-in-ai-data-centers-its-all-about-the-optics": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/the-atlantic-glass-in-humankinds-most-important-material": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/wendell-weeks-shares-fiber-optic-mission-and-vision-on-60-minutes": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/in-the-news/why-a-175-year-old-glassmaker-is-suddenly-an-ai-superstar": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ]
  }
};

const parsers = {
  'hero-job-search': heroJobSearchParser,
  'columns-media': columnsMediaParser,
  'cta-bar': ctaBarParser,
  'job-listing': jobListingParser,
  'columns-text': columnsTextParser,
  'cards-teaser': cardsTeaserParser,
  'cards-horizontal': cardsHorizontalParser,
  'tabs-content': tabsContentParser,
  'hero-banner': heroBannerParser,
  'carousel-hero': carouselHeroParser,
  'embed-video': embedVideoParser,
  'callout': calloutParser,
  'form': formParser,
  'table-data': tableDataParser,
  'columns-promo': columnsPromoParser,
  'cards-article': cardsArticleParser,
  'news-list-controls': newsListControlsParser,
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
