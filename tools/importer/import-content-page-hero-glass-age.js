/* eslint-disable */
/* global WebImporter */

import heroBannerParser from './parsers/hero-banner.js';
import calloutParser from './parsers/callout.js';
import carouselHeroParser from './parsers/carousel-hero.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import tabsContentParser from './parsers/tabs-content.js';
import columnsMediaParser from './parsers/columns-media.js';
import cardsTileParser from './parsers/cards-tile.js';
import columnsTextParser from './parsers/columns-text.js';
import embedVideoParser from './parsers/embed-video.js';
import cardsNewsParser from './parsers/cards-news.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "content-page-hero-glass-age",
  "urls": [
    "https://www.corning.com/worldwide/en/innovation/the-glass-age.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/about.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/automotive.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/connected-home---life.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/3d-glass-its-the-shape-of-things-to-come.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/cost-savings-efficient-construction-innovative-design-glass-offers-it-all.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/design-application-stories.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/glass-a-flexible-material.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/glass-cooks-creative-kitchen-design-possibilities.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/glass-holds-key-revolutionary-improvement-automobiles.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/glass-is-elevating-interior-design-to-the-next-level.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/glass-key-super-slim-tvs-brilliant-images.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/glass-optical-fiber-enables-a-new-museum-experience.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/glasslab-all-the-worlds-a-stage-for-designers-and-glassmakers.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/guest-author-series--howard-yao.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/guest-author-series--luigi-ciaccia.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/how-glass-is-enabling-todays-most-powerful-trends.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/letting-art-shine-through-with-glass.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/making-smartphones-smarter.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/master-banner.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/memories-brilliantly-preserved.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/on-the-road-with-corning--gorilla--glass-for-automotive-interior.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/realizing-the-vision-of-a-world-inspired-by-glass.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/reasons-designers-love-creating-glass.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/synergy-glass-light.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/the-office-space-of-the-future.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution/chemically-strengthened-glass.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution/flexible-glass.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution/glass-ceramics.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution/light-diffusing-fiber.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution/specialty-surfaces.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/Cornings-fibrance-technology-glows-bright-with-japanese-rock-stars.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/advancing-the-glass-age.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/art-science-converge.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/drawing-glass-propels-artist-new-worlds-expression.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/getting-litt-with-versalume.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-class.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-has-ancient-origins-but-a-high-tech-future.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-heroes.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-heroes/catherine-mack.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-heroes/dr-lucy-maltby-glass-cookware-innovator.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-heroes/frederick-carder.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-heroes/gordon-scott-fulcher.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-innovations-could-transform-advertising.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/if-the-glass-fits.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspiration-stories.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspirational-quotes.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspired-by-glass--corning-gorilla-glass-for-interior-architectu.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspired-by-glass--corning-s-connected-car-prototype.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspired-by-glass--cornings-fitness-mirror-prototype-.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspired-by-glass--pushing-boundaries-and-redefining-possibiliti.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspired-by-glass-video-series.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/living-in-the-glass-age.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/master-banner.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/the-future-is-clear.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/the-journey-from-magic-to-science.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/the-ultimate-fan-experience.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/transparent-displays-for-retail-applications.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/2016-2017-glass-age-scholar.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/2017-2018-glass-age-scholar.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/2018-2019-glass-age-scholar.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/2021-glass-age-scholar-phillip-ridley.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/2024-2025-glass-age-scholar-john-bussey.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/2025-2026_Glass_Age_Scholar-Mason_Link.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/boundless-potential-lies-ahead-for-glass-innovation.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/creating-optical-fiber.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/driving-in-the-glass-age.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/enabling-the-lcd-industry.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/four-fiber-facts.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/from-televisions-to-tablets.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-a-class-of-its-own.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-age-scholar.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-age-scholarship.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-continues-its-role-in-the-world-of-new-medicines.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-cousins.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-surfaces-can-be-tough-on-microbes.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-the-quintessential-nanotech-material.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass_on_the_rails.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-is-works--3d-sensing.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works--5g.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works--precision-forming.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-anti-reflective.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-cornings-fusion-process.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-light-diffusing-fiber.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-optical-fiber.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-strengthening-glass.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-vapor-deposition.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/humankind-s-most-important-material.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/lighter--tougher--more-optically-advantaged-vehicles.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/master-banner.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/mit-tech-review.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/one-material-many-layers.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/oxygen-meet-silicon-and-let-the-glassmaking-begin.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/science-of-glass-stories.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/space-exploration-depends-on-crystal-clear-view.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/the-evolution-of-resolution.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/the-glass-age-centuries-in-the-making-and-just-getting-started.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/the-glass-age-stretch-the-limits-of-reality.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/the-secret-of-tough-glass-ion-exchange.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/the-wonders-of-glass.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/the_perfect_mix_up.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/touch-and-feel-the-advantages-of-gorilla-glass.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/tv-hosts-peer-into-the-future-of-glass-in-new-videos.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2016/a-day-made-of-glass-brought-to-life-at-ces-2016.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2016/jeff-evenson-takes-the-stage-at-ces.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2016/the-glass-age-is-here.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2017-media-resources.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2017-sneak-peek.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/cool--connected-cars.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/corning-named-best-tech-of-ces.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/fibrance-as-a-brand-builder.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/glass--the-ultimate-game-changer.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/glass-the-ultimate-driving-partner.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/glassie-email.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/gorilla-glass-10th-anniversary.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/immersed-in-the-glass-age.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/let-s-collaborate.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/making-magic.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/optical-fiber-earns-corning-a-technology---engineering-emmy-awar.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/picture-of-health.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/productivity-at-your-fingertips.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/redefining-the-driving-experience.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/see-you-in-the-kitchen.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/selling-the-wow.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/that-is-infotainment.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/the-glass-age-meets-ces-2017.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/unleashing-the-light.html",
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/when-the-ordinary-becomes-extraordinary.html",
    "https://www.corning.com/worldwide/en/the-progress-report/about-progress-report",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/a-glass-of-its-own",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/a-visual-timeline-of-corning-breakthroughs",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/corning-optical-fiber-innovators-take-their-place-in-the-national-inventors-hall-of-fame",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/cornings-18th-century-plant-forms-the-newest-glass-technologies",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/creating-new-lives-for-single-use-lab-plastics",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/dei-education-coordinators-take-cornings-diversity-efforts-into-the-classroom",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/explore-deep-space-with-corning-and-the-james-webb-space-telescope",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/factories-of-the-future",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/future-innovators-china-and-taiwan",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/the-breakthrough-glassmaking-process-that-drives-innovation",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/transforming-cancer-research-with-cornings-bioprinter",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/transforming-corning-products-into-art-shanghai-museum-of-glass",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/travel-back-in-time-with-the-james-webb-space-telescope",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/unlock-the-mysteries-of-the-universe-with-corning-and-the-rubin-observatory",
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-donneta-williams",
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-dr-zara-melkoumian",
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-eric-biribuze",
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-millicent-ruffin",
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-ryan-reese",
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/women-leaders-in-finance",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/cornings-innovators-celebrate-the-stops-and-restarts-necessary-to-success",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/cutting-edge-how-lasers-shape-new-possibilities-in-glass",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/kayaks-used-to-reconnect-internet-after-hurricane",
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/propelling-the-world-with-optical-fiber-and-microchips",
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/how-corning-cracked-the-supply-chain-code",
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-claire-warren-ginnan",
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-stan-fendley"
  ],
  "description": "Glass Age and Progress Report feature page that opens with a title banner over a photo, then mixed block sections",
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
        "https://www.corning.com/worldwide/en/innovation/the-glass-age.html": [
          "#rtp-banner-banner-par-bannercontainer_1b18 > div.banner-item__media.banner-item__media-default",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(12)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/about.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/automotive.html": [
          "body > main > div.page > div > div:nth-child(5) > div.bannerstandard.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/connected-home---life.html": [
          "body > main > div > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/3d-glass-its-the-shape-of-things-to-come.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/cost-savings-efficient-construction-innovative-design-glass-offers-it-all.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/design-application-stories.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/glass-a-flexible-material.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/glass-cooks-creative-kitchen-design-possibilities.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/glass-holds-key-revolutionary-improvement-automobiles.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/glass-is-elevating-interior-design-to-the-next-level.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/glass-key-super-slim-tvs-brilliant-images.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/glass-optical-fiber-enables-a-new-museum-experience.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/glasslab-all-the-worlds-a-stage-for-designers-and-glassmakers.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/guest-author-series--howard-yao.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/guest-author-series--luigi-ciaccia.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/how-glass-is-enabling-todays-most-powerful-trends.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/letting-art-shine-through-with-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/making-smartphones-smarter.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/master-banner.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/memories-brilliantly-preserved.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/on-the-road-with-corning--gorilla--glass-for-automotive-interior.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.bannerstandard.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/realizing-the-vision-of-a-world-inspired-by-glass.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.bannerstandard.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/reasons-designers-love-creating-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/synergy-glass-light.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/the-office-space-of-the-future.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution/chemically-strengthened-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution/flexible-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution/glass-ceramics.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution/light-diffusing-fiber.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution/specialty-surfaces.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/Cornings-fibrance-technology-glows-bright-with-japanese-rock-stars.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/advancing-the-glass-age.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/art-science-converge.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/drawing-glass-propels-artist-new-worlds-expression.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/getting-litt-with-versalume.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-class.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-has-ancient-origins-but-a-high-tech-future.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-heroes.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-heroes/catherine-mack.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-heroes/dr-lucy-maltby-glass-cookware-innovator.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-heroes/frederick-carder.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-heroes/gordon-scott-fulcher.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-innovations-could-transform-advertising.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/if-the-glass-fits.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspiration-stories.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspirational-quotes.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspired-by-glass--corning-gorilla-glass-for-interior-architectu.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.bannerstandard.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspired-by-glass--corning-s-connected-car-prototype.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspired-by-glass--cornings-fitness-mirror-prototype-.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspired-by-glass--pushing-boundaries-and-redefining-possibiliti.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspired-by-glass-video-series.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/living-in-the-glass-age.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.bannerstandard.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/master-banner.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/the-future-is-clear.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/the-journey-from-magic-to-science.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/the-ultimate-fan-experience.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.bannerstandard.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/transparent-displays-for-retail-applications.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/2016-2017-glass-age-scholar.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/2017-2018-glass-age-scholar.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/2018-2019-glass-age-scholar.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/2021-glass-age-scholar-phillip-ridley.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/2024-2025-glass-age-scholar-john-bussey.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/2025-2026_Glass_Age_Scholar-Mason_Link.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/boundless-potential-lies-ahead-for-glass-innovation.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/creating-optical-fiber.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/driving-in-the-glass-age.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/enabling-the-lcd-industry.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/four-fiber-facts.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/from-televisions-to-tablets.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-a-class-of-its-own.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-age-scholar.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-age-scholarship.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-continues-its-role-in-the-world-of-new-medicines.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-cousins.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-surfaces-can-be-tough-on-microbes.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-the-quintessential-nanotech-material.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass_on_the_rails.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-is-works--3d-sensing.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works--5g.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works--precision-forming.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-anti-reflective.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-cornings-fusion-process.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-light-diffusing-fiber.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-optical-fiber.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-strengthening-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-vapor-deposition.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/humankind-s-most-important-material.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/lighter--tougher--more-optically-advantaged-vehicles.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/master-banner.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/mit-tech-review.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/one-material-many-layers.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/oxygen-meet-silicon-and-let-the-glassmaking-begin.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/science-of-glass-stories.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/space-exploration-depends-on-crystal-clear-view.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/the-evolution-of-resolution.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/the-glass-age-centuries-in-the-making-and-just-getting-started.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/the-glass-age-stretch-the-limits-of-reality.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/the-secret-of-tough-glass-ion-exchange.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/the-wonders-of-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/the_perfect_mix_up.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/touch-and-feel-the-advantages-of-gorilla-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/tv-hosts-peer-into-the-future-of-glass-in-new-videos.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2016/a-day-made-of-glass-brought-to-life-at-ces-2016.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2016/jeff-evenson-takes-the-stage-at-ces.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent",
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2016/the-glass-age-is-here.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2017-media-resources.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2017-sneak-peek.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/cool--connected-cars.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/glass-the-ultimate-driving-partner.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/let-s-collaborate.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/picture-of-health.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/productivity-at-your-fingertips.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/redefining-the-driving-experience.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/selling-the-wow.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/that-is-infotainment.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/the-glass-age-meets-ces-2017.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/unleashing-the-light.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/about-progress-report": [
          "#hero-banner-0ad2242fb3 > div > div.video.video-external.parbase"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/a-visual-timeline-of-corning-breakthroughs": [
          "#\\36 363082297112 > div > div.video.video-external.parbase"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/the-breakthrough-glassmaking-process-that-drives-innovation": [
          "#\\36 363082297112 > div > div.video.video-external.parbase"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/transforming-cancer-research-with-cornings-bioprinter": [
          "#article-header-ad0161a9de > div > div.video.video-external.parbase"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/kayaks-used-to-reconnect-internet-after-hurricane": [
          "#article-header-d939a6812c > div > div.video.video-external.parbase"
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
        "https://www.corning.com/worldwide/en/innovation/the-glass-age.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_dd-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_dd-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_dd-3"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/automotive.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_18-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_18-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_18-2"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/getting-litt-with-versalume.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-heroes/frederick-carder.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-heroes/gordon-scott-fulcher.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspiration-stories.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_bd-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_bd-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_bd-3"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-cornings-fusion-process.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_de-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_de-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_de-3"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-light-diffusing-fiber.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/science-of-glass-stories.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order > div:nth-child(5)",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order > div:nth-child(6)",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order > div:nth-child(7)",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order > div:nth-child(8)",
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order > div:nth-child(9)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/the-evolution-of-resolution.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2016/a-day-made-of-glass-brought-to-life-at-ces-2016.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2016/jeff-evenson-takes-the-stage-at-ces.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2017-sneak-peek.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/creating-new-lives-for-single-use-lab-plastics": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.section.cmp-section--background-color-secondary.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/transforming-cancer-research-with-cornings-bioprinter": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.section.cmp-section--background-color-black.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-eric-biribuze": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.section.cmp-section--background-color-black.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-millicent-ruffin": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/propelling-the-world-with-optical-fiber-and-microchips": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(3)",
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/how-corning-cracked-the-supply-chain-code": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(4)",
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(5)"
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
        "https://www.corning.com/worldwide/en/innovation/the-glass-age.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/automotive.html": [
          "body > main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/advancing-the-glass-age.html": [
          "body > main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/getting-litt-with-versalume.html": [
          "body > main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works--5g.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2016/a-day-made-of-glass-brought-to-life-at-ces-2016.html": [
          "body > main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2017-media-resources.html": [
          "body > main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/corning-named-best-tech-of-ces.html": [
          "body > main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/redefining-the-driving-experience.html": [
          "body > main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/the-glass-age-meets-ces-2017.html": [
          "body > main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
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
        "https://www.corning.com/worldwide/en/innovation/the-glass-age.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10) > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/how-glass-is-enabling-todays-most-powerful-trends.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.random.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(18) > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/Cornings-fibrance-technology-glows-bright-with-japanese-rock-stars.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspiration-stories.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspired-by-glass-video-series.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/transparent-displays-for-retail-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-age-scholarship.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-is-works--3d-sensing.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works--precision-forming.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-anti-reflective.html": [
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase > div > div > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-optical-fiber.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2016/the-glass-age-is-here.html": [
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase > div > div > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2017-media-resources.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/glass-the-ultimate-driving-partner.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/productivity-at-your-fingertips.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/see-you-in-the-kitchen.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/selling-the-wow.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ]
      }
    },
    {
      "name": "tabs-content",
      "instances": [
        "div.tabs.story > nav"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/innovation/the-glass-age.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/about.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(12) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-the-quintessential-nanotech-material.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > nav",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/a-glass-of-its-own": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.breadcrumb.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/corning-optical-fiber-innovators-take-their-place-in-the-national-inventors-hall-of-fame": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.breadcrumb.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/explore-deep-space-with-corning-and-the-james-webb-space-telescope": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.breadcrumb.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/factories-of-the-future": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.breadcrumb.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/future-innovators-china-and-taiwan": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.breadcrumb.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/travel-back-in-time-with-the-james-webb-space-telescope": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.breadcrumb.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/unlock-the-mysteries-of-the-universe-with-corning-and-the-rubin-observatory": [
          "div.breadcrumb.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-dr-zara-melkoumian": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.breadcrumb.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/cutting-edge-how-lasers-shape-new-possibilities-in-glass": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.breadcrumb.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-claire-warren-ginnan": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.breadcrumb.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-stan-fendley": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.breadcrumb.aem-GridColumn.aem-GridColumn--default--12"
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
        "https://www.corning.com/worldwide/en/innovation/the-glass-age.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/about.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(12) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(21) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-the-quintessential-nanotech-material.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/about-progress-report": [
          "#grid-container-ad67bf0ae0 > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padded-bottom.aem-GridColumn.aem-GridColumn--default--12",
          "#section-9fc7b9d8ee > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--background-transparent.cmp-grid-container--wrap-reverse.aem-GridColumn.aem-GridColumn--default--12",
          "#section-9fc7b9d8ee > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padded-bottom.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/unlock-the-mysteries-of-the-universe-with-corning-and-the-rubin-observatory": [
          "#section-295cfce91b > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-millicent-ruffin": [
          "#section-ae6f36ccf7 > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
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
        "https://www.corning.com/worldwide/en/innovation/the-glass-age.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(14) > section > div.story-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(16)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(18)"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-age-scholar.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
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
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/automotive.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetexpanding.baseComponent > section > div.item-wrapper"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/if-the-glass-fits.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/about-progress-report": [
          "#grid-container-5c80466445 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12",
          "#grid-container-5c80466445 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--padded-bottom.aem-GridColumn.aem-GridColumn--default--12",
          "#grid-container-13a2a52955 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/a-glass-of-its-own": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--width-nine-eighty-px.aem-GridColumn.aem-GridColumn--default--12",
          "#grid-container-f7971731f8 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/a-visual-timeline-of-corning-breakthroughs": [
          "#section-de2a1dd6ef > div > div > div:nth-child(3)",
          "#section-de2a1dd6ef > div > div > div:nth-child(5)",
          "#section-de2a1dd6ef > div > div > div:nth-child(7)",
          "#section-de2a1dd6ef > div > div > div:nth-child(9)",
          "#section-de2a1dd6ef > div > div > div:nth-child(11)",
          "#section-de2a1dd6ef > div > div > div:nth-child(13)",
          "#section-de2a1dd6ef > div > div > div:nth-child(15)",
          "#section-de2a1dd6ef > div > div > div:nth-child(17)",
          "#section-de2a1dd6ef > div > div > div:nth-child(19)",
          "#section-de2a1dd6ef > div > div > div:nth-child(21)",
          "#section-de2a1dd6ef > div > div > div:nth-child(23)",
          "#section-de2a1dd6ef > div > div > div:nth-child(25)",
          "#section-de2a1dd6ef > div > div > div:nth-child(27)",
          "#section-de2a1dd6ef > div > div > div:nth-child(29)",
          "#section-de2a1dd6ef > div > div > div:nth-child(31)",
          "#section-de2a1dd6ef > div > div > div:nth-child(33)",
          "#section-de2a1dd6ef > div > div > div:nth-child(35)",
          "#section-de2a1dd6ef > div > div > div:nth-child(37)",
          "#section-de2a1dd6ef > div > div > div:nth-child(39)",
          "#section-de2a1dd6ef > div > div > div:nth-child(41)"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/corning-optical-fiber-innovators-take-their-place-in-the-national-inventors-hall-of-fame": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-large.cmp-grid-container--left-sticky.aem-GridColumn.aem-GridColumn--default--12",
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-large.cmp-grid-container--padded-bottom.aem-GridColumn.aem-GridColumn--default--12",
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(5)",
          "#grid-container-f7776234d4 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/cornings-18th-century-plant-forms-the-newest-glass-technologies": [
          "#section-6e53b5c73b > div > div > div:nth-child(4)",
          "#section-6e53b5c73b > div > div > div:nth-child(6)",
          "#grid-container-76aa40a360 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/dei-education-coordinators-take-cornings-diversity-efforts-into-the-classroom": [
          "#section-1ae5f951d2 > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12",
          "#grid-container-c06aa41932 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/explore-deep-space-with-corning-and-the-james-webb-space-telescope": [
          "#section-0492948bdd > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/factories-of-the-future": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(2)",
          "#section-943d51ae40 > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--padded-bottom.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12",
          "#section-be88ff6674 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12",
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--padded-bottom.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12",
          "#grid-container-6ca7bca4af > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/future-innovators-china-and-taiwan": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-large.cmp-grid-container--left-sticky.aem-GridColumn.aem-GridColumn--default--12",
          "#grid-container-2e88b84edb > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/the-breakthrough-glassmaking-process-that-drives-innovation": [
          "#section-a746015732 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/transforming-cancer-research-with-cornings-bioprinter": [
          "#section-6031974579 > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--width-nine-eighty-px.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/transforming-corning-products-into-art-shanghai-museum-of-glass": [
          "#section-edd0bb7ed3 > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.cmp-grid-container--left-sticky.aem-GridColumn.aem-GridColumn--default--12",
          "#section-edd0bb7ed3 > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.cmp-grid-container--wrap-reverse.aem-GridColumn.aem-GridColumn--default--12",
          "#section-73779f31ce > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.cmp-grid-container--left-sticky.aem-GridColumn.aem-GridColumn--default--12",
          "#section-7997dd3cb0 > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.cmp-grid-container--wrap-reverse.cmp-grid-container--right-sticky.aem-GridColumn.aem-GridColumn--default--12",
          "#section-7997dd3cb0 > div > div > div:nth-child(3)",
          "#section-0c7cae45e1 > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.cmp-grid-container--wrap-reverse.cmp-grid-container--right-sticky.aem-GridColumn.aem-GridColumn--default--12",
          "#section-0c7cae45e1 > div > div > div:nth-child(3)",
          "#section-50531e1032 > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.cmp-grid-container--left-sticky.aem-GridColumn.aem-GridColumn--default--12",
          "#section-50531e1032 > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.cmp-grid-container--wrap-reverse.aem-GridColumn.aem-GridColumn--default--12",
          "#section-f079de7378 > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.cmp-grid-container--left-sticky.aem-GridColumn.aem-GridColumn--default--12",
          "#section-f079de7378 > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.cmp-grid-container--wrap-reverse.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/travel-back-in-time-with-the-james-webb-space-telescope": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(2)",
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(3)",
          "#grid-container-d24564b3a9 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-donneta-williams": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(2)",
          "#grid-container-4444f01773 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-dr-zara-melkoumian": [
          "#section-f8f58204ea > div > div > div:nth-child(1)",
          "#section-f8f58204ea > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-large.cmp-grid-container--left-sticky.aem-GridColumn.aem-GridColumn--default--12",
          "#grid-container-62f1743e92 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-eric-biribuze": [
          "#section-c701a5cfaa > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-millicent-ruffin": [
          "#section-8e0663d433 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-ryan-reese": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(2)",
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(5)",
          "#grid-container-784f39d388 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/women-leaders-in-finance": [
          "#grid-container-42f1974ba4 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/cornings-innovators-celebrate-the-stops-and-restarts-necessary-to-success": [
          "#grid-container-c68207260e > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/cutting-edge-how-lasers-shape-new-possibilities-in-glass": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-large.cmp-grid-container--padded-bottom.aem-GridColumn.aem-GridColumn--default--12",
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(5)",
          "#grid-container-ac842ae774 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/kayaks-used-to-reconnect-internet-after-hurricane": [
          "#section-c9fbd74842 > div > div > div.section.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/propelling-the-world-with-optical-fiber-and-microchips": [
          "#grid-container-cbf6713aa2 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/how-corning-cracked-the-supply-chain-code": [
          "#section-b7983c46f7 > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-large.cmp-grid-container--wrap-reverse.aem-GridColumn.aem-GridColumn--default--12",
          "#section-f6f24f0c17 > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12",
          "#section-25d2b80f6b > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12",
          "#grid-container-c52b89841a > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-claire-warren-ginnan": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(2)",
          "#grid-container-943032a937 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-stan-fendley": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(2)",
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(4)",
          "#grid-container-b16270de9d > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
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
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution.html": [
          "#iframeWrapper"
        ],
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/one-material-many-layers.html": [
          "body > main > div.page > div > div:nth-child(5) > div.openmodule.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/a-glass-of-its-own": [
          "#main-content > div > article > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-donneta-williams": [
          "#grid-container-e009180317 > div > div > div.video-external.parbase.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/kayaks-used-to-reconnect-internet-after-hurricane": [
          "#grid-container-25b2b99529 > div > div > div.video-external.parbase.aem-GridColumn.aem-GridColumn--default--12"
        ]
      }
    },
    {
      "name": "cards-news",
      "instances": [
        "div.container > div.story-wrapper:has(> div.featured)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-age-scholarship.html": [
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
        "callout",
        "carousel-hero",
        "cards-teaser",
        "tabs-content",
        "columns-media",
        "cards-tile",
        "columns-text",
        "embed-video",
        "cards-news"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/innovation/the-glass-age.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_dd-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_dd-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_dd-3 > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(13) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.threesixty-modal-container",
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
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/about.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/automotive.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_18-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_18-3 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/connected-home---life.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/3d-glass-its-the-shape-of-things-to-come.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/cost-savings-efficient-construction-innovative-design-glass-offers-it-all.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/design-application-stories.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/glass-a-flexible-material.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/glass-cooks-creative-kitchen-design-possibilities.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/glass-key-super-slim-tvs-brilliant-images.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/glass-optical-fiber-enables-a-new-museum-experience.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/guest-author-series--howard-yao.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/how-glass-is-enabling-todays-most-powerful-trends.html": [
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
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/letting-art-shine-through-with-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/making-smartphones-smarter.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/memories-brilliantly-preserved.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/realizing-the-vision-of-a-world-inspired-by-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/reasons-designers-love-creating-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/design-and-application/the-office-space-of-the-future.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(5) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_cb-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_cb-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_cb-3 > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(12) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(18) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(18) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(18) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(18) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(18) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(18) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(18) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(18) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(18) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(18) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(10) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(18) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(18) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution/chemically-strengthened-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution/flexible-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution/glass-ceramics.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/glass-a-clear-solution/light-diffusing-fiber.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/Cornings-fibrance-technology-glows-bright-with-japanese-rock-stars.html": [
      "div.slick-track > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/advancing-the-glass-age.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-class.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-has-ancient-origins-but-a-high-tech-future.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-heroes.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-heroes/catherine-mack.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-heroes/dr-lucy-maltby-glass-cookware-innovator.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-heroes/frederick-carder.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/glass-heroes/gordon-scott-fulcher.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/if-the-glass-fits.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspiration-stories.html": [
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
      "div.slick-track > div:nth-child(17) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_bd-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_bd-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspirational-quotes.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspired-by-glass--corning-gorilla-glass-for-interior-architectu.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspired-by-glass--corning-s-connected-car-prototype.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspired-by-glass--cornings-fitness-mirror-prototype-.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspired-by-glass--pushing-boundaries-and-redefining-possibiliti.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/inspired-by-glass-video-series.html": [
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
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/living-in-the-glass-age.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/master-banner.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/the-future-is-clear.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/the-ultimate-fan-experience.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/inspiration/transparent-displays-for-retail-applications.html": [
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/2017-2018-glass-age-scholar.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/2018-2019-glass-age-scholar.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/2024-2025-glass-age-scholar-john-bussey.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/2025-2026_Glass_Age_Scholar-Mason_Link.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/boundless-potential-lies-ahead-for-glass-innovation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/creating-optical-fiber.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/from-televisions-to-tablets.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-age-scholarship.html": [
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
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-continues-its-role-in-the-world-of-new-medicines.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-cousins.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-surfaces-can-be-tough-on-microbes.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass-the-quintessential-nanotech-material.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/glass_on_the_rails.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-is-works--3d-sensing.html": [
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
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works--5g.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works--precision-forming.html": [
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
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-anti-reflective.html": [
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
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-cornings-fusion-process.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_de-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_de-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-light-diffusing-fiber.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-optical-fiber.html": [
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
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-strengthening-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/how-it-works-vapor-deposition.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/humankind-s-most-important-material.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/lighter--tougher--more-optically-advantaged-vehicles.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/master-banner.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/one-material-many-layers.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/oxygen-meet-silicon-and-let-the-glassmaking-begin.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/science-of-glass-stories.html": [
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(8) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/space-exploration-depends-on-crystal-clear-view.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/the-evolution-of-resolution.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/the-glass-age-stretch-the-limits-of-reality.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/the-secret-of-tough-glass-ion-exchange.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/touch-and-feel-the-advantages-of-gorilla-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2016/a-day-made-of-glass-brought-to-life-at-ces-2016.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2016/the-glass-age-is-here.html": [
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
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2017-media-resources.html": [
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/ces-2017-sneak-peek.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/fibrance-as-a-brand-builder.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/glass--the-ultimate-game-changer.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/glass-the-ultimate-driving-partner.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/gorilla-glass-10th-anniversary.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/immersed-in-the-glass-age.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/let-s-collaborate.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/making-magic.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/picture-of-health.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/productivity-at-your-fingertips.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/redefining-the-driving-experience.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/see-you-in-the-kitchen.html": [
      "div.slick-track > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/selling-the-wow.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/that-is-infotainment.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/the-glass-age-meets-ces-2017.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/innovation/the-glass-age/the-glass-age-today/when-the-ordinary-becomes-extraordinary.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/about-progress-report": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#hero-bg-video > div:nth-child(7) > div:nth-child(11)",
      "#hero-bg-video > div:nth-child(7) > div:nth-child(11)",
      "#hero-bg-video > div:nth-child(7) > div:nth-child(11)",
      "#hero-bg-video > div:nth-child(7) > div:nth-child(11)",
      "#hero-bg-video > div:nth-child(7) > div:nth-child(11)",
      "#vjs_video_657 > div:nth-child(8) > div:nth-child(11)",
      "#vjs_video_657 > div:nth-child(8) > div:nth-child(11)",
      "#vjs_video_657 > div:nth-child(8) > div:nth-child(11)",
      "#vjs_video_657 > div:nth-child(8) > div:nth-child(11)",
      "#vjs_video_657 > div:nth-child(8) > div:nth-child(11)",
      "#vjs_video_1278 > div:nth-child(8) > div:nth-child(11)",
      "#vjs_video_1278 > div:nth-child(8) > div:nth-child(11)",
      "#vjs_video_1278 > div:nth-child(8) > div:nth-child(11)",
      "#vjs_video_1278 > div:nth-child(8) > div:nth-child(11)",
      "#vjs_video_1278 > div:nth-child(8) > div:nth-child(11)",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "#hero-bg-video > div:nth-child(8)",
      "#hero-bg-video > div:nth-child(8)",
      "#hero-bg-video > div:nth-child(8)",
      "#vjs_video_657 > div:nth-child(9)",
      "#vjs_video_657 > div:nth-child(9)",
      "#vjs_video_657 > div:nth-child(9)",
      "#vjs_video_1278 > div:nth-child(9)",
      "#vjs_video_1278 > div:nth-child(9)",
      "#vjs_video_1278 > div:nth-child(9)",
      "div.vjs-error-display.vjs-modal-dialog",
      "#vjs_video_1899 > div:nth-child(9)",
      "div.vjs-player-info-modal.vjs-modal-dialog",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/a-glass-of-its-own": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/a-visual-timeline-of-corning-breakthroughs": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "#hero-bg-video > div:nth-child(8)",
      "div.vjs-player-info-modal.vjs-modal-dialog",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/corning-optical-fiber-innovators-take-their-place-in-the-national-inventors-hall-of-fame": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/cornings-18th-century-plant-forms-the-newest-glass-technologies": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/creating-new-lives-for-single-use-lab-plastics": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "#hero-bg-video > div:nth-child(8)",
      "div.vjs-player-info-modal.vjs-modal-dialog",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/dei-education-coordinators-take-cornings-diversity-efforts-into-the-classroom": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/explore-deep-space-with-corning-and-the-james-webb-space-telescope": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/factories-of-the-future": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/future-innovators-china-and-taiwan": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/the-breakthrough-glassmaking-process-that-drives-innovation": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "#hero-bg-video > div:nth-child(8)",
      "div.vjs-player-info-modal.vjs-modal-dialog",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/transforming-cancer-research-with-cornings-bioprinter": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "#hero-bg-video > div:nth-child(8)",
      "div.vjs-player-info-modal.vjs-modal-dialog",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/transforming-corning-products-into-art-shanghai-museum-of-glass": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/travel-back-in-time-with-the-james-webb-space-telescope": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/unlock-the-mysteries-of-the-universe-with-corning-and-the-rubin-observatory": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-donneta-williams": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-dr-zara-melkoumian": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-eric-biribuze": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-millicent-ruffin": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-ryan-reese": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/women-leaders-in-finance": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/cornings-innovators-celebrate-the-stops-and-restarts-necessary-to-success": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/cutting-edge-how-lasers-shape-new-possibilities-in-glass": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/kayaks-used-to-reconnect-internet-after-hurricane": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "#hero-bg-video > div:nth-child(8)",
      "div.vjs-player-info-modal.vjs-modal-dialog",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/crystal-clear/propelling-the-world-with-optical-fiber-and-microchips": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/how-corning-cracked-the-supply-chain-code": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-claire-warren-ginnan": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report/vital-voices/profile-stan-fendley": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ]
  }
};

const parsers = {
  'hero-banner': heroBannerParser,
  'callout': calloutParser,
  'carousel-hero': carouselHeroParser,
  'cards-teaser': cardsTeaserParser,
  'tabs-content': tabsContentParser,
  'columns-media': columnsMediaParser,
  'cards-tile': cardsTileParser,
  'columns-text': columnsTextParser,
  'embed-video': embedVideoParser,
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
