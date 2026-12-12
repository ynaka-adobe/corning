/* eslint-disable */
/* global WebImporter */

import heroBannerParser from './parsers/hero-banner.js';
import carouselHeroParser from './parsers/carousel-hero.js';
import tabsContentParser from './parsers/tabs-content.js';
import columnsMediaParser from './parsers/columns-media.js';
import cardsHorizontalParser from './parsers/cards-horizontal.js';
import calloutParser from './parsers/callout.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import cardsNewsParser from './parsers/cards-news.js';
import cardsTileParser from './parsers/cards-tile.js';
import columnsTextParser from './parsers/columns-text.js';
import tableDataParser from './parsers/table-data.js';
import embedVideoParser from './parsers/embed-video.js';
import columnsPromoParser from './parsers/columns-promo.js';
import columnsFormParser from './parsers/columns-form.js';
import formParser from './parsers/form.js';
import cardsArticleParser from './parsers/cards-article.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "content-page-hero",
  "urls": [
    "https://www.corning.com/worldwide/en.html",
    "https://www.corning.com/worldwide/en/clm.html",
    "https://www.corning.com/worldwide/en/cls-commerce-maintenance.html",
    "https://www.corning.com/worldwide/en/coc-commerce-maintenance.html",
    "https://www.corning.com/worldwide/en/coc-flexnap-announcement.html",
    "https://www.corning.com/worldwide/en/coc-flexnap-maintenance.html",
    "https://www.corning.com/worldwide/en/coc-portal-maintenance.html",
    "https://www.corning.com/worldwide/en/coming-soon.html",
    "https://www.corning.com/worldwide/en/contact-us.html",
    "https://www.corning.com/worldwide/en/cookies.html",
    "https://www.corning.com/worldwide/en/corning-cookie-policy.html",
    "https://www.corning.com/worldwide/en/disclosure-statements.html",
    "https://www.corning.com/worldwide/en/legal-notices.html",
    "https://www.corning.com/worldwide/en/moved.html",
    "https://www.corning.com/worldwide/en/password-reset.html",
    "https://www.corning.com/worldwide/en/patent-notices.html",
    "https://www.corning.com/worldwide/en/privacy-policy.html",
    "https://www.corning.com/worldwide/en/privacy-policy/binding-corporate-rules.html",
    "https://www.corning.com/worldwide/en/privacy-policy/global-data.html",
    "https://www.corning.com/worldwide/en/privacy-policy/notice_cctv.html",
    "https://www.corning.com/worldwide/en/privacy-policy/notice_vms.html",
    "https://www.corning.com/worldwide/en/privacy-policy/privacy-notice-for-customers.html",
    "https://www.corning.com/worldwide/en/privacy-policy/privacy-notice-for-suppliers.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/capabilities.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/how-to-buy.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/news-events/news-and-media.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/3d-sensing-for-next-gen-mobile-phones.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/advanced-packaging-carriers.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/augmented-reality-solutions.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/corning-leadership-in-glass-award-2018.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/custom-glass-solutions.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/menlo-micro-corning-tgv-press-release.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/precision-glass-solutions-q-a-with-dave-velasquez.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/precision-glass-solutions-team-volunteers-in-taiwan.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/wafer-level-optic-solutions.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/Semiconductor-Solutions.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity/microwave-authorized-distributors.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity/rf-connectivity.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/missile-domes-radomes.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/telescope-mirror-lens-blanks.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/analytic-instruments.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/A-25H-D0_variable_focus_liquid_lens.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/PhotonicsWest2020.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/af-explorer-kit.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series/varioptic-C-C-39N0-A1-250.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series/varioptic-C-C-39N0-A1-350.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-39N0-250.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/c-c-39n0-160-auto-focus-lens-module-new-development-kit.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/corning_varioptic_lenses_introduces_new_a-58n_variable_focus_liquid-lens.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/request_a_quote.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/subscribe-to-mailing-list.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-v-series.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-v-series/v-80r0-the-variabl-focus-and-astigmatism-lens.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-drivers.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-two-millionth-lens.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/webinar-series.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/laser-optics.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/optical-materials.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/optical-materials/germicidal-irradiation.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/semiconductor-glass-wafers.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber/light-diffusing-fiber2.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber/light-diffusing-fiber2/delft-university-of-technology-collaboration-corning-fibrance-infraconcepts-versalume.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber/light-diffusing-fiber2/webinar-privacy-notice.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/glass-powders.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/glass-powders1.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/glass-products-data-sheets.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/qsse-certificates.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/resources.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/resources.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/resources/technical-papers.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/resources/videos.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/virtual-trade-show.html",
    "https://www.corning.com/worldwide/en/products/display-glass.html",
    "https://www.corning.com/worldwide/en/products/display-glass/applications.html",
    "https://www.corning.com/worldwide/en/products/display-glass/carrying-handheld-devices-into-the-flexible-oled-future.html",
    "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog.html",
    "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/What-are-transmissive-and-emissive-displays-and-how-should-we-think-about-them.html",
    "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/a-more-connected-5G-future.html",
    "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/blog-subscription.html",
    "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/carrying-handheld-devices-into-the-flexible-oled-future.html",
    "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/corning-celebrates-opening-of-new-gen-10-5-lcd-glass-substrate.html",
    "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/duplicate-me-1.html",
    "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/going-OLED.html",
    "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/the-glass-stack.html",
    "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/the-rise-of-display-glass.html",
    "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/why-glass-matters.html",
    "https://www.corning.com/worldwide/en/products/display-glass/news/news-releases/2021/03/corning-announces-moderate-price-increase-for-display-glass-prod3.html",
    "https://www.corning.com/worldwide/en/products/display-glass/news/news-releases/2021/06/corning-announces-moderate-price-increase-for-display-glass-prod.html",
    "https://www.corning.com/worldwide/en/products/display-glass/news/news-releases/2021/corning-announces-moderate-price-increase-for-display-glass-prod.html",
    "https://www.corning.com/worldwide/en/products/display-glass/news/news-releases/2022/03/corning-astra-class-chosen-for-samsung-displays-quantum-dot-displays.html",
    "https://www.corning.com/worldwide/en/products/display-glass/news/news-releases/2023/05/corning-announces-price-increase-for-display-glass-products.html",
    "https://www.corning.com/worldwide/en/products/display-glass/our-legacy.html",
    "https://www.corning.com/worldwide/en/products/display-glass/our-legacy/a-vision-for-television.html",
    "https://www.corning.com/worldwide/en/products/display-glass/our-legacy/formed-in-air.html",
    "https://www.corning.com/worldwide/en/products/display-glass/our-legacy/fusion-for-the-future.html",
    "https://www.corning.com/worldwide/en/products/display-glass/our-legacy/the-glass-that-changed-the-world.html",
    "https://www.corning.com/worldwide/en/products/display-glass/products.html",
    "https://www.corning.com/worldwide/en/products/display-glass/products/corning-astra-glass.html",
    "https://www.corning.com/worldwide/en/products/display-glass/products/corning-astra-glass/8k-feature-article.html",
    "https://www.corning.com/worldwide/en/products/display-glass/resources/technical-papers.html",
    "https://www.corning.com/worldwide/en/products/display-glass/sid-2022.html",
    "https://www.corning.com/worldwide/en/products/display-glass/the-glass-stack.html",
    "https://www.corning.com/worldwide/en/products/display-glass/the-rise-of-display-glass.html",
    "https://www.corning.com/worldwide/en/products/display-glass/today-s-high-performance-displays-.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/20_years_DPF_1.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/20_years_DPF_2.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/20_years_DPF_3.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/50M-gpf-milestone.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/can-us-cars-get-cleaner.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/ceramics-more-than-dishes.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/corning-is-committed-to-cleaner-air.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/corning-is-committed-to-cleaner-air/facts-and-figures.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/download-forms/document-download-thank-you.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/indias-struggle-for-cleaner-air.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/industrial-applications.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/life-is-breathtaking.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2021/10/corning-announces-pricing-actions-for-emissions-control-products.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/resources/hr-recruiting-resources.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/services.html",
    "https://www.corning.com/worldwide/en/products/environmental-technologies/the-us-has-come-a-long-way-since-the-u-s-clean-air-act.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/corning-pharma-analytics.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/corning-pharma-analytics/glass-forum-web-registration.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/news-events/corning-s-durham-facility-to-help-vaccinate-the-world-with-milli.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharma-technologies-delamination.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/cerium-tubing.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/expansion-glass-tubing-for-vials.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-ampoules.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-cartridges.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-crushables.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-glass-frit-and-powder.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-nasal-delivery-systems.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-science.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-syringes.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/other-tube-applications.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/contact-us-corning-pharmaceutical-glass-tubing-vials.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/form-ebook-delivering-value-corning-velocity-coating-technology.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/form-ebook-sustainable-strategies-pharmaceutical-glass-packaging.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/parenteral-drug-association-parenteral-packaging-conference-2024.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/4-tips-to-optimize-fill-finish-in-pharmaceutical-manufacturing.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/annex-1-enhancing-pharmaceutical-safety-through-advanced-glass-vial-technologies.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/bringing-velocity-to-fill-finish-lines.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/cornings-cullet-recycling-efforts-conserve-raw-materials-and-reduce-waste.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/cornings-pharmaceutical-glass-plant-shines-with-solar-energy.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/glass-alchemy-decoding-the-types-and-properties-of-pharma-glass.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/transforming-pharmaceutical-packaging-with-sustainable-cutting-edge-solutions.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmapack-europe-2026.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/seminar-series-considerations-selecting-pharmaceutical-glass.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/subscribe-pharmaglass-insights-content.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/subscribe-sustainability-updates-content.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/webinars.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/rtu-vials.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/subscription-form.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/valor-glass.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/valor-glass/lyophilization.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/valor-glass/revolutionary-glass-package-valor-pharmaceutical.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/valor-glass/transforming-the-pharmaceutical-packaging-industry.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/velocity.html",
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/viridian.html",
    "https://www.corning.com/worldwide/en/screen-protectors.html",
    "https://www.corning.com/worldwide/en/search-feedback-thank-you.html",
    "https://www.corning.com/worldwide/en/search-maintenance.html",
    "https://www.corning.com/worldwide/en/smsprivacy-policy.html",
    "https://www.corning.com/worldwide/en/thank-you.html",
    "https://www.corning.com/worldwide/en/the-progress-report",
    "https://www.corning.com/worldwide/en/user-activation.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/ThinSheet.html",
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/resources.html"
  ],
  "description": "Content page that opens with a full-width title banner over a photo, followed by mixed block sections (cards, columns, tabs, accordions)",
  "blocks": [
    {
      "name": "hero-banner",
      "instances": [
        "div.content > div:has(> div.bannerContainer.baseComponent)",
        "div.content > div:has(> div.bannerstandard.baseComponent)",
        "div.visual.baseComponent:has(> section.module-story-snippet-visual)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/clm.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/cls-commerce-maintenance.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/coc-commerce-maintenance.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/coc-flexnap-announcement.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/coc-flexnap-maintenance.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/coc-portal-maintenance.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/coming-soon.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/contact-us.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/cookies.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/corning-cookie-policy.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/disclosure-statements.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/legal-notices.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/moved.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/password-reset.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/patent-notices.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/privacy-policy.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/privacy-policy/binding-corporate-rules.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/privacy-policy/global-data.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/privacy-policy/notice_cctv.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/privacy-policy/notice_vms.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/privacy-policy/privacy-notice-for-customers.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/privacy-policy/privacy-notice-for-suppliers.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/capabilities.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/how-to-buy.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/news-events/news-and-media.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/3d-sensing-for-next-gen-mobile-phones.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/advanced-packaging-carriers.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/augmented-reality-solutions.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/corning-leadership-in-glass-award-2018.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/custom-glass-solutions.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/menlo-micro-corning-tgv-press-release.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/precision-glass-solutions-q-a-with-dave-velasquez.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/precision-glass-solutions-team-volunteers-in-taiwan.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/wafer-level-optic-solutions.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/Semiconductor-Solutions.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(11)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity/microwave-authorized-distributors.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(11)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity/rf-connectivity.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/missile-domes-radomes.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/telescope-mirror-lens-blanks.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/analytic-instruments.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses.html": [
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/PhotonicsWest2020.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/af-explorer-kit.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series/varioptic-C-C-39N0-A1-250.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series/varioptic-C-C-39N0-A1-350.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-39N0-250.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/c-c-39n0-160-auto-focus-lens-module-new-development-kit.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/corning_varioptic_lenses_introduces_new_a-58n_variable_focus_liquid-lens.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/request_a_quote.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/subscribe-to-mailing-list.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-v-series.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-v-series/v-80r0-the-variabl-focus-and-astigmatism-lens.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-drivers.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-two-millionth-lens.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/webinar-series.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/laser-optics.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/optical-materials.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/optical-materials/germicidal-irradiation.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/semiconductor-glass-wafers.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber/light-diffusing-fiber2.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber/light-diffusing-fiber2/delft-university-of-technology-collaboration-corning-fibrance-infraconcepts-versalume.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber/light-diffusing-fiber2/webinar-privacy-notice.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/glass-powders.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/glass-powders1.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/glass-products-data-sheets.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/qsse-certificates.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/resources.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/resources.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/resources/technical-papers.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/resources/videos.html": [
          "main > div.page > div > div:nth-child(2)",
          "main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/virtual-trade-show.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/applications.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/carrying-handheld-devices-into-the-flexible-oled-future.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/What-are-transmissive-and-emissive-displays-and-how-should-we-think-about-them.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/a-more-connected-5G-future.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/blog-subscription.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/carrying-handheld-devices-into-the-flexible-oled-future.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/corning-celebrates-opening-of-new-gen-10-5-lcd-glass-substrate.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/duplicate-me-1.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/going-OLED.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/the-glass-stack.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/the-rise-of-display-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/why-glass-matters.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/news/news-releases/2021/03/corning-announces-moderate-price-increase-for-display-glass-prod3.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/news/news-releases/2021/06/corning-announces-moderate-price-increase-for-display-glass-prod.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/news/news-releases/2021/corning-announces-moderate-price-increase-for-display-glass-prod.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/news/news-releases/2022/03/corning-astra-class-chosen-for-samsung-displays-quantum-dot-displays.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/news/news-releases/2023/05/corning-announces-price-increase-for-display-glass-products.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/our-legacy.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/our-legacy/a-vision-for-television.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/our-legacy/formed-in-air.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/our-legacy/fusion-for-the-future.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/our-legacy/the-glass-that-changed-the-world.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/products.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/products/corning-astra-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/products/corning-astra-glass/8k-feature-article.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/resources/technical-papers.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/sid-2022.html": [
          "body > main > div.page > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/the-glass-stack.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/the-rise-of-display-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/today-s-high-performance-displays-.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/20_years_DPF_1.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/20_years_DPF_2.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/20_years_DPF_3.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/50M-gpf-milestone.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/can-us-cars-get-cleaner.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/ceramics-more-than-dishes.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/corning-is-committed-to-cleaner-air.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/corning-is-committed-to-cleaner-air/facts-and-figures.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/indias-struggle-for-cleaner-air.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/industrial-applications.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/life-is-breathtaking.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2021/10/corning-announces-pricing-actions-for-emissions-control-products.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/resources/hr-recruiting-resources.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/services.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/the-us-has-come-a-long-way-since-the-u-s-clean-air-act.html": [
          "body > main > div.page > div > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/corning-pharma-analytics.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/corning-pharma-analytics/glass-forum-web-registration.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/news-events/corning-s-durham-facility-to-help-vaccinate-the-world-with-milli.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharma-technologies-delamination.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/cerium-tubing.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/expansion-glass-tubing-for-vials.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-ampoules.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-cartridges.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-crushables.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-glass-frit-and-powder.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-nasal-delivery-systems.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-science.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-syringes.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/other-tube-applications.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/contact-us-corning-pharmaceutical-glass-tubing-vials.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/form-ebook-delivering-value-corning-velocity-coating-technology.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/form-ebook-sustainable-strategies-pharmaceutical-glass-packaging.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/parenteral-drug-association-parenteral-packaging-conference-2024.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/4-tips-to-optimize-fill-finish-in-pharmaceutical-manufacturing.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/annex-1-enhancing-pharmaceutical-safety-through-advanced-glass-vial-technologies.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/bringing-velocity-to-fill-finish-lines.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/cornings-cullet-recycling-efforts-conserve-raw-materials-and-reduce-waste.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/cornings-pharmaceutical-glass-plant-shines-with-solar-energy.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/glass-alchemy-decoding-the-types-and-properties-of-pharma-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/transforming-pharmaceutical-packaging-with-sustainable-cutting-edge-solutions.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmapack-europe-2026.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/seminar-series-considerations-selecting-pharmaceutical-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/subscribe-pharmaglass-insights-content.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/subscribe-sustainability-updates-content.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/webinars.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/rtu-vials.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/subscription-form.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/valor-glass.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/valor-glass/lyophilization.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/valor-glass/revolutionary-glass-package-valor-pharmaceutical.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/valor-glass/transforming-the-pharmaceutical-packaging-industry.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/velocity.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/viridian.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/screen-protectors.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/search-feedback-thank-you.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/search-maintenance.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/smsprivacy-policy.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/thank-you.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report": [
          "#main-content > div > div.hero-banner.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.corning.com/worldwide/en/user-activation.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/ThinSheet.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/resources.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en.html": [
          "body > main > div.page > div > div > div.bannerContainer.baseComponent"
        ]
      }
    },
    {
      "name": "carousel-hero",
      "instances": [
        "div.container > div.gallery-container"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en.html": [
          "body > main > div.page > div > div > div.visual.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/augmented-reality-solutions.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/Semiconductor-Solutions.html": [
          "body > main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense.html": [
          "body > main > div.page > div > div:nth-child(5) > div.imageGallery.baseComponent > section > div > div"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity/microwave-authorized-distributors.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/valor-glass/lyophilization.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div:nth-child(1) > div > section > div > div"
        ]
      }
    },
    {
      "name": "tabs-content",
      "instances": [
        "div.tabs.story > nav"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en.html": [
          "body > main > div.page > div > div > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/contact-us.html": [
          "#goToLocTab > div > div > nav"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/capabilities.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/missile-domes-radomes.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/webinar-series.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/optical-materials.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/semiconductor-glass-wafers.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber/light-diffusing-fiber2.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/our-legacy/a-vision-for-television.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/our-legacy/formed-in-air.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/our-legacy/fusion-for-the-future.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/our-legacy/the-glass-that-changed-the-world.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/sid-2022.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-cartridges.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/velocity.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/viridian.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ]
      }
    },
    {
      "name": "columns-media",
      "instances": [
        "div.tabs.story > div.carousel.tabs-carousel"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en.html": [
          "body > main > div.page > div > div > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/capabilities.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/news-events/news-and-media.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/advanced-packaging-carriers.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity/microwave-authorized-distributors.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/missile-domes-radomes.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/telescope-mirror-lens-blanks.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/webinar-series.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/optical-materials.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/semiconductor-glass-wafers.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story > div",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber/light-diffusing-fiber2.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/our-legacy.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div:nth-child(1) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/our-legacy/a-vision-for-television.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/our-legacy/formed-in-air.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/our-legacy/fusion-for-the-future.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/our-legacy/the-glass-that-changed-the-world.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/sid-2022.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div.carousel.tabs-carousel.content.multiple.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-cartridges.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/valor-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(10) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(12) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(14) > section > div > div.tabs.story",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(16) > section > div > div.tabs.story"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/velocity.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/viridian.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ]
      }
    },
    {
      "name": "cards-horizontal",
      "instances": [
        "div.cards__container--horizontal > div.cq-cards-card",
        "div.cards-wrap:has(div.cards__container--horizontal)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/advanced-optics.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber.html": [
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/resources.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/virtual-trade-show.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/cerium-tubing.html": [
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase > div > div > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/expansion-glass-tubing-for-vials.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap > div > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-ampoules.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-cartridges.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-crushables.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-glass-frit-and-powder.html": [
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase > div > div > div > div > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-science.html": [
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase > div > div > div > div > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-syringes.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div > div > div > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/other-tube-applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div.reference.parbase > div > div > div > div > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/velocity.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > div > div.cards-wrap > div > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/viridian.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7) > div > div.cards-wrap > div > div > div:nth-child(2)"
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
        "https://www.corning.com/worldwide/en.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_6a-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_6a-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_6a-3"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/how-to-buy.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_ec-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_ec-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_ec-3"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/advanced-packaging-carriers.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_3b-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_3b-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_3b-3"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/augmented-reality-solutions.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_6b-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_6b-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_6b-3"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber/light-diffusing-fiber2.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_b0-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_b0-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_b0-3"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_98-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_98-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_98-2"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/applications.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_98-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_98-3",
          "#rtp-storysnippetcards5e-par-storysnippetcards_98-2"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap > div > div > div:nth-child(3)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap > div > div > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap > div > div > div:nth-child(5)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap > div > div > div:nth-child(6)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/products/corning-astra-glass/8k-feature-article.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_f0-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_f0-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_f0-3"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/sid-2022.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_86-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_86-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_86-3"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/services.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_65-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_65-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_65-3"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/transforming-pharmaceutical-packaging-with-sustainable-cutting-edge-solutions.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasidesidebar.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/webinars.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/rtu-vials.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/valor-glass/transforming-the-pharmaceutical-packaging-industry.html": [
          "#rtp-storysnippetcards5e-par-storysnippetcards_af-1",
          "#rtp-storysnippetcards5e-par-storysnippetcards_af-2",
          "#rtp-storysnippetcards5e-par-storysnippetcards_af-3"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/viridian.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ]
      }
    },
    {
      "name": "cards-teaser",
      "instances": [
        "section.story-snippets-multimedia-carousel > div.carousel",
        "div.cards-wrap"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en.html": [
          "body > main > div.page > div > div > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/news-events/news-and-media.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/wafer-level-optic-solutions.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/Semiconductor-Solutions.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity/microwave-authorized-distributors.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/analytic-instruments.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber/light-diffusing-fiber2.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/resources.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/resources/videos.html": [
          "main > div.page > div > div:nth-child(5) > div:nth-child(2) > div > div.cards-wrap",
          "main > div.page > div > div:nth-child(5) > div:nth-child(3) > div > div.cards-wrap",
          "main > div.page > div > div:nth-child(5) > div:nth-child(4)",
          "main > div.page > div > div:nth-child(5) > div:nth-child(5) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/virtual-trade-show.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/carrying-handheld-devices-into-the-flexible-oled-future.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/What-are-transmissive-and-emissive-displays-and-how-should-we-think-about-them.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div:nth-child(1) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/a-more-connected-5G-future.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/carrying-handheld-devices-into-the-flexible-oled-future.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/duplicate-me-1.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/going-OLED.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/the-glass-stack.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/the-rise-of-display-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/why-glass-matters.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/sid-2022.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/the-glass-stack.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/the-rise-of-display-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/today-s-high-performance-displays-.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/corning-is-committed-to-cleaner-air.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/corning-pharma-analytics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharma-technologies-delamination.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/rtu-vials.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider",
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/smsprivacy-policy.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4)"
        ]
      }
    },
    {
      "name": "cards-news",
      "instances": [
        "div.container > div.story-wrapper:has(> div.featured)"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en.html": [
          "body > main > div.page > div > div > div.storySnippetMultiTile.baseComponent > div > section > div > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storySnippetMultiTile.baseComponent > div > section > div > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storySnippetMultiTile.baseComponent > div > section > div > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/products/corning-astra-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storySnippetMultiTile.baseComponent > div > section > div > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/download-forms/document-download-thank-you.html": [
          "body > main > div.page > div > div:nth-child(5) > div > div > section > div > div.story-wrapper"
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
        "https://www.corning.com/worldwide/en/products/advanced-optics.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity/microwave-authorized-distributors.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/analytic-instruments.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber/light-diffusing-fiber2.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetimagecarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/resources.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/virtual-trade-show.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tilesVisual > section > div.story-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/corning-celebrates-opening-of-new-gen-10-5-lcd-glass-substrate.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/our-legacy.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(4) > section > div > div:nth-child(1) > div.storysnippetexpanding.baseComponent > section > div.item-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/products.html": [
          "body > main > div.page > div > div:nth-child(5) > div.producttilesexpanding.baseComponent > section > div.item-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ]
      }
    },
    {
      "name": "columns-text",
      "instances": [
        "div.container > div.document-row",
        "div.text-and-icon-component__tabs > div.text-and-icon-component__tab"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/disclosure-statements.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/custom-glass-solutions.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetexpanding.baseComponent > section > div.item-wrapper",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6) > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > div > section > div > div.document-row",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity/microwave-authorized-distributors.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(8) > div > section > div > div.document-row",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(9) > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series/varioptic-C-C-39N0-A1-250.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series/varioptic-C-C-39N0-A1-350.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-39N0-250.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/laser-optics.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetexpanding.baseComponent > section > div.item-wrapper"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/optical-materials.html": [
          "body > main > div.page > div > div:nth-child(5) > div.productRelatedDocs.baseComponent > div > section > div > div.document-row"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/resources/videos.html": [
          "main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/going-OLED.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div:nth-child(2) > div > div > div > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div:nth-child(2) > div > div > div > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(1) > div:nth-child(2) > div > div > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/products/environmental-technologies/corning-is-committed-to-cleaner-air/facts-and-figures.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/screen-protectors.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/the-progress-report": [
          "#section-d8b5472c17 > div > div > div.grid-container.cmp-grid-container--3col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.aem-GridColumn.aem-GridColumn--default--12"
        ]
      }
    },
    {
      "name": "table-data",
      "instances": [
        "div.rte-reset > table",
        "div.table"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/patent-notices.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table > div > section > div > div > div > table"
        ],
        "https://www.corning.com/worldwide/en/privacy-policy.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/privacy-policy/binding-corporate-rules.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table > div > section > div > div > div > table"
        ],
        "https://www.corning.com/worldwide/en/privacy-policy/global-data.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table > div > section > div > div > div > table"
        ],
        "https://www.corning.com/worldwide/en/privacy-policy/notice_cctv.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table > div > section > div > div > div > table"
        ],
        "https://www.corning.com/worldwide/en/privacy-policy/notice_vms.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/privacy-policy/privacy-notice-for-customers.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/privacy-policy/privacy-notice-for-suppliers.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series/varioptic-C-C-39N0-A1-250.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series/varioptic-C-C-39N0-A1-350.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-s-series/varioptic-C-S-39N0-250.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-v-series/v-80r0-the-variabl-focus-and-astigmatism-lens.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharma-technologies-delamination.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/smsprivacy-policy.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table > div > section > div > div > div > table"
        ]
      }
    },
    {
      "name": "embed-video",
      "instances": [
        "div.video.baseComponent",
        "div.openmodule.baseComponent"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/advanced-optics/news-events/news-and-media.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol > section > div > div:nth-child(2) > div.video.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/telescope-mirror-lens-blanks.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3) > section > div > div:nth-child(2) > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass.html": [
          "body > main > div.page > div > div:nth-child(5) > div.openmodule.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/display-glass/applications.html": [
          "body > main > div.page > div > div:nth-child(5) > div.openmodule.baseComponent"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharma-technologies-delamination.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(5) > section > div > div:nth-child(1) > div.video.baseComponent",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(7)"
        ]
      }
    },
    {
      "name": "columns-promo",
      "instances": [
        "section.module-events-tile > ul.carousel"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses.html": [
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
        "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/blog-subscription.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/contact-us-corning-pharmaceutical-glass-tubing-vials.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/form-ebook-delivering-value-corning-velocity-coating-technology.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/form-ebook-sustainable-strategies-pharmaceutical-glass-packaging.html": [
          "#post-submission > div.inline-headingdesc > div"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/subscribe-sustainability-updates-content.html": [
          "#post-submission > div.inline-headingdesc > div"
        ]
      }
    },
    {
      "name": "form",
      "instances": [
        "div.content > div:has(> div.marketo.baseComponent)",
        "div.marketo-form"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/contact-us.html": [
          "#goToLocTab > div > div > div"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/how-to-buy.html": [
          "body > main > div.page > div > div:nth-child(5) > div.htmlcontainer"
        ],
        "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/request_a_quote.html": [
          "body > main > div.page > div > div:nth-child(5) > div.htmlcontainer"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/corning-pharma-analytics/glass-forum-web-registration.html": [
          "body > main > div.page > div > div:nth-child(5) > div > section > div > div:nth-child(1) > div > div > div.marketo__content > div.marketo-form.button--blue.label--above"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/parenteral-drug-association-parenteral-packaging-conference-2024.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/seminar-series-considerations-selecting-pharmaceutical-glass.html": [
          "#post-submission > div.inline-headingdesc > div > div > div > div"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/subscribe-pharmaglass-insights-content.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ],
        "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/subscription-form.html": [
          "body > main > div.page > div > div:nth-child(5)"
        ]
      }
    },
    {
      "name": "cards-article",
      "instances": [
        "div.aem-Grid > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding-medium"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/the-progress-report": [
          "#section-8d4c7e30f2 > div > div > div.grid-container.cmp-grid-container--2col.cmp-grid-container--padding.cmp-grid-container--padding-medium.cmp-grid-container--background-transparent.cmp-grid-container--divider.cmp-grid-container--left-sticky.aem-GridColumn.aem-GridColumn--default--12"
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
        "div.content > div:has(> div.bannerstandard.baseComponent)"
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
        "main > div.page"
      ],
      "style": null,
      "blocks": [
        "carousel-hero",
        "tabs-content",
        "columns-media",
        "cards-horizontal",
        "callout",
        "cards-teaser",
        "cards-news",
        "cards-tile",
        "columns-text",
        "table-data",
        "embed-video",
        "columns-promo",
        "columns-form",
        "form",
        "cards-article"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en.html": [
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
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(14) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_6a-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_6a-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/clm.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/cls-commerce-maintenance.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/coc-flexnap-announcement.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/coc-portal-maintenance.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/coming-soon.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/contact-us.html": [
      "div.gm-style > div:nth-child(3)",
      "#onetrust-banner-sdk",
      "body.page_home.en_us > div:nth-child(24)",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/cookies.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/corning-cookie-policy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/disclosure-statements.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/legal-notices.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/password-reset.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/privacy-policy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/privacy-policy/binding-corporate-rules.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/privacy-policy/global-data.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/privacy-policy/notice_cctv.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/privacy-policy/notice_vms.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/privacy-policy/privacy-notice-for-customers.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/privacy-policy/privacy-notice-for-suppliers.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/capabilities.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/how-to-buy.html": [
      "#onetrust-banner-sdk",
      "body.page_home.en_us > div:nth-child(20)",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_ec-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_ec-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/news-events/news-and-media.html": [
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
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/3d-sensing-for-next-gen-mobile-phones.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/advanced-packaging-carriers.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_3b-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_3b-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/corning-leadership-in-glass-award-2018.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/menlo-micro-corning-tgv-press-release.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/precision-glass-solutions-q-a-with-dave-velasquez.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/PrecisionGlassSolutions/wafer-level-optic-solutions.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/Semiconductor-Solutions.html": [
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
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity.html": [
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
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/microwave-connectivity/microwave-authorized-distributors.html": [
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
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/missile-domes-radomes.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/aerospace-defense/telescope-mirror-lens-blanks.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/analytic-instruments.html": [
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
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses.html": [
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
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(15) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/A-25H-D0_variable_focus_liquid_lens.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/PhotonicsWest2020.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series/varioptic-C-C-39N0-A1-250.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/auto-focus-lens-modules-c-c-series/varioptic-C-C-39N0-A1-350.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/corning_varioptic_lenses_introduces_new_a-58n_variable_focus_liquid-lens.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/request_a_quote.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/subscribe-to-mailing-list.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/variable-focus-lenses-v-series.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/varioptic-drivers.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/corning-varioptic-lenses/webinar-series.html": [
      "div.container.single-tab > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/laser-optics.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/optical-materials.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/optical-materials/germicidal-irradiation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/precision-inspection-optics.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_6b-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_6b-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/semiconductor-laser-optic-components/semiconductor-glass-wafers.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber/light-diffusing-fiber2.html": [
      "#rtp-storysnippetcards5e-par-storysnippetcards_b0-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_b0-2 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_b0-3 > div:nth-child(1) > div:nth-child(1)",
      "div.threesixty-modal-container",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-fiber/light-diffusing-fiber2/delft-university-of-technology-collaboration-corning-fibrance-infraconcepts-versalume.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/glass-powders1.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/glass-products-data-sheets.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/ophthalmic-glass/qsse-certificates.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/resources.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/resources/technical-papers.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/resources/videos.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.content > div:nth-child(5) > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.content > div:nth-child(5) > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.content > div:nth-child(5) > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.content > div:nth-child(5) > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.content > div:nth-child(5) > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.content > div:nth-child(5) > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__background--.no-bg > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__background--.no-bg > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards__background--.no-bg > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.content > div:nth-child(5) > div:nth-child(5) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.content > div:nth-child(5) > div:nth-child(5) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.content > div:nth-child(5) > div:nth-child(5) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.row > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/virtual-trade-show.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.carousel.multiple > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_98-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_98-3 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_98-2 > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/applications.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_98-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_98-3 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_98-2 > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/carrying-handheld-devices-into-the-flexible-oled-future.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/What-are-transmissive-and-emissive-displays-and-how-should-we-think-about-them.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/a-more-connected-5G-future.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/blog-subscription.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/carrying-handheld-devices-into-the-flexible-oled-future.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/corning-celebrates-opening-of-new-gen-10-5-lcd-glass-substrate.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/the-glass-stack.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/the-rise-of-display-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/display-views-blog/why-glass-matters.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/news/news-releases/2021/03/corning-announces-moderate-price-increase-for-display-glass-prod3.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/news/news-releases/2021/06/corning-announces-moderate-price-increase-for-display-glass-prod.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/news/news-releases/2021/corning-announces-moderate-price-increase-for-display-glass-prod.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/news/news-releases/2022/03/corning-astra-class-chosen-for-samsung-displays-quantum-dot-displays.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/our-legacy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/our-legacy/a-vision-for-television.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/our-legacy/formed-in-air.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/our-legacy/fusion-for-the-future.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(4) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.container.single-tab > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(6) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/our-legacy/the-glass-that-changed-the-world.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/products.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/products/corning-astra-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/products/corning-astra-glass/8k-feature-article.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_f0-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_f0-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/resources/technical-papers.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/sid-2022.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container",
      "#rtp-storysnippetcards5e-par-storysnippetcards_86-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_86-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.cards__container.cards--loaded > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--aemvideo"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/the-glass-stack.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/the-rise-of-display-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/display-glass/today-s-high-performance-displays-.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.slick-track > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/20_years_DPF_2.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/20_years_DPF_3.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/50M-gpf-milestone.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/can-us-cars-get-cleaner.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/ceramics-more-than-dishes.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/corning-is-committed-to-cleaner-air.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.slick-track > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/corning-is-committed-to-cleaner-air/facts-and-figures.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/download-forms/document-download-thank-you.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/indias-struggle-for-cleaner-air.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/industrial-applications.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/life-is-breathtaking.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/news-events/news-releases/2021/10/corning-announces-pricing-actions-for-emissions-control-products.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/resources/hr-recruiting-resources.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/services.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#rtp-storysnippetcards5e-par-storysnippetcards_65-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_65-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/environmental-technologies/the-us-has-come-a-long-way-since-the-u-s-clean-air-act.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.slick-track > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/corning-pharma-analytics.html": [
      "div.slick-track > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/corning-pharma-analytics/glass-forum-web-registration.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/news-events/corning-s-durham-facility-to-help-vaccinate-the-world-with-milli.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharma-technologies-delamination.html": [
      "div.slick-track > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/cerium-tubing.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-cartridges.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-crushables.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-glass-frit-and-powder.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-science.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/glass-tubing-for-syringes.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/pharmaceutical-tubing/other-tube-applications.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/contact-us-corning-pharmaceutical-glass-tubing-vials.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/form-ebook-delivering-value-corning-velocity-coating-technology.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/parenteral-drug-association-parenteral-packaging-conference-2024.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/4-tips-to-optimize-fill-finish-in-pharmaceutical-manufacturing.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmaglass-insights/annex-1-enhancing-pharmaceutical-safety-through-advanced-glass-vial-technologies.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/pharmapack-europe-2026.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/seminar-series-considerations-selecting-pharmaceutical-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/subscribe-pharmaglass-insights-content.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/resources/subscribe-sustainability-updates-content.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/rtu-vials.html": [
      "div.slick-track > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/subscription-form.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/valor-glass.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(8) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(10) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(12) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(14) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/valor-glass/revolutionary-glass-package-valor-pharmaceutical.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/valor-glass/transforming-the-pharmaceutical-packaging-industry.html": [
      "#rtp-storysnippetcards5e-par-storysnippetcards_af-1 > div:nth-child(1) > div:nth-child(1)",
      "#rtp-storysnippetcards5e-par-storysnippetcards_af-2 > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/velocity.html": [
      "div.video.video--brightcove",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/products/pharmaceutical-technologies/viridian.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/screen-protectors.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/smsprivacy-policy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/thank-you.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/the-progress-report": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "button.region-selector-open",
      "button.region-selector-close"
    ],
    "https://www.corning.com/worldwide/en/user-activation.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/products/advanced-optics/product-materials/specialty-glass-and-glass-ceramics/radiation-shielding-glass/resources.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  }
};

const parsers = {
  'hero-banner': heroBannerParser,
  'carousel-hero': carouselHeroParser,
  'tabs-content': tabsContentParser,
  'columns-media': columnsMediaParser,
  'cards-horizontal': cardsHorizontalParser,
  'callout': calloutParser,
  'cards-teaser': cardsTeaserParser,
  'cards-news': cardsNewsParser,
  'cards-tile': cardsTileParser,
  'columns-text': columnsTextParser,
  'table-data': tableDataParser,
  'embed-video': embedVideoParser,
  'columns-promo': columnsPromoParser,
  'columns-form': columnsFormParser,
  'form': formParser,
  'cards-article': cardsArticleParser,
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
