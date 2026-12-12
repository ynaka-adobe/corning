/* eslint-disable */
/* global WebImporter */

import heroBannerParser from './parsers/hero-banner.js';
import calloutParser from './parsers/callout.js';
import carouselHeroParser from './parsers/carousel-hero.js';
import embedVideoParser from './parsers/embed-video.js';
import tabsContentParser from './parsers/tabs-content.js';
import columnsMediaParser from './parsers/columns-media.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import cardsEventParser from './parsers/cards-event.js';
import columnsTextParser from './parsers/columns-text.js';
import columnsPromoParser from './parsers/columns-promo.js';
import tableDataParser from './parsers/table-data.js';
import cardsNewsParser from './parsers/cards-news.js';
import cardsHorizontalParser from './parsers/cards-horizontal.js';
import cardsTileParser from './parsers/cards-tile.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "content-page-hero-innovation",
  "urls": [
    "https://www.corning.com/worldwide/en/industries/aerospace-defense.html",
    "https://www.corning.com/worldwide/en/industries/architecture-design.html",
    "https://www.corning.com/worldwide/en/industries/communications-networks.html",
    "https://www.corning.com/worldwide/en/industries/communications-networks/2017-in-review--corning-optical-communications.html",
    "https://www.corning.com/worldwide/en/industries/communications-networks/5g-wireless--building-the-next-generation.html",
    "https://www.corning.com/worldwide/en/industries/consumer-electronics.html",
    "https://www.corning.com/worldwide/en/industries/consumer-electronics/corning-and-apple-announce-continued-collaboration.html",
    "https://www.corning.com/worldwide/en/industries/life-sciences.html",
    "https://www.corning.com/worldwide/en/industries/optics.html",
    "https://www.corning.com/worldwide/en/industries/transportation.html",
    "https://www.corning.com/worldwide/en/innovation/a-day-made-of-glass.html",
    "https://www.corning.com/worldwide/en/innovation/a-day-made-of-glass/a-day-made-of-glass-faqs.html",
    "https://www.corning.com/worldwide/en/innovation/a-day-made-of-glass/glass-innovations-feature.html",
    "https://www.corning.com/worldwide/en/innovation/a-day-made-of-glass/newscenter-day-made-of-glass.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/MASTERPIX.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/a-clear-solution.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/AFR-Local-Development-Champion-Award-China.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/Anupam-Rasayan-India-Limited-Corning-Advanced-Flow-Reactors.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/Corning-Advanced-Flow-reactors-take-continuous-flow-process-production-from-lab-to-full-scale-manufacturing.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/Corning-Introduces-New-Chemical-Flow-Processing-System-for-Research-and-Development-Applications.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/Snapdragon-Chemistry-Corning-Advanced-Flow-Reactors.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/achema-2018.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/advanced-flow-reactors-make-significant-contribution-to-Chinas-12th-five-year-plan.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/afr-holds-eighth-annual-corning-reactor-technology-conference.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/afr-hosts-ninth-annual-corning-reactor-technology-conference-and-new-entity-announcement.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/afr-news-releases/corning-advanced-flow-technology-academy-opening-06-17-21.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/afr-workshops.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/angelini-pharma-G4-reactor-system-corning-advanced-flow-reactors.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-AFR-magritek-zaiput-flow-technologies-demonstrate-integrated-continuous-manufacturing-downstream-process.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-AFR-receives-FICCI-best-contribution-to-academia-award.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-advanced-flow-reactor-technology.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-advanced-flow-reactors-collaborates-with-sun-pharmaceutical-industries.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-advanced-flow-reactors-zaiput-flow-technologies-sign-distribution-agreement.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-and-fuzhou-university-celebrate-opening-of-advanced-flow-reactor-qualified-lab.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-and-nard-announce-the-first-advanced-flow-reactor-applic.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-disruptive-innovation-continuous-flow-technology.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-introduces-lab-reactor-system-2.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-joins-flow-chemistry-technology-hub.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-ulsan-technopark-announce-aql-south-korea.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning_afr_and_xiamen_university_celebrate_establishment_of_aql.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning_collaborates_with_laurus_labs.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/dr-yi-jiang-receives-industry-recognition-from-CPCIF-for-advanced-flow-reactors.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/industrial-progress-g5-reactor-launch-ccin.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/iso9001-certification.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/microreaction-technology-promotes-safer-sustainable-development-of-the-chemical-industry.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/oxiran-and-corning-celebrate-establishment-of-application-qualified-lab.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/resources.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/webinars/privacy-notice.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/american-association-advancement-science-names-david-morse-2018-fellow.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/architectural-glass.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/auto-glazing-research.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/automotive-futures.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/corning-air-purification-system-seoul-global-challenge.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/corning-gorilla-glass-for-automotive-paris-motor-show-2016.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/corning-willow-glass.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/elevators_architecture.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/envisioning-next-generation-automobiles.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/giovanni-Ricci-novara-photographs-advanced-flow-reactors-emerging-innovations-corning.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/gorilla-glass-for-automotive-ford-gt.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/interior-architecture.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/interior-architecture/corning-gorilla-glass.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/interior-architecture/corning-gorilla-glass/a-new-era-of-elevation.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/interior-architecture/inspired-by-glass--innovation-center.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/interior-architecture/snapcab-pod-and-portal-installations-at-corning-facilities.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/north-american-international-auto-show-2016.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/oled-lighting-corning-emerging-innovations.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/ribbon-ceramics/resources.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/rinspeed-etos-concept-car-2016-feature-story.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/2022-2023-glass-age-scholar-cameran-beg.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/2022-UN-women-girls-in-science.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/2023-2024_glass-age-scholar_nedgine-joseph.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/2026CorningMaterialsInnovationSummit.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/50-years-innovation-in-europe.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/Legendary-Scientists-Sullivan.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/Mardochee-Reveil-ACS-recognition.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/corning-celebrates-45-years-on-cutting-edge-with-optical-fiber.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/corning-merck-collaborate-on-advanced-analytics-data_science-digital_sciences.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/corning_women_recognized_for_outstanding_achievements_in_stem.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/corningandmerckdatasciencecollaboration.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/cornings-continued-investment-in-corning-area-robotics-turns-technology-into-tradition.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/cornings-continued-investment-in-corning-area-robotics-turns-technology-into-tradition/building-inspiration-for-the-future.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/cornings-continued-investment-in-corning-area-robotics-turns-technology-into-tradition/inspiration-for-cornings-current-technology-leaders.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/creating-an-innovation-culture.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/dr--steven-burdette.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/dr-charlene-smith-fellow-feature.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/dr-doug-allan-fellow-feature.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/dr-george-beall.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/dr-patrick-tepesch-fellow-feature.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/dr-sean-garner.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/fulcher_sabbatical_program.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/glass-summit-2016.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/glass-summit-feature-2016.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/history-of-innovation-feature-article.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists-armistead.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists-giffen.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists-hood.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists-hyde.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists-littleton.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists-nordberg.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists-stookey.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/scott-beckham-fellow-feature.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/waguih-ishak-honorary-doctor-of-science-degree-mcmaster-university.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/woc-in-stem-and-beya-lauded-in-ceremony.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/world-ip-day-2023.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/32-shades-of-green.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/ceramics.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/ceramics/ceramics-facts.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/ceramics/how-it-works--extrusion.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/ceramics/how-it-works-filters-and-substrates.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/ceramics/when-glass-crystallizes-spectacular-possibilities-come-to-life.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/AStepAhead.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/accelerated-covid-vaccine-preparation.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/bendable-glass.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/liquid-crystal-display-turns-50.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/periodic-table-elements.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/specialty-glass-facts.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/valor-glass-vials-for-vaccines.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/go-with-the-flow.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/optical-physics.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/optical-physics/optical-physics-facts.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/stir-crazy.html",
    "https://www.corning.com/worldwide/en/innovation/materials-science/surface-impressions.html",
    "https://www.corning.com/worldwide/en/innovation/services.html",
    "https://www.corning.com/worldwide/en/markets/Additional-Markets.html",
    "https://www.corning.com/worldwide/en/markets/Additional-Markets/glass-arrives-site-telescope-Chile.html",
    "https://www.corning.com/worldwide/en/markets/Automotive-Market.html",
    "https://www.corning.com/worldwide/en/markets/Automotive-Market/DigitalConceptCar.html",
    "https://www.corning.com/worldwide/en/markets/Automotive-Market/ces-2020-recap.html",
    "https://www.corning.com/worldwide/en/markets/Automotive-Market/corning-celebrates-production-of-its-one-millionth-gasoline-particulate-filter.html",
    "https://www.corning.com/worldwide/en/markets/Automotive-Market/corning-takes-two-large-steps-toward-global-auto-opportunity.html",
    "https://www.corning.com/worldwide/en/markets/Automotive-Market/right-from-the-start.html",
    "https://www.corning.com/worldwide/en/markets/Life-Sciences-Market.html",
    "https://www.corning.com/worldwide/en/markets/Life-Sciences-Market/corning-life-sciences-vice-president-takes-a-look-at-3d-cell-cul.html",
    "https://www.corning.com/worldwide/en/markets/Life-Sciences-Market/valor-partnership.html",
    "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market.html",
    "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/corning-and-apple-announce-continued-collaboration.html",
    "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/corning-launches-gorilla-glass-6.html",
    "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/device-5g-ready.html",
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market.html",
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/2017-in-review--corning-optical-communications.html",
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/5g-wireless--building-the-next-generation.html",
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/corning-optical-communications-at-ofc-2019.html",
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/optical-communications-wired.html",
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/50YearsOfFiber.html",
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/celebrating-50-years-of-fiber-with-our-customers.html",
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/cloud-computing-and-software-as-a-service-.html",
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/expansive-innovation.html",
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/fiber-optics-technology-streaming-phones-tv.html",
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/innovation-process.html",
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/the-covid-19-crisis-and-a-new-era-of-connection-.html",
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-1970.html",
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-1978.html",
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-1982.html",
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-1995.html",
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-2008.html",
    "https://www.corning.com/worldwide/en/industries/consumer-electronics/clear-benefits-of-all-glass-designs.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/AFR_host_inaugural_reactor_tech_conference_India.html",
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/korea-chem-2019.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/corporate-fellow-dr-george-beall-honored-with-honorary-doctorate-degree-at-alfred-university.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/flexible-glass-enabling-thin-lightweight-and-flexible-electronics.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists-talyor.html",
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/peter-schultz-awarded-american-ceramic-society-stookey-lecture-of-discovery-award.html",
    "https://www.corning.com/worldwide/en/markets/Display-Market.html"
  ],
  "description": "Innovation, market and industry page that opens with a title banner over a photo, then mixed block sections",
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
        "https://www.corning.com/worldwide/en/industries/aerospace-defense.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/industries/architecture-design.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/industries/communications-networks.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/industries/communications-networks/2017-in-review--corning-optical-communications.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/industries/communications-networks/5g-wireless--building-the-next-generation.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/industries/consumer-electronics.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/industries/consumer-electronics/corning-and-apple-announce-continued-collaboration.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/industries/life-sciences.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/industries/optics.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/industries/transportation.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/a-day-made-of-glass.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/innovation/a-day-made-of-glass/a-day-made-of-glass-faqs.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/a-day-made-of-glass/glass-innovations-feature.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/a-day-made-of-glass/newscenter-day-made-of-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/MASTERPIX.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/a-clear-solution.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/AFR-Local-Development-Champion-Award-China.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/Anupam-Rasayan-India-Limited-Corning-Advanced-Flow-Reactors.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/Corning-Advanced-Flow-reactors-take-continuous-flow-process-production-from-lab-to-full-scale-manufacturing.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/Corning-Introduces-New-Chemical-Flow-Processing-System-for-Research-and-Development-Applications.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/Snapdragon-Chemistry-Corning-Advanced-Flow-Reactors.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/achema-2018.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/advanced-flow-reactors-make-significant-contribution-to-Chinas-12th-five-year-plan.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/afr-holds-eighth-annual-corning-reactor-technology-conference.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/afr-hosts-ninth-annual-corning-reactor-technology-conference-and-new-entity-announcement.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/afr-news-releases/corning-advanced-flow-technology-academy-opening-06-17-21.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/afr-workshops.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/angelini-pharma-G4-reactor-system-corning-advanced-flow-reactors.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-AFR-magritek-zaiput-flow-technologies-demonstrate-integrated-continuous-manufacturing-downstream-process.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-AFR-receives-FICCI-best-contribution-to-academia-award.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-advanced-flow-reactor-technology.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-advanced-flow-reactors-collaborates-with-sun-pharmaceutical-industries.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-advanced-flow-reactors-zaiput-flow-technologies-sign-distribution-agreement.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-and-fuzhou-university-celebrate-opening-of-advanced-flow-reactor-qualified-lab.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-and-nard-announce-the-first-advanced-flow-reactor-applic.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-disruptive-innovation-continuous-flow-technology.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-introduces-lab-reactor-system-2.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-joins-flow-chemistry-technology-hub.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-ulsan-technopark-announce-aql-south-korea.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning_afr_and_xiamen_university_celebrate_establishment_of_aql.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning_collaborates_with_laurus_labs.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/dr-yi-jiang-receives-industry-recognition-from-CPCIF-for-advanced-flow-reactors.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/industrial-progress-g5-reactor-launch-ccin.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/iso9001-certification.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/microreaction-technology-promotes-safer-sustainable-development-of-the-chemical-industry.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/oxiran-and-corning-celebrate-establishment-of-application-qualified-lab.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/resources.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/webinars/privacy-notice.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/american-association-advancement-science-names-david-morse-2018-fellow.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/architectural-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/auto-glazing-research.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/automotive-futures.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/corning-air-purification-system-seoul-global-challenge.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/corning-gorilla-glass-for-automotive-paris-motor-show-2016.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/corning-willow-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/elevators_architecture.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/envisioning-next-generation-automobiles.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/giovanni-Ricci-novara-photographs-advanced-flow-reactors-emerging-innovations-corning.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/gorilla-glass-for-automotive-ford-gt.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/interior-architecture.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/interior-architecture/corning-gorilla-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/interior-architecture/corning-gorilla-glass/a-new-era-of-elevation.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/interior-architecture/inspired-by-glass--innovation-center.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/interior-architecture/snapcab-pod-and-portal-installations-at-corning-facilities.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/north-american-international-auto-show-2016.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/ribbon-ceramics/resources.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/rinspeed-etos-concept-car-2016-feature-story.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/2022-2023-glass-age-scholar-cameran-beg.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/2022-UN-women-girls-in-science.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/2023-2024_glass-age-scholar_nedgine-joseph.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/2026CorningMaterialsInnovationSummit.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/50-years-innovation-in-europe.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/Legendary-Scientists-Sullivan.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/Mardochee-Reveil-ACS-recognition.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/corning-celebrates-45-years-on-cutting-edge-with-optical-fiber.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/corning-merck-collaborate-on-advanced-analytics-data_science-digital_sciences.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/corning_women_recognized_for_outstanding_achievements_in_stem.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/corningandmerckdatasciencecollaboration.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/cornings-continued-investment-in-corning-area-robotics-turns-technology-into-tradition.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/cornings-continued-investment-in-corning-area-robotics-turns-technology-into-tradition/building-inspiration-for-the-future.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/cornings-continued-investment-in-corning-area-robotics-turns-technology-into-tradition/inspiration-for-cornings-current-technology-leaders.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/creating-an-innovation-culture.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/dr--steven-burdette.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/dr-charlene-smith-fellow-feature.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/dr-doug-allan-fellow-feature.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/dr-patrick-tepesch-fellow-feature.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/dr-sean-garner.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/fulcher_sabbatical_program.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/glass-summit-2016.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/glass-summit-feature-2016.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/history-of-innovation-feature-article.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists-armistead.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists-giffen.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists-hood.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists-hyde.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists-littleton.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists-nordberg.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists-stookey.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/scott-beckham-fellow-feature.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/waguih-ishak-honorary-doctor-of-science-degree-mcmaster-university.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/woc-in-stem-and-beya-lauded-in-ceremony.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/world-ip-day-2023.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/32-shades-of-green.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/ceramics.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/ceramics/ceramics-facts.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/ceramics/how-it-works--extrusion.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/ceramics/how-it-works-filters-and-substrates.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/ceramics/when-glass-crystallizes-spectacular-possibilities-come-to-life.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/AStepAhead.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/accelerated-covid-vaccine-preparation.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/bendable-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/liquid-crystal-display-turns-50.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/periodic-table-elements.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/specialty-glass-facts.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/valor-glass-vials-for-vaccines.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/go-with-the-flow.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/optical-physics.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/optical-physics/optical-physics-facts.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/stir-crazy.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/surface-impressions.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/services.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/markets/Additional-Markets.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Additional-Markets/glass-arrives-site-telescope-Chile.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Automotive-Market.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Automotive-Market/DigitalConceptCar.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Automotive-Market/ces-2020-recap.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Automotive-Market/corning-celebrates-production-of-its-one-millionth-gasoline-particulate-filter.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Automotive-Market/corning-takes-two-large-steps-toward-global-auto-opportunity.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Automotive-Market/right-from-the-start.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Life-Sciences-Market.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Life-Sciences-Market/corning-life-sciences-vice-president-takes-a-look-at-3d-cell-cul.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Life-Sciences-Market/valor-partnership.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/corning-and-apple-announce-continued-collaboration.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/corning-launches-gorilla-glass-6.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/device-5g-ready.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/2017-in-review--corning-optical-communications.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/5g-wireless--building-the-next-generation.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/corning-optical-communications-at-ofc-2019.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/optical-communications-wired.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/50YearsOfFiber.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/celebrating-50-years-of-fiber-with-our-customers.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/cloud-computing-and-software-as-a-service-.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/expansive-innovation.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/fiber-optics-technology-streaming-phones-tv.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/innovation-process.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/the-covid-19-crisis-and-a-new-era-of-connection-.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-1970.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-1978.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-1982.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-1995.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-2008.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/industries/consumer-electronics/clear-benefits-of-all-glass-designs.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/AFR_host_inaugural_reactor_tech_conference_India.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/korea-chem-2019.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/corporate-fellow-dr-george-beall-honored-with-honorary-doctorate-degree-at-alfred-university.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/flexible-glass-enabling-thin-lightweight-and-flexible-electronics.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists-talyor.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/peter-schultz-awarded-american-ceramic-society-stookey-lecture-of-discovery-award.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/markets/Display-Market.html": [
          "body > main > div.page > div > div:nth-child(2)"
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
        "https://www.corning.com/worldwide/en/industries/aerospace-defense.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_59-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_59-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_59-3"
        ],
        "https://www.corning.com/worldwide/en/industries/communications-networks/5g-wireless--building-the-next-generation.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/industries/optics.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_be-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_be-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_be-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_5c-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_5c-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_5c-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_75-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_75-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_75-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_f0-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_f0-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_f0-3"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/a-clear-solution.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/afr-workshops.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_2f-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_2f-1",
          "#rtp-storysnippetcards5e"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/auto-glazing-research.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/corning-willow-glass.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_33-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_33-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_33-3"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/interior-architecture.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_8b-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_8b-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_8b-3"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/interior-architecture/corning-gorilla-glass.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_11-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_11-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_11-3"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/rinspeed-etos-concept-car-2016-feature-story.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_27-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_27-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_27-3"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/cornings-continued-investment-in-corning-area-robotics-turns-technology-into-tradition.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_f6-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_f6-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_f6-3"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/bendable-glass.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_86-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_86-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_86-3"
        ],
        "https://www.corning.com/worldwide/en/markets/Additional-Markets.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_be-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_be-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_be-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_5c-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_5c-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_5c-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_75-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_75-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_75-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_f0-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_f0-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_f0-3"
        ],
        "https://www.corning.com/worldwide/en/markets/Life-Sciences-Market.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_e7-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_e7-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_e7-3"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/5g-wireless--building-the-next-generation.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/optical-communications-wired.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_54-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_54-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_54-3"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/corporate-fellow-dr-george-beall-honored-with-honorary-doctorate-degree-at-alfred-university.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/flexible-glass-enabling-thin-lightweight-and-flexible-electronics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/markets/Display-Market.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_91-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_91-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_91-3"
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
        "https://www.corning.com/worldwide/en/industries/architecture-design.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/industries/life-sciences.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/a-day-made-of-glass/newscenter-day-made-of-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/oled-lighting-corning-emerging-innovations.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/cornings-continued-investment-in-corning-area-robotics-turns-technology-into-tradition.html": [
          "body > main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science.html": [
          "body > main > div.page > div > div:nth-child(5) > div.bannerstandard.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/corning-launches-gorilla-glass-6.html": [
          "body > main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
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
        "https://www.corning.com/worldwide/en/industries/communications-networks.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/industries/consumer-electronics.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/ceramics/how-it-works--extrusion.html": [
          "body > main > div.page > div > div:nth-child(5) > div.video.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/markets/Automotive-Market/DigitalConceptCar.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(2) > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(2) > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(2) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)"
        ]
      }
    },
    {
      "name": "tabs-content",
      "instances": [
        "div.tabs.story > nav"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/industries/communications-networks.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/industries/consumer-electronics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/industries/transportation.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/innovation/a-day-made-of-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/resources.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/architectural-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/automotive-futures.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/corning-gorilla-glass-for-automotive-paris-motor-show-2016.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/markets/Automotive-Market.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/markets/Automotive-Market/DigitalConceptCar.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div.tabs.cards--story-snippet-tabbed.cards--storySnippetTabbed.multiple > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div > nav"
        ],
        "https://www.corning.com/worldwide/en/markets/Life-Sciences-Market.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market.html": [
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
        "https://www.corning.com/worldwide/en/industries/communications-networks.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/industries/consumer-electronics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/industries/transportation.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/innovation/a-day-made-of-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/innovation/a-day-made-of-glass/newscenter-day-made-of-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/a-clear-solution.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/resources.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/architectural-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/automotive-futures.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/corning-gorilla-glass-for-automotive-paris-motor-show-2016.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/AStepAhead.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/bendable-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/liquid-crystal-display-turns-50.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/markets/Automotive-Market.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/markets/Automotive-Market/DigitalConceptCar.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div.tabs.cards--story-snippet-tabbed.cards--storySnippetTabbed.multiple > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div > div"
        ],
        "https://www.corning.com/worldwide/en/markets/Life-Sciences-Market.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/50YearsOfFiber.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div:nth-child(1) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/fiber-optics-technology-streaming-phones-tv.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/markets/Display-Market.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)"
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
        "https://www.corning.com/worldwide/en/industries/consumer-electronics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/industries/consumer-electronics/corning-and-apple-announce-continued-collaboration.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/industries/life-sciences.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/industries/transportation.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/a-day-made-of-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/architectural-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/automotive-futures.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/corning-air-purification-system-seoul-global-challenge.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/fulcher_sabbatical_program.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/history-of-innovation-feature-article.html": [
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase > div > div > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/ceramics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/liquid-crystal-display-turns-50.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/valor-glass-vials-for-vaccines.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/optical-physics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/markets/Automotive-Market.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/markets/Automotive-Market/DigitalConceptCar.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/corning-and-apple-announce-continued-collaboration.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/corning-launches-gorilla-glass-6.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/device-5g-ready.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/corning-optical-communications-at-ofc-2019.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/celebrating-50-years-of-fiber-with-our-customers.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/expansive-innovation.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/fiber-optics-technology-streaming-phones-tv.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/innovation-process.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/markets/Display-Market.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > section > div > div:nth-child(2) > div > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ]
      }
    },
    {
      "name": "cards-event",
      "instances": [],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors.html": [
          "#carouselItems"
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
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-advanced-flow-reactor-technology.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9)"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/giovanni-Ricci-novara-photographs-advanced-flow-reactors-emerging-innovations-corning.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/interior-architecture.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/the-covid-19-crisis-and-a-new-era-of-connection-.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div:nth-child(1) > section > div.item-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div:nth-child(2) > section > div.item-wrapper"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-2008.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div:nth-child(2) > section > div.item-wrapper"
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
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/resources.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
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
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/interior-architecture/corning-gorilla-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ]
      }
    },
    {
      "name": "cards-news",
      "instances": [
        "div.container > div.story-wrapper:has(> div.featured)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/oled-lighting-corning-emerging-innovations.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storySnippetMultiTile.baseComponent > div > section > div > div.story-wrapper"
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
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/accelerated-covid-vaccine-preparation.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/innovation/materials-science/glass/periodic-table-elements.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/corning-launches-gorilla-glass-6.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(2)"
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
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/50YearsOfFiber.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div:nth-child(1) > div.storysnippetexpanding.baseComponent > section > div.item-wrapper"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/cloud-computing-and-software-as-a-service-.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div:nth-child(1) > section > div.item-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div:nth-child(2) > section > div.item-wrapper"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-1970.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div:nth-child(1) > section > div.item-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div:nth-child(2) > section > div.item-wrapper"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-1978.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div:nth-child(1) > section > div.item-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div:nth-child(2) > section > div.item-wrapper"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-1982.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div:nth-child(1) > section > div.item-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div:nth-child(2) > section > div.item-wrapper"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-1995.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div:nth-child(1) > section > div.item-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div:nth-child(2) > section > div.item-wrapper"
        ],
        "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-2008.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div:nth-child(1) > section > div.item-wrapper"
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
        "callout",
        "carousel-hero",
        "embed-video",
        "tabs-content",
        "columns-media",
        "cards-teaser",
        "cards-event",
        "columns-text",
        "columns-promo",
        "table-data",
        "cards-news",
        "cards-horizontal",
        "cards-tile"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/industries/aerospace-defense.html": [
      "#rtp-storysnippetcards5e-par-storysnippetcards_59-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_59-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/industries/communications-networks.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/industries/communications-networks/5g-wireless--building-the-next-generation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/industries/consumer-electronics.html": [
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/industries/consumer-electronics/corning-and-apple-announce-continued-collaboration.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/industries/life-sciences.html": [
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
    "https://www.corning.com/worldwide/en/industries/optics.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_be-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_be-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_be-3 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_5c-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_5c-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_5c-3 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_75-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_75-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_75-3 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_f0-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_f0-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/industries/transportation.html": [
      "div.threesixty-modal-container",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/a-day-made-of-glass.html": [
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
    "https://www.corning.com/worldwide/en/innovation/a-day-made-of-glass/a-day-made-of-glass-faqs.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/a-day-made-of-glass/newscenter-day-made-of-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations.html": [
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
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/MASTERPIX.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/a-clear-solution.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/AFR-Local-Development-Champion-Award-China.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/Anupam-Rasayan-India-Limited-Corning-Advanced-Flow-Reactors.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/Corning-Advanced-Flow-reactors-take-continuous-flow-process-production-from-lab-to-full-scale-manufacturing.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/Corning-Introduces-New-Chemical-Flow-Processing-System-for-Research-and-Development-Applications.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/Snapdragon-Chemistry-Corning-Advanced-Flow-Reactors.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/afr-holds-eighth-annual-corning-reactor-technology-conference.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/afr-hosts-ninth-annual-corning-reactor-technology-conference-and-new-entity-announcement.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/afr-workshops.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_2f-3 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_2f-1 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-AFR-magritek-zaiput-flow-technologies-demonstrate-integrated-continuous-manufacturing-downstream-process.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-AFR-receives-FICCI-best-contribution-to-academia-award.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-advanced-flow-reactor-technology.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-advanced-flow-reactors-collaborates-with-sun-pharmaceutical-industries.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-and-fuzhou-university-celebrate-opening-of-advanced-flow-reactor-qualified-lab.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-and-nard-announce-the-first-advanced-flow-reactor-applic.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-introduces-lab-reactor-system-2.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-joins-flow-chemistry-technology-hub.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning-ulsan-technopark-announce-aql-south-korea.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/corning_collaborates_with_laurus_labs.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/microreaction-technology-promotes-safer-sustainable-development-of-the-chemical-industry.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/resources.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/architectural-glass.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/automotive-futures.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/corning-air-purification-system-seoul-global-challenge.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/corning-gorilla-glass-for-automotive-paris-motor-show-2016.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/corning-willow-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_33-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_33-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/elevators_architecture.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/interior-architecture.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_8b-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_8b-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/interior-architecture/corning-gorilla-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_11-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_11-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/interior-architecture/inspired-by-glass--innovation-center.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/interior-architecture/snapcab-pod-and-portal-installations-at-corning-facilities.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/ribbon-ceramics/resources.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/rinspeed-etos-concept-car-2016-feature-story.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_27-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_27-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_27-3 > div:nth-child(1) > div:nth-child(1)",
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
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/2022-2023-glass-age-scholar-cameran-beg.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/2026CorningMaterialsInnovationSummit.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/Legendary-Scientists-Sullivan.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/Mardochee-Reveil-ACS-recognition.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/corning-merck-collaborate-on-advanced-analytics-data_science-digital_sciences.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/corning_women_recognized_for_outstanding_achievements_in_stem.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/cornings-continued-investment-in-corning-area-robotics-turns-technology-into-tradition.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_f6-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_f6-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/dr--steven-burdette.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/dr-patrick-tepesch-fellow-feature.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/fulcher_sabbatical_program.html": [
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
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/history-of-innovation-feature-article.html": [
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
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists-giffen.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists-hood.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists-nordberg.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/scott-beckham-fellow-feature.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/woc-in-stem-and-beya-lauded-in-ceremony.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/materials-science.html": [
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
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/materials-science/ceramics/when-glass-crystallizes-spectacular-possibilities-come-to-life.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/AStepAhead.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/bendable-glass.html": [
      "#rtp-storysnippetcards5e-par-storysnippetcards_86-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_86-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/innovation/materials-science/glass/liquid-crystal-display-turns-50.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(7) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/innovation/services.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Additional-Markets.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_be-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_be-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_be-3 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_5c-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_5c-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_5c-3 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_75-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_75-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_75-3 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_f0-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_f0-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/markets/Additional-Markets/glass-arrives-site-telescope-Chile.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Automotive-Market.html": [
      "div.threesixty-modal-container",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/markets/Automotive-Market/DigitalConceptCar.html": [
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
    "https://www.corning.com/worldwide/en/markets/Automotive-Market/ces-2020-recap.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Automotive-Market/corning-takes-two-large-steps-toward-global-auto-opportunity.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Automotive-Market/right-from-the-start.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Life-Sciences-Market.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_e7-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_e7-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/markets/Life-Sciences-Market/corning-life-sciences-vice-president-takes-a-look-at-3d-cell-cul.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Life-Sciences-Market/valor-partnership.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/corning-and-apple-announce-continued-collaboration.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/corning-launches-gorilla-glass-6.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cards__container.cards--loaded > div:nth-child(1) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube",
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
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/markets/Mobile-Consumer-Electronics-Market/device-5g-ready.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/2017-in-review--corning-optical-communications.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/5g-wireless--building-the-next-generation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/corning-optical-communications-at-ofc-2019.html": [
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
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/optical-communications-wired.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_54-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_54-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/50YearsOfFiber.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/celebrating-50-years-of-fiber-with-our-customers.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.content > div:nth-child(5) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.content > div:nth-child(5) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.content > div:nth-child(5) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.content > div:nth-child(5) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.content > div:nth-child(5) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.content > div:nth-child(5) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.content > div:nth-child(5) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.content > div:nth-child(5) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube"
    ],
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/cloud-computing-and-software-as-a-service-.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/expansive-innovation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/fiber-optics-technology-streaming-phones-tv.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/innovation-process.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/the-covid-19-crisis-and-a-new-era-of-connection-.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-1970.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-1978.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-1982.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-1995.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Optical-Communications-Market/streamlined-connectivity/timeline-2008.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/corning-emerging-innovations/advanced-flow-reactors/korea-chem-2019.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/culture-of-innovation/legendary-scientists-talyor.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/markets/Display-Market.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_91-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_91-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_91-3 > div:nth-child(1) > div:nth-child(1)",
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
      "div.item-image.video-modal-launch-wrapper"
    ]
  }
};

const parsers = {
  'hero-banner': heroBannerParser,
  'callout': calloutParser,
  'carousel-hero': carouselHeroParser,
  'embed-video': embedVideoParser,
  'tabs-content': tabsContentParser,
  'columns-media': columnsMediaParser,
  'cards-teaser': cardsTeaserParser,
  'cards-event': cardsEventParser,
  'columns-text': columnsTextParser,
  'columns-promo': columnsPromoParser,
  'table-data': tableDataParser,
  'cards-news': cardsNewsParser,
  'cards-horizontal': cardsHorizontalParser,
  'cards-tile': cardsTileParser,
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
