/* eslint-disable */
/* global WebImporter */

import heroBannerParser from './parsers/hero-banner.js';
import calloutParser from './parsers/callout.js';
import embedVideoParser from './parsers/embed-video.js';
import cardsHorizontalParser from './parsers/cards-horizontal.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import cardsTileParser from './parsers/cards-tile.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "content-page-hero-company-news-news-events-news-releases",
  "urls": [
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2005/10/news_center_news_releases_2005_2005102001/test.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/10/corning-receives-the-horizon-2020-materials-for-clean-air-award.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/10/corning-announces-5g-in-building-network-collaboration-with-intel.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/10/corning-announces-fda-approval-of-valor-glass-for-packaging-of-marketed-drug-product.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/10/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/10/corning-reports-third-quarter-2019-financial-results-consistent-with-management-expectations.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/11/corning-launches-advanced-flow-reactor-education-platform.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/01/corning-industrializes-coldform-technology-to-enable-automotive-displays-of-the-future.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/01/corning-partners-with-lg-to-expand-automotive-interior-design-possibilities.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/01/corning-reports-fourth-quarter-and-full-year-2019-financial-results-and-affirms-growth-outlook-for-long-term-growth.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/01/corning-showcases-commercialized-applications-of-next-generation-automotive-glass-innovations-with-industry-partners-at-ces-2020.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/02/corning-announces-5g-mmwave-in-building-network-systems-utilizing-qualcomm-technologies-5g-expertise.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/02/corning-announces-increase-in-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/02/corning-features-new-advanced-optics-demonstrations-at-photonics-west-2020.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/02/epa-recognizes-nine-more-corning-plants-for-energy-efficiency.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/03/corning-announces-change-to-location-and-format-of-2020-annual-meeting.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/03/corning-incorporated-remembers-amory--amo--houghton-jr-.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/03/corning-named-2020-energy-star-partner-of-the-year.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/04/corning-announces-change-to-location-and-format-of-2020-annual-meeting-.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/04/corning-announces-new-operating-structure-and-introduces-coo-role.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/04/corning-donates-safety-supplies-to-inspira-health-foundation.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/04/corning-reports-first-quarter-2020-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/04/corning_announces_quarterly_dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/05/corning-and-pfizer-announce-new-supply-agreement-for-corning-valor-glass-packaging.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/06/us-departments-of-defense-health-human-services-select-corning-valor-glass-packaging-to-accelerate-delivery-of-covid-19-vaccines.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/07/corning-and-enersys-announce-collaboration-to-help-speed-5g-deployment.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/07/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/07/corning-introduces-corning-gorilla-glass-victus.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/07/corning-reports-second-quarter-2020-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/09/corning-provides-financial-update-at-citi-2020-global-technology.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/10/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/10/corning-introduces-smaller-5G-ready-connectivity-solutions.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/10/corning-invests-in-hefei-facility-to-meet-growing-demand-for-heavy-duty-emissions-control-products.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/10/corning-reports-third-quarter-2020-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/11/corning-guardiant-antimicrobial-particles-enable-paint-and-coatings-demonstrated-to-kill-more-bacteria-and-viruses.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/11/corning-to-provide-financial-update-at-credit-suisse-annual-technology-conference.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/11/eight-additional-corning-sites-achieve-us-epa-challenge-for-industry-energy-goals.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/12/corning-and-nippon-paint-announce-launch-of-antimicrobial-paint-in-china.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/12/corning-introduces-new-gasoline-particulate-filter-with-enhanced.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/12/corning-recognized-by-groupe-renault-with-2020-supplier-award.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/01/corning-reports-full-year-2020-results-highlighted-by-strong-fourth-quarter-with-growth-in-all-segments.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/02/corning-announces-increase-in-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/02/roger-w-ferguson-jr-president-and-ceo-of-tiaa-named-to-corning-board-of-directors.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/03/corning-announces-expansion-of-contract-with-us-departments-of-defense-health-and-human-services.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/03/corning-showcases-advanced-optics-products-during-photonics-west-2021.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/04/corning-and-samsung-display-extend-long-term-investment-relationship.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/04/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/04/corning-named-2021-energy-star-partner-of-the-year.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/04/cornings-first-quarter-results-reflect-strong-start-to-2021.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/05/corning-celebrates-grand-opening-of-gen-10-5-lcd-glass-plant-in-wuhan-china.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/06/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/06/corning-appoints-pamela-j-craig-to-its-board-of-directors.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/06/corning-introduces-revolutionary-fiber-designed-to-accelerate-network-transformation-to-5g-cloud-and-beyond.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/06/edgecombe-county-public-schools-receives-corning-grant.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/07/corning-expands-corning-gorilla-glass-composite-products-to-optimize-performance-of-mobile-device-cameras.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/07/corning-reports-outstanding-second-quarter-2021-results-expects-continued-growth-in-third-quarter.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/08/corning-s-high-performance-cellular-solutions-to-enable-reliable.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/09/corning-and-att-expand-collaboration-as-corning-works-to-meet-record-broadband-demand-and-support-growth-of-us-manufacturing.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/10/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/10/corning-reports-third-quarter-2021-results-as-sales-reach-all-time-high.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/11/corning-accelerates-delivery-of-life-saving-treatments-and-critical-drugs-with-expanded-pharmaceutical-glass-packaging-portfolio.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/12/corning-appoints-edward-schlesinger-chief-financial-officer.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/01/corning-expands-high-index-glass-portfolio-to-help-accelerate-mass-adoption-of-augmented-reality-technology.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/01/corning-reports-fourth-quarter-and-full-year-2021-financial-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/02/corning-announces-increase-in-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/03/corning-releases-annual-corporate-reports-underpinning-deep-comm.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/04/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/04/cornings-strong-first-quarter-sales-and-improved-profitability-highlight-outstanding-start-to-2022.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/05/corning-appoints-dr-jaymin-amin-chief-technology-officer.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/05/corning-named-2022-energy-star-partner-of-the-year.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/06/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/07/corning-reports-strong-second-quarter-results-highlighted-by-continued-growth-and-improved-profitability.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/08/corning-announces-new-optical-cable-manufacturing-facility-suppo.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/09/corning-opens-optical-fiber-manufacturing-plant-in-poland-to-meet-growing-demand-for-high-speed-connectivity-in-europe.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/09/corning-receives-nearly-104-million-in-additional-funding-from-barda-for-planned-domestic-glass-tubing-and-vial-manufacturing.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/10/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/10/corning-reports-third-quarter-results-highlighted-by-optical-communications-and-solar-sales-growth.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/11/corning-redefines-tough-with-corning-gorilla-glass-victus-2.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/12/corning-and-lg-electronics-announce-sustainable-glass-solution-for-display-system.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/01/corning-gorilla-glass-victus-2-plays-key-role-in-the-design-of-samsung-electronics-next-galaxy-flagship-smartphones.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/01/corning-reports-fourth-quarter-and-full-year-2022-financial-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/02/corning-announces-increase-in-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/03/corning-incorporated-named-energy-star-partner-of-the-year-for-10th-year-in-a-row.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/03/cornings-new-edge-distribution-system-accelerates-data-center-cabling-installation-by-up-to-70-percent.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/04/corning-and-memorial-sloan-kettering-cancer-center-announce-health-equity-fellowship-to-explore-disparities-in-cancer-outcomes.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/04/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/04/corning-reports-first-quarter-2023-financial-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/06/corning-and-sgd-pharma-announce-joint-venture-to-open-new-glass-tubing-facility-and-expand-access-to-corning-velocity-vial-technology-in-india.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/06/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/06/corning-appoints-thomas-d-french-to-its-board-of-directors.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/07/corning-reports-second-quarter-2023-financial-results-with-notable-progress-on-profitability-and-cash-flow.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/07/cornings-new-viridian-vials-reduce-waste-and-carbon-emissions-in-the-pharmaceutical-supply-chain.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/10/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/10/corning-reports-third-quarter-2023-financial-results-with-continued-improvement-in-profitability-and-cash-flow.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/10/corning-vice-chairman-lawrence-d-mcrae-to-retire-after-38-years-with-the-company.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/01/corning-reports-fourth-quarter-and-full-year-2023-financial-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/01/samsung-galaxy-s24-ultra-creates-new-standards-of-durability-and-visual-clarity-with-corning-gorilla-armor.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/02/corning-announces-new-radio-access-network-ran-compute-platform-created-in-cross-industry-collaboration.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/02/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/02/cornings-new-everon-cellular-solution-delivers-robust-reliable-cellular-coverage-in-high-density-environments.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/03/corning-advances-its-evolv-portfolio-of-connectivity-solutions-to-help-network-operators-connect-the-unconnected.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/03/michaune-d-tillman-joins-corning-as-general-counsel.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/04/corning-reports-first-quarter-2024-financial-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/05/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/05/corning-to-participate-in-jp-morgan-52nd-global-technology-media-and-communications-conference.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/05/corning-to-unveil-microwave-industrys-first-ever-plated-polymer-connector-at-ims-2024.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/06/corning-announces-collaboration-with-nibrt-to-help-accelerate-cell-therapy-development.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/06/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/06/corning-launches-corningr-gorillar-glass-7i-expanding-portfolio-of-durable-cover-glasses.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/07/corning-expects-second-quarter-core-sales-to-exceed-guidance-with-core-eps-at-the-high-end-of-or-slightly-above-guided-range.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/07/corning-reports-second-quarter-2024-financial-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/08/corning-and-l3harris-construct-largest-convex-mirror-in-operation-for-rubin-observatory.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/08/corning-and-lumen-reach-supply-agreement-on-next-generation-fiber-optic-cable-to-support-data-center-ai-demands.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/08/us-department-of-defense-approves-corning-everon-software-defined-lan-portfolio-for-federal-defense-networks.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/09/corning-to-celebrate-50-years-of-innovation-growth-and-partnership-in-singapore.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/09/corning-unveils-extreme-ule-glass-to-enable-next-generation-of-microchips.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/10/att-and-corning-expand-collaboration-with-multi-year-purchase-agreement.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/10/corning-announces-collaboration-with-kd-ahead-of-ieee-ethernet-and-ip-at-automotive-technology-day.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/10/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/10/corning-incorporated-and-suny-corning-community-college-announce-2024-nursing-scholars.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/10/corning-reports-third-quarter-2024-financial-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/12/corning-sponsored-mobile-dental-unit-hits-the-road.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/01/Corning-CarUX-Win-Best-of-Innovation-Award-at-CES-2025.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/01/Samsung-galaxy-s25-ultra-introduces-corning-gorilla-armor-2-the-industrys-first-anti-reflective-glass-ceramic-for-mobile-devices.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/02/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/03/corning-launches-GlassWorks-AI-solutions-a-one-stop-shop-for-AI-data-center-infrastructure-needs.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/03/corning-launches-corning-gorilla-glass-ceramic-expanding-renowned-portfolio-of-tough-cover-materials.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/03/corning-to-showcase-new-ai-solutions-at-the-2025-optical-fiber-communication-conference-and-exposition.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/03/corning-upgrades-high-confidence-springboard-plan-to-now-add-more-than-4-billion-in-annualized-sales-and-to-achieve-operating-margin-of-20-by-end-of-2026.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/04/corning-expands-advanced-manufacturing-capacity-to-meet-increased-demand-for-US-made-solar-products.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/04/corning-reports-first-quarter-2025-financial-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/05/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/05/corning-collaborates-with-broadcom-to-accelerate-ai-data-center-processing-capacity.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/05/corning-president-and-chief-operating-officer-eric-musser-to-retire-company-announces-strategic-senior-leadership-promotions.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/05/samsung-galaxy-s25-edge-features-new-corning-gorilla-glass-ceramic-2-for-enhanced-durability.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/06/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/07/corning-reports-second-quarter-2025-financial-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/08/corning-and-revital-healthcare-sign-letter-of-intention-to-estab.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/10/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/10/corning-appoints-ami-badani-to-its-board-of-directors.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/10/corning-incorporated-donates--185-000-to-school-food-centers-in-.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/10/corning-reports-third-quarter-2025-financial-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/12/corning-earns-ces-2026-innovation-honors-for-advanced-glass-surface-treatments.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/01/corning-and-meta-announce-multiyear-up-to-6-billion-agreement-to-accelerate-us-data-center-buildout.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/01/corning-reports-fourth-quarter-and-full-year-2025-financial-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/02/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/03/corning-and-aircapture-partner-to-advance-commercial-pathways-to-scalable-direct-air-capture.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/03/corning-and-meta-celebrate-start-of-construction-on-cable-manufacturing-expansion-in-north-carolina-to-support-ai-buildout.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/03/corning-expands-ai-data-center-connectivity-portfolio-with-prizm-tmt-technology.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/03/corning-launches-corning-gorilla-glass-ceramic-3-with-enhanced-drop-durability.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/03/corning-to-launch-ai-innovations-in-fiber-cable-and-connectivity-at-ofc-2026.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/04/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/04/corning-announces-strong-first-quarter-2026-financial-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/05/corning-upgrades-and-extends-springboard-plan-outlines-new-phase-of-accelerating-growth.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/05/nvidia-and-corning-announce-long-term-partnership-to-strengthen-us-manufacturing-for-ai-infrastructure.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/06/amazon-announces-agreement-with-corning-to-boost-us-fiber-optics-manufacturing-creating-1000-advanced-manufacturing-jobs-in-north-carolina.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/06/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/07/cornings-strong-second-quarter-2026-financial-results-demonstrate-progress-on-recently-upgraded-springboard-plan.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/08/zayo-stays-ahead-of-ai-infrastructure-demand-through-long-term-fiber-supply-agreement-with-corning.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/09/att-and-corning-team-up-to-engineer-the-connected-world-with-fiber.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/09/corning-to-showcase-new-cable-and-connectivity-innovations-to-accelerate-and-streamline-ai-network-growth-at-ecoc-2026.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/09/verizon-and-corning-announce-multi-year-multi-billion-dollar-supply-agreement-for-broadband-expansion-and-next-gen-ai-infrastructure.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/10/corning-announces-quarterly-dividend.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/10/corning-delivers-outstanding-third-quarter-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/optical-communications-celebrates-half-a-century-of-innovation.html"
  ],
  "description": "Company newsroom page that opens with a title banner over a photo, then mixed block sections (section about-us/news-events/news-releases..about-us/news-events/optical-communications-celebrates-half-a-century-of-innovation)",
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
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2005/10/news_center_news_releases_2005_2005102001/test.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/10/corning-receives-the-horizon-2020-materials-for-clean-air-award.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/10/corning-announces-5g-in-building-network-collaboration-with-intel.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/10/corning-announces-fda-approval-of-valor-glass-for-packaging-of-marketed-drug-product.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/10/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/10/corning-reports-third-quarter-2019-financial-results-consistent-with-management-expectations.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2019/11/corning-launches-advanced-flow-reactor-education-platform.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/01/corning-industrializes-coldform-technology-to-enable-automotive-displays-of-the-future.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/01/corning-partners-with-lg-to-expand-automotive-interior-design-possibilities.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/01/corning-reports-fourth-quarter-and-full-year-2019-financial-results-and-affirms-growth-outlook-for-long-term-growth.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/01/corning-showcases-commercialized-applications-of-next-generation-automotive-glass-innovations-with-industry-partners-at-ces-2020.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/02/corning-announces-5g-mmwave-in-building-network-systems-utilizing-qualcomm-technologies-5g-expertise.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/02/corning-announces-increase-in-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/02/corning-features-new-advanced-optics-demonstrations-at-photonics-west-2020.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/02/epa-recognizes-nine-more-corning-plants-for-energy-efficiency.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/03/corning-announces-change-to-location-and-format-of-2020-annual-meeting.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/03/corning-incorporated-remembers-amory--amo--houghton-jr-.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/03/corning-named-2020-energy-star-partner-of-the-year.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/04/corning-announces-change-to-location-and-format-of-2020-annual-meeting-.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/04/corning-announces-new-operating-structure-and-introduces-coo-role.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/04/corning-donates-safety-supplies-to-inspira-health-foundation.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/04/corning-reports-first-quarter-2020-results.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/04/corning_announces_quarterly_dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/05/corning-and-pfizer-announce-new-supply-agreement-for-corning-valor-glass-packaging.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/06/us-departments-of-defense-health-human-services-select-corning-valor-glass-packaging-to-accelerate-delivery-of-covid-19-vaccines.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/07/corning-and-enersys-announce-collaboration-to-help-speed-5g-deployment.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/07/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/07/corning-introduces-corning-gorilla-glass-victus.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/07/corning-reports-second-quarter-2020-results.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/09/corning-provides-financial-update-at-citi-2020-global-technology.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/10/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/10/corning-introduces-smaller-5G-ready-connectivity-solutions.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/10/corning-invests-in-hefei-facility-to-meet-growing-demand-for-heavy-duty-emissions-control-products.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/10/corning-reports-third-quarter-2020-results.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/11/corning-guardiant-antimicrobial-particles-enable-paint-and-coatings-demonstrated-to-kill-more-bacteria-and-viruses.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/11/corning-to-provide-financial-update-at-credit-suisse-annual-technology-conference.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/11/eight-additional-corning-sites-achieve-us-epa-challenge-for-industry-energy-goals.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/12/corning-and-nippon-paint-announce-launch-of-antimicrobial-paint-in-china.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/12/corning-introduces-new-gasoline-particulate-filter-with-enhanced.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/12/corning-recognized-by-groupe-renault-with-2020-supplier-award.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/01/corning-reports-full-year-2020-results-highlighted-by-strong-fourth-quarter-with-growth-in-all-segments.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/02/corning-announces-increase-in-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/02/roger-w-ferguson-jr-president-and-ceo-of-tiaa-named-to-corning-board-of-directors.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/03/corning-announces-expansion-of-contract-with-us-departments-of-defense-health-and-human-services.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/03/corning-showcases-advanced-optics-products-during-photonics-west-2021.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/04/corning-and-samsung-display-extend-long-term-investment-relationship.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/04/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/04/corning-named-2021-energy-star-partner-of-the-year.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/04/cornings-first-quarter-results-reflect-strong-start-to-2021.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/05/corning-celebrates-grand-opening-of-gen-10-5-lcd-glass-plant-in-wuhan-china.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/06/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/06/corning-appoints-pamela-j-craig-to-its-board-of-directors.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/06/corning-introduces-revolutionary-fiber-designed-to-accelerate-network-transformation-to-5g-cloud-and-beyond.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/06/edgecombe-county-public-schools-receives-corning-grant.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/07/corning-expands-corning-gorilla-glass-composite-products-to-optimize-performance-of-mobile-device-cameras.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/07/corning-reports-outstanding-second-quarter-2021-results-expects-continued-growth-in-third-quarter.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/08/corning-s-high-performance-cellular-solutions-to-enable-reliable.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/09/corning-and-att-expand-collaboration-as-corning-works-to-meet-record-broadband-demand-and-support-growth-of-us-manufacturing.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/10/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/10/corning-reports-third-quarter-2021-results-as-sales-reach-all-time-high.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/11/corning-accelerates-delivery-of-life-saving-treatments-and-critical-drugs-with-expanded-pharmaceutical-glass-packaging-portfolio.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/12/corning-appoints-edward-schlesinger-chief-financial-officer.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/01/corning-expands-high-index-glass-portfolio-to-help-accelerate-mass-adoption-of-augmented-reality-technology.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/01/corning-reports-fourth-quarter-and-full-year-2021-financial-results.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/02/corning-announces-increase-in-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/03/corning-releases-annual-corporate-reports-underpinning-deep-comm.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/04/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/04/cornings-strong-first-quarter-sales-and-improved-profitability-highlight-outstanding-start-to-2022.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/05/corning-appoints-dr-jaymin-amin-chief-technology-officer.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/05/corning-named-2022-energy-star-partner-of-the-year.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/06/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/07/corning-reports-strong-second-quarter-results-highlighted-by-continued-growth-and-improved-profitability.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/08/corning-announces-new-optical-cable-manufacturing-facility-suppo.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/09/corning-opens-optical-fiber-manufacturing-plant-in-poland-to-meet-growing-demand-for-high-speed-connectivity-in-europe.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/09/corning-receives-nearly-104-million-in-additional-funding-from-barda-for-planned-domestic-glass-tubing-and-vial-manufacturing.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/10/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/10/corning-reports-third-quarter-results-highlighted-by-optical-communications-and-solar-sales-growth.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/11/corning-redefines-tough-with-corning-gorilla-glass-victus-2.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/12/corning-and-lg-electronics-announce-sustainable-glass-solution-for-display-system.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/01/corning-gorilla-glass-victus-2-plays-key-role-in-the-design-of-samsung-electronics-next-galaxy-flagship-smartphones.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/01/corning-reports-fourth-quarter-and-full-year-2022-financial-results.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/02/corning-announces-increase-in-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/03/corning-incorporated-named-energy-star-partner-of-the-year-for-10th-year-in-a-row.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/03/cornings-new-edge-distribution-system-accelerates-data-center-cabling-installation-by-up-to-70-percent.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/04/corning-and-memorial-sloan-kettering-cancer-center-announce-health-equity-fellowship-to-explore-disparities-in-cancer-outcomes.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/04/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/04/corning-reports-first-quarter-2023-financial-results.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/06/corning-and-sgd-pharma-announce-joint-venture-to-open-new-glass-tubing-facility-and-expand-access-to-corning-velocity-vial-technology-in-india.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/06/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/06/corning-appoints-thomas-d-french-to-its-board-of-directors.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/07/corning-reports-second-quarter-2023-financial-results-with-notable-progress-on-profitability-and-cash-flow.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/07/cornings-new-viridian-vials-reduce-waste-and-carbon-emissions-in-the-pharmaceutical-supply-chain.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/10/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/10/corning-reports-third-quarter-2023-financial-results-with-continued-improvement-in-profitability-and-cash-flow.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/10/corning-vice-chairman-lawrence-d-mcrae-to-retire-after-38-years-with-the-company.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/01/corning-reports-fourth-quarter-and-full-year-2023-financial-results.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/01/samsung-galaxy-s24-ultra-creates-new-standards-of-durability-and-visual-clarity-with-corning-gorilla-armor.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/02/corning-announces-new-radio-access-network-ran-compute-platform-created-in-cross-industry-collaboration.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/02/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/02/cornings-new-everon-cellular-solution-delivers-robust-reliable-cellular-coverage-in-high-density-environments.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/03/corning-advances-its-evolv-portfolio-of-connectivity-solutions-to-help-network-operators-connect-the-unconnected.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/03/michaune-d-tillman-joins-corning-as-general-counsel.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/04/corning-reports-first-quarter-2024-financial-results.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/05/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/05/corning-to-participate-in-jp-morgan-52nd-global-technology-media-and-communications-conference.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/05/corning-to-unveil-microwave-industrys-first-ever-plated-polymer-connector-at-ims-2024.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/06/corning-announces-collaboration-with-nibrt-to-help-accelerate-cell-therapy-development.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/06/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/06/corning-launches-corningr-gorillar-glass-7i-expanding-portfolio-of-durable-cover-glasses.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/07/corning-expects-second-quarter-core-sales-to-exceed-guidance-with-core-eps-at-the-high-end-of-or-slightly-above-guided-range.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/07/corning-reports-second-quarter-2024-financial-results.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/08/corning-and-l3harris-construct-largest-convex-mirror-in-operation-for-rubin-observatory.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/08/corning-and-lumen-reach-supply-agreement-on-next-generation-fiber-optic-cable-to-support-data-center-ai-demands.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/08/us-department-of-defense-approves-corning-everon-software-defined-lan-portfolio-for-federal-defense-networks.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/09/corning-to-celebrate-50-years-of-innovation-growth-and-partnership-in-singapore.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/09/corning-unveils-extreme-ule-glass-to-enable-next-generation-of-microchips.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/10/att-and-corning-expand-collaboration-with-multi-year-purchase-agreement.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/10/corning-announces-collaboration-with-kd-ahead-of-ieee-ethernet-and-ip-at-automotive-technology-day.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/10/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/10/corning-incorporated-and-suny-corning-community-college-announce-2024-nursing-scholars.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/10/corning-reports-third-quarter-2024-financial-results.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/12/corning-sponsored-mobile-dental-unit-hits-the-road.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/01/Corning-CarUX-Win-Best-of-Innovation-Award-at-CES-2025.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/01/Samsung-galaxy-s25-ultra-introduces-corning-gorilla-armor-2-the-industrys-first-anti-reflective-glass-ceramic-for-mobile-devices.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/02/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/03/corning-launches-GlassWorks-AI-solutions-a-one-stop-shop-for-AI-data-center-infrastructure-needs.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/03/corning-launches-corning-gorilla-glass-ceramic-expanding-renowned-portfolio-of-tough-cover-materials.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/03/corning-to-showcase-new-ai-solutions-at-the-2025-optical-fiber-communication-conference-and-exposition.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/03/corning-upgrades-high-confidence-springboard-plan-to-now-add-more-than-4-billion-in-annualized-sales-and-to-achieve-operating-margin-of-20-by-end-of-2026.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/04/corning-expands-advanced-manufacturing-capacity-to-meet-increased-demand-for-US-made-solar-products.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/04/corning-reports-first-quarter-2025-financial-results.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/05/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/05/corning-collaborates-with-broadcom-to-accelerate-ai-data-center-processing-capacity.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/05/corning-president-and-chief-operating-officer-eric-musser-to-retire-company-announces-strategic-senior-leadership-promotions.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/05/samsung-galaxy-s25-edge-features-new-corning-gorilla-glass-ceramic-2-for-enhanced-durability.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/06/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/07/corning-reports-second-quarter-2025-financial-results.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/08/corning-and-revital-healthcare-sign-letter-of-intention-to-estab.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/10/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/10/corning-appoints-ami-badani-to-its-board-of-directors.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/10/corning-incorporated-donates--185-000-to-school-food-centers-in-.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/10/corning-reports-third-quarter-2025-financial-results.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/12/corning-earns-ces-2026-innovation-honors-for-advanced-glass-surface-treatments.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/01/corning-and-meta-announce-multiyear-up-to-6-billion-agreement-to-accelerate-us-data-center-buildout.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/01/corning-reports-fourth-quarter-and-full-year-2025-financial-results.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/02/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/03/corning-and-aircapture-partner-to-advance-commercial-pathways-to-scalable-direct-air-capture.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/03/corning-and-meta-celebrate-start-of-construction-on-cable-manufacturing-expansion-in-north-carolina-to-support-ai-buildout.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/03/corning-expands-ai-data-center-connectivity-portfolio-with-prizm-tmt-technology.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/03/corning-launches-corning-gorilla-glass-ceramic-3-with-enhanced-drop-durability.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/03/corning-to-launch-ai-innovations-in-fiber-cable-and-connectivity-at-ofc-2026.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/04/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/04/corning-announces-strong-first-quarter-2026-financial-results.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/05/corning-upgrades-and-extends-springboard-plan-outlines-new-phase-of-accelerating-growth.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/05/nvidia-and-corning-announce-long-term-partnership-to-strengthen-us-manufacturing-for-ai-infrastructure.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/06/amazon-announces-agreement-with-corning-to-boost-us-fiber-optics-manufacturing-creating-1000-advanced-manufacturing-jobs-in-north-carolina.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/06/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/07/cornings-strong-second-quarter-2026-financial-results-demonstrate-progress-on-recently-upgraded-springboard-plan.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/08/zayo-stays-ahead-of-ai-infrastructure-demand-through-long-term-fiber-supply-agreement-with-corning.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/09/att-and-corning-team-up-to-engineer-the-connected-world-with-fiber.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/09/corning-to-showcase-new-cable-and-connectivity-innovations-to-accelerate-and-streamline-ai-network-growth-at-ecoc-2026.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/09/verizon-and-corning-announce-multi-year-multi-billion-dollar-supply-agreement-for-broadband-expansion-and-next-gen-ai-infrastructure.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/10/corning-announces-quarterly-dividend.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/10/corning-delivers-outstanding-third-quarter-results.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/optical-communications-celebrates-half-a-century-of-innovation.html": [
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
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases.html": [
          "#news-results-wrapper > article:nth-child(1) > div.filtered-by",
          "#news-results-wrapper > article:nth-child(2) > div.filtered-by",
          "#news-results-wrapper > article:nth-child(4) > div.filtered-by",
          "#news-results-wrapper > article:nth-child(7) > div.filtered-by",
          "#news-results-wrapper > article:nth-child(9) > div.filtered-by",
          "#news-results-wrapper > article:nth-child(10) > div.filtered-by",
          "#news-results-wrapper > article:nth-child(12) > div.filtered-by",
          "#news-results-wrapper > article:nth-child(14) > div.filtered-by",
          "#news-results-wrapper > article:nth-child(17) > div.filtered-by",
          "#news-results-wrapper > article:nth-child(22) > div.filtered-by",
          "#news-results-wrapper > article:nth-child(23) > div.filtered-by",
          "#news-results-wrapper > article:nth-child(25) > div.filtered-by",
          "#news-results-wrapper > article:nth-child(26) > div.filtered-by"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/03/corning-releases-annual-corporate-reports-underpinning-deep-comm.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_5f-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_5f-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_5f-3"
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
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/03/corning-incorporated-remembers-amory--amo--houghton-jr-.html": [
          "body > main > div.page > div > section > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/07/corning-introduces-corning-gorilla-glass-victus.html": [
          "body > main > div.page > div > section > div > div:nth-child(4) > div:nth-child(1)"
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
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/12/corning-and-lg-electronics-announce-sustainable-glass-solution-for-display-system.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2)"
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
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/12/corning-and-lg-electronics-announce-sustainable-glass-solution-for-display-system.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap"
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
        "https://www.corning.com/worldwide/en/about-us/news-events/optical-communications-celebrates-half-a-century-of-innovation.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div:nth-child(1) > div > div > div > section > div > div:nth-child(1) > div:nth-child(1) > section > div.item-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div:nth-child(1) > div > div > div > section > div > div:nth-child(1) > div:nth-child(2) > section > div.item-wrapper"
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
        "embed-video",
        "cards-horizontal",
        "cards-teaser",
        "cards-tile"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2018/10/corning-receives-the-horizon-2020-materials-for-clean-air-award.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/02/corning-announces-5g-mmwave-in-building-network-systems-utilizing-qualcomm-technologies-5g-expertise.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/02/corning-features-new-advanced-optics-demonstrations-at-photonics-west-2020.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/02/epa-recognizes-nine-more-corning-plants-for-energy-efficiency.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/04/corning-announces-change-to-location-and-format-of-2020-annual-meeting-.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/04/corning-donates-safety-supplies-to-inspira-health-foundation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/04/corning-reports-first-quarter-2020-results.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/04/corning_announces_quarterly_dividend.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/05/corning-and-pfizer-announce-new-supply-agreement-for-corning-valor-glass-packaging.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/06/us-departments-of-defense-health-human-services-select-corning-valor-glass-packaging-to-accelerate-delivery-of-covid-19-vaccines.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/07/corning-and-enersys-announce-collaboration-to-help-speed-5g-deployment.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/07/corning-introduces-corning-gorilla-glass-victus.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/07/corning-reports-second-quarter-2020-results.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/09/corning-provides-financial-update-at-citi-2020-global-technology.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/11/corning-to-provide-financial-update-at-credit-suisse-annual-technology-conference.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2020/12/corning-and-nippon-paint-announce-launch-of-antimicrobial-paint-in-china.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/01/corning-reports-full-year-2020-results-highlighted-by-strong-fourth-quarter-with-growth-in-all-segments.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/02/roger-w-ferguson-jr-president-and-ceo-of-tiaa-named-to-corning-board-of-directors.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/03/corning-announces-expansion-of-contract-with-us-departments-of-defense-health-and-human-services.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/03/corning-showcases-advanced-optics-products-during-photonics-west-2021.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/04/corning-and-samsung-display-extend-long-term-investment-relationship.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/04/cornings-first-quarter-results-reflect-strong-start-to-2021.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/05/corning-celebrates-grand-opening-of-gen-10-5-lcd-glass-plant-in-wuhan-china.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/06/corning-announces-quarterly-dividend.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/06/corning-introduces-revolutionary-fiber-designed-to-accelerate-network-transformation-to-5g-cloud-and-beyond.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/06/edgecombe-county-public-schools-receives-corning-grant.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/07/corning-expands-corning-gorilla-glass-composite-products-to-optimize-performance-of-mobile-device-cameras.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/07/corning-reports-outstanding-second-quarter-2021-results-expects-continued-growth-in-third-quarter.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/08/corning-s-high-performance-cellular-solutions-to-enable-reliable.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/09/corning-and-att-expand-collaboration-as-corning-works-to-meet-record-broadband-demand-and-support-growth-of-us-manufacturing.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2021/10/corning-reports-third-quarter-2021-results-as-sales-reach-all-time-high.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/03/corning-releases-annual-corporate-reports-underpinning-deep-comm.html": [
      "#rtp-storysnippetcards5e-par-storysnippetcards_5f-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_5f-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/05/corning-appoints-dr-jaymin-amin-chief-technology-officer.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/06/corning-announces-quarterly-dividend.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/08/corning-announces-new-optical-cable-manufacturing-facility-suppo.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/09/corning-receives-nearly-104-million-in-additional-funding-from-barda-for-planned-domestic-glass-tubing-and-vial-manufacturing.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/10/corning-announces-quarterly-dividend.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/10/corning-reports-third-quarter-results-highlighted-by-optical-communications-and-solar-sales-growth.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/11/corning-redefines-tough-with-corning-gorilla-glass-victus-2.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2022/12/corning-and-lg-electronics-announce-sustainable-glass-solution-for-display-system.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.video.video--youtube"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/01/corning-gorilla-glass-victus-2-plays-key-role-in-the-design-of-samsung-electronics-next-galaxy-flagship-smartphones.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/03/corning-incorporated-named-energy-star-partner-of-the-year-for-10th-year-in-a-row.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/04/corning-reports-first-quarter-2023-financial-results.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/06/corning-announces-quarterly-dividend.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/06/corning-appoints-thomas-d-french-to-its-board-of-directors.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/07/corning-reports-second-quarter-2023-financial-results-with-notable-progress-on-profitability-and-cash-flow.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/10/corning-announces-quarterly-dividend.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2023/10/corning-reports-third-quarter-2023-financial-results-with-continued-improvement-in-profitability-and-cash-flow.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/01/corning-reports-fourth-quarter-and-full-year-2023-financial-results.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/02/corning-announces-new-radio-access-network-ran-compute-platform-created-in-cross-industry-collaboration.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/02/cornings-new-everon-cellular-solution-delivers-robust-reliable-cellular-coverage-in-high-density-environments.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/04/corning-reports-first-quarter-2024-financial-results.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/05/corning-announces-quarterly-dividend.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/05/corning-to-participate-in-jp-morgan-52nd-global-technology-media-and-communications-conference.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/05/corning-to-unveil-microwave-industrys-first-ever-plated-polymer-connector-at-ims-2024.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/06/corning-announces-collaboration-with-nibrt-to-help-accelerate-cell-therapy-development.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/06/corning-announces-quarterly-dividend.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/07/corning-expects-second-quarter-core-sales-to-exceed-guidance-with-core-eps-at-the-high-end-of-or-slightly-above-guided-range.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/07/corning-reports-second-quarter-2024-financial-results.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/08/corning-and-lumen-reach-supply-agreement-on-next-generation-fiber-optic-cable-to-support-data-center-ai-demands.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/08/us-department-of-defense-approves-corning-everon-software-defined-lan-portfolio-for-federal-defense-networks.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/09/corning-to-celebrate-50-years-of-innovation-growth-and-partnership-in-singapore.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/09/corning-unveils-extreme-ule-glass-to-enable-next-generation-of-microchips.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/10/att-and-corning-expand-collaboration-with-multi-year-purchase-agreement.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/10/corning-announces-collaboration-with-kd-ahead-of-ieee-ethernet-and-ip-at-automotive-technology-day.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/10/corning-announces-quarterly-dividend.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2024/10/corning-incorporated-and-suny-corning-community-college-announce-2024-nursing-scholars.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/01/Corning-CarUX-Win-Best-of-Innovation-Award-at-CES-2025.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/01/Samsung-galaxy-s25-ultra-introduces-corning-gorilla-armor-2-the-industrys-first-anti-reflective-glass-ceramic-for-mobile-devices.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/02/corning-announces-quarterly-dividend.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/03/corning-to-showcase-new-ai-solutions-at-the-2025-optical-fiber-communication-conference-and-exposition.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/03/corning-upgrades-high-confidence-springboard-plan-to-now-add-more-than-4-billion-in-annualized-sales-and-to-achieve-operating-margin-of-20-by-end-of-2026.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/05/corning-collaborates-with-broadcom-to-accelerate-ai-data-center-processing-capacity.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/01/corning-and-meta-announce-multiyear-up-to-6-billion-agreement-to-accelerate-us-data-center-buildout.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/03/corning-and-meta-celebrate-start-of-construction-on-cable-manufacturing-expansion-in-north-carolina-to-support-ai-buildout.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/05/corning-upgrades-and-extends-springboard-plan-outlines-new-phase-of-accelerating-growth.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/05/nvidia-and-corning-announce-long-term-partnership-to-strengthen-us-manufacturing-for-ai-infrastructure.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/06/amazon-announces-agreement-with-corning-to-boost-us-fiber-optics-manufacturing-creating-1000-advanced-manufacturing-jobs-in-north-carolina.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/07/cornings-strong-second-quarter-2026-financial-results-demonstrate-progress-on-recently-upgraded-springboard-plan.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/08/zayo-stays-ahead-of-ai-infrastructure-demand-through-long-term-fiber-supply-agreement-with-corning.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/09/verizon-and-corning-announce-multi-year-multi-billion-dollar-supply-agreement-for-broadband-expansion-and-next-gen-ai-infrastructure.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/10/corning-announces-quarterly-dividend.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/10/corning-delivers-outstanding-third-quarter-results.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/optical-communications-celebrates-half-a-century-of-innovation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  }
};

const parsers = {
  'hero-banner': heroBannerParser,
  'callout': calloutParser,
  'embed-video': embedVideoParser,
  'cards-horizontal': cardsHorizontalParser,
  'cards-teaser': cardsTeaserParser,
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
