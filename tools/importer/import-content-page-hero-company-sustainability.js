/* eslint-disable */
/* global WebImporter */

import heroBannerParser from './parsers/hero-banner.js';
import tabsContentParser from './parsers/tabs-content.js';
import columnsMediaParser from './parsers/columns-media.js';
import cardsHorizontalParser from './parsers/cards-horizontal.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import columnsTextParser from './parsers/columns-text.js';
import tableDataParser from './parsers/table-data.js';
import calloutParser from './parsers/callout.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "content-page-hero-company-sustainability",
  "urls": [
    "https://www.corning.com/worldwide/en/sustainability.html",
    "https://www.corning.com/worldwide/en/sustainability/articles.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/community/cornings-recruiting-from-historically-black-colleges-isnt-just-about-diversity-its-about-hiring-the-best.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/MIT-students-get-first-hand-experience-in-Corning.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/corning-hires-its-first-stem-academy-graduate.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/office-of-stem.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/office-of-stem/corning-programs.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/office-of-stem/local-regional-partnerships-and-programs.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/office-of-stem/national-stem-organizations-and-initiatives.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/office-of-stem/state-stem-programs.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/Corning-named-best-place-to-work.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/Corning-named-diversity-leader-by-profiles-in-diversity-journal.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/Corning-named-to-best-of-the-best-for-commitment-to-diversity-and-inclusion.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/an-unlikely-friendship-sprouts.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/att-supplier-diversity-award.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/automotive-glass-solutions-leader-honored-nationally-at-black-en.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/best-of-the-best-award-2018.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/best-place-to-work-AAPD-DisabilityIN.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning-earns-high-marks-in-2022-disability-equality-index.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning-earns-top-score-in-human-rights-campaign-foundations-2023-2024-corporate-equality-index.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning-named--best-of-the-best--for-corporate-inclusion.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning-named-2023-best-place-to-work-for-disability-inclusion.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning-named-one-of-the-best-places-to-work-for-lgbt-equality.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning-named-top-supporter-of-hbcus-for-21st-consecutive-year.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning-named-vets-indexes-4-star-employer.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning-wins-corporate-inclusion-award-eight-years-in-a-row-.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning_earns_top_score_in_human_rights_campaign.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/cornings-support-for-veterans-earns-recognized-employer-distinction.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/statement-on-north-carolina-lgbt-bill-2.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/preservation.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/preservation/environmental-protection.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/preservation/global-energy-management.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/preservation/water-management.html",
    "https://www.corning.com/worldwide/en/sustainability/articles/processes.html",
    "https://www.corning.com/worldwide/en/sustainability/corning-sustainability-network.html",
    "https://www.corning.com/worldwide/en/sustainability/disclosures.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers-redirect.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/austria.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/belgium-flanders.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/belgium-wallonia.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/bulgaria.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/croatia.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/cyprus.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/czech-republic.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/denmark.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/estonia.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/finland.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/france.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/germany.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/greece.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/hungary.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/ireland.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/italy.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/latvia.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/lithuania.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/luxembourg.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/malta.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/norway.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/poland.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/portugal.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/romania.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/slovakia.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/slovenia.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/spain.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/sweden.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/switzerland.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/the-netherlands.html",
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/united-kingdom.html",
    "https://www.corning.com/worldwide/en/sustainability/erg-articles/corning-family-support-network-launches.html",
    "https://www.corning.com/worldwide/en/sustainability/erg-articles/cpn-helps-new-hires-put-down-roots.html",
    "https://www.corning.com/worldwide/en/sustainability/erg-articles/education--advocacy-at-heart-of-spectra.html",
    "https://www.corning.com/worldwide/en/sustainability/erg-articles/take-your-kids-to-work-day-2017.html",
    "https://www.corning.com/worldwide/en/sustainability/governance.html",
    "https://www.corning.com/worldwide/en/sustainability/people.html",
    "https://www.corning.com/worldwide/en/sustainability/people/future-innovators-program.html",
    "https://www.corning.com/worldwide/en/sustainability/people/health-and-safety.html",
    "https://www.corning.com/worldwide/en/sustainability/people/health-and-safety/management-system.html",
    "https://www.corning.com/worldwide/en/sustainability/people/health-and-safety/performance.html",
    "https://www.corning.com/worldwide/en/sustainability/people/health-and-safety/policy.html",
    "https://www.corning.com/worldwide/en/sustainability/people/health-and-safety/strategy.html",
    "https://www.corning.com/worldwide/en/sustainability/people/human-rights-policy.html",
    "https://www.corning.com/worldwide/en/sustainability/people/values.html",
    "https://www.corning.com/worldwide/en/sustainability/preservation.html",
    "https://www.corning.com/worldwide/en/sustainability/preservation/a-brighter-cleaner-future.html",
    "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection.html",
    "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/WEEE-information-for-corning-customers-and-recyclers.html",
    "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/enviromental-awareness.html",
    "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/environmental-policy.html",
    "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/environmental-protection-strategy.html",
    "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/management-system.html",
    "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/success-stories.html",
    "https://www.corning.com/worldwide/en/sustainability/preservation/global-energy-management.html",
    "https://www.corning.com/worldwide/en/sustainability/preservation/global-energy-management/corning-and-energy-star.html",
    "https://www.corning.com/worldwide/en/sustainability/preservation/global-energy-management/cornings-new-solar-investments-push-new-yorks-bold-energy-goals.html",
    "https://www.corning.com/worldwide/en/sustainability/preservation/improving-air-quality.html",
    "https://www.corning.com/worldwide/en/sustainability/preservation/water-management.html",
    "https://www.corning.com/worldwide/en/sustainability/processes.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/governance.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/information-security.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/security.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility-new/accountability-archive.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility-new/archive-governance.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility-new/environmental-archive.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility-new/social-archive.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility-new/supply-chain-visibility-archive.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/accountability.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/environmental.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/governance.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/social.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/supplier-code-of-conduct.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/supplier-download-library.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/transactions-requirements.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/transactions-requirements/suppliers-payment-options.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/transactions-requirements/suppliers-payment-options/electronic-deposit-of-funds-terms-and-conditions.html",
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/transactions-requirements/suppliers-payment-options/supplier-enrollment.html",
    "https://www.corning.com/worldwide/en/sustainability/sustainability-faq.html"
  ],
  "description": "Company, careers and sustainability page that opens with a title banner over a photo, then mixed block sections (section sustainability)",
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
        "https://www.corning.com/worldwide/en/sustainability.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/community/cornings-recruiting-from-historically-black-colleges-isnt-just-about-diversity-its-about-hiring-the-best.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/MIT-students-get-first-hand-experience-in-Corning.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/corning-hires-its-first-stem-academy-graduate.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/office-of-stem.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/office-of-stem/corning-programs.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/office-of-stem/local-regional-partnerships-and-programs.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/office-of-stem/national-stem-organizations-and-initiatives.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/office-of-stem/state-stem-programs.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/Corning-named-best-place-to-work.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/Corning-named-diversity-leader-by-profiles-in-diversity-journal.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/Corning-named-to-best-of-the-best-for-commitment-to-diversity-and-inclusion.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/an-unlikely-friendship-sprouts.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/att-supplier-diversity-award.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/automotive-glass-solutions-leader-honored-nationally-at-black-en.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/best-of-the-best-award-2018.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/best-place-to-work-AAPD-DisabilityIN.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning-earns-high-marks-in-2022-disability-equality-index.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning-earns-top-score-in-human-rights-campaign-foundations-2023-2024-corporate-equality-index.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning-named--best-of-the-best--for-corporate-inclusion.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning-named-2023-best-place-to-work-for-disability-inclusion.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning-named-one-of-the-best-places-to-work-for-lgbt-equality.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning-named-top-supporter-of-hbcus-for-21st-consecutive-year.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning-named-vets-indexes-4-star-employer.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning-wins-corporate-inclusion-award-eight-years-in-a-row-.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning_earns_top_score_in_human_rights_campaign.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/cornings-support-for-veterans-earns-recognized-employer-distinction.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/statement-on-north-carolina-lgbt-bill-2.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/preservation.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/preservation/environmental-protection.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/preservation/water-management.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/processes.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/corning-sustainability-network.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/disclosures.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers-redirect.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/austria.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/belgium-flanders.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/belgium-wallonia.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/bulgaria.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/croatia.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/cyprus.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/czech-republic.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/denmark.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/estonia.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/finland.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/france.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/germany.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/greece.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/hungary.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/ireland.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/italy.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/latvia.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/lithuania.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/luxembourg.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/malta.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/norway.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/poland.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/portugal.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/romania.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/slovakia.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/slovenia.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/spain.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/sweden.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/switzerland.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/the-netherlands.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/united-kingdom.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/erg-articles/corning-family-support-network-launches.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/erg-articles/cpn-helps-new-hires-put-down-roots.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/erg-articles/education--advocacy-at-heart-of-spectra.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/erg-articles/take-your-kids-to-work-day-2017.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/governance.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/people.html": [
          "body > main > div:nth-of-type(2) > div > div:nth-of-type(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/people/future-innovators-program.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/people/health-and-safety.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/people/health-and-safety/management-system.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/people/health-and-safety/performance.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/people/health-and-safety/policy.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/people/health-and-safety/strategy.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/people/human-rights-policy.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/people/values.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/a-brighter-cleaner-future.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/WEEE-information-for-corning-customers-and-recyclers.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/enviromental-awareness.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/environmental-policy.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/environmental-protection-strategy.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/management-system.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/success-stories.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/global-energy-management.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/global-energy-management/corning-and-energy-star.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/global-energy-management/cornings-new-solar-investments-push-new-yorks-bold-energy-goals.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/improving-air-quality.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/water-management.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/governance.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/information-security.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/security.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility-new/accountability-archive.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility-new/archive-governance.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility-new/environmental-archive.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility-new/social-archive.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility-new/supply-chain-visibility-archive.html": [
          "body > main > div.page > div > div:nth-child(3)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/accountability.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/environmental.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/governance.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/social.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/supplier-code-of-conduct.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/supplier-download-library.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/transactions-requirements.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/transactions-requirements/suppliers-payment-options.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/transactions-requirements/suppliers-payment-options/electronic-deposit-of-funds-terms-and-conditions.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/transactions-requirements/suppliers-payment-options/supplier-enrollment.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/sustainability-faq.html": [
          "body > main > div.page > div > div:nth-child(2)"
        ]
      }
    },
    {
      "name": "tabs-content",
      "instances": [
        "div.tabs.story > nav"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/sustainability.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > nav"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles.html": [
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
        "https://www.corning.com/worldwide/en/sustainability.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story > div"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/office-of-stem.html": [
          "body > main > div.page > div > div:nth-child(5) > div.tabbed.baseComponent > section > div > div.tabs.story"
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
        "https://www.corning.com/worldwide/en/sustainability/articles/people/community/cornings-recruiting-from-historically-black-colleges-isnt-just-about-diversity-its-about-hiring-the-best.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/an-unlikely-friendship-sprouts.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning_earns_top_score_in_human_rights_campaign.html": [
          "body > main > div.page > div > div:nth-child(5) > div.twocol"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/cornings-support-for-veterans-earns-recognized-employer-distinction.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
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
        "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/office-of-stem.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/Corning-named-best-place-to-work.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/Corning-named-diversity-leader-by-profiles-in-diversity-journal.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/Corning-named-to-best-of-the-best-for-commitment-to-diversity-and-inclusion.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards > div > div.cards-wrap"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/global-energy-management/cornings-new-solar-investments-push-new-yorks-bold-energy-goals.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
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
        "https://www.corning.com/worldwide/en/sustainability/articles/preservation/environmental-protection.html": [
          "body > main > div.page > div > div:nth-child(5) > div.grid-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/corning-sustainability-network.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(6)"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental.html": [
          "body > main > div.page > div > div:nth-child(5) > div.grid-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/a-brighter-cleaner-future.html": [
          "body > main > div.page > div > div:nth-child(5) > div.grid-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection.html": [
          "body > main > div.page > div > div:nth-child(5) > div.grid-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/enviromental-awareness.html": [
          "body > main > div.page > div > div:nth-child(5) > div.grid-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/environmental-protection-strategy.html": [
          "body > main > div.page > div > div:nth-child(5) > div.grid-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/management-system.html": [
          "body > main > div.page > div > div:nth-child(5) > div.grid-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/success-stories.html": [
          "body > main > div.page > div > div:nth-child(5) > div.grid-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/global-energy-management.html": [
          "body > main > div.page > div > div:nth-child(5) > div.grid-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/global-energy-management/corning-and-energy-star.html": [
          "body > main > div.page > div > div:nth-child(5) > div.grid-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/improving-air-quality.html": [
          "body > main > div.page > div > div:nth-child(5) > div.grid-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/preservation/water-management.html": [
          "body > main > div.page > div > div:nth-child(5) > div.grid-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility.html": [
          "body > main > div.page > div > div:nth-child(5) > div.testimonials.baseComponent"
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
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/austria.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_11ba-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/belgium-flanders.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_d9e-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_603d-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/belgium-wallonia.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_e482-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_978-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/finland.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_8453-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_71a-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/france.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_1219-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/germany.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_6388-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/ireland.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_b621-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_9b29-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/italy.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_57a3-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_522e-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/luxembourg.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_9151-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_725c-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/portugal.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_777-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_c24b-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/spain.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_3f75-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/sweden.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_3460-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_d49b-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/united-kingdom.html": [
          "#rtp-storysnippettabbed5c-par-tabbed_6500-1 > div.table-container",
          "#rtp-storysnippettabbed5c-par-tabbed_116e-1 > div.table-container"
        ],
        "https://www.corning.com/worldwide/en/sustainability/people/human-rights-policy.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/accountability.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table > div > section > div > div > div > table"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/governance.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/social.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/supplier-code-of-conduct.html": [
          "body > main > div.page > div > div:nth-child(5) > div.table > div > section > div > div > div > table"
        ],
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/transactions-requirements.html": [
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
        "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/governance.html": [
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div:nth-child(1)",
          "body > main > div.page > div > div:nth-child(5) > div.storyasiderelatedcontent.baseComponent > section > div > div.wrapper > div.featured.second-item"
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
        "tabs-content",
        "columns-media",
        "cards-horizontal",
        "cards-teaser",
        "columns-text",
        "table-data",
        "callout"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/sustainability.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/sustainability/articles.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/sustainability/articles/people.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.col-sm-9 > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.col-sm-9 > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.col-sm-9 > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.col-sm-9 > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.col-sm-9 > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.col-sm-9 > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards-carousel > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube"
    ],
    "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/office-of-stem.html": [
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "section.story-snippets-multimedia-carousel.module-carousel > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/office-of-stem/corning-programs.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/office-of-stem/local-regional-partnerships-and-programs.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/office-of-stem/national-stem-organizations-and-initiatives.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/articles/people/community/education/STEM/office-of-stem/state-stem-programs.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/Corning-named-diversity-leader-by-profiles-in-diversity-journal.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/automotive-glass-solutions-leader-honored-nationally-at-black-en.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning-named-one-of-the-best-places-to-work-for-lgbt-equality.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning-wins-corporate-inclusion-award-eight-years-in-a-row-.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/corning_earns_top_score_in_human_rights_campaign.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/articles/people/diversity/cornings-support-for-veterans-earns-recognized-employer-distinction.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/austria.html": [
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/belgium-flanders.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/belgium-wallonia.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/bulgaria.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/croatia.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/czech-republic.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/estonia.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/finland.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/france.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/germany.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/ireland.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/italy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/latvia.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/lithuania.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/luxembourg.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/norway.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/poland.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/portugal.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/romania.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/slovenia.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/spain.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/sweden.html": [
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/switzerland.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/the-netherlands.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/environmental/weee-information-for-corning-customers-and-recyclers/united-kingdom.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.page > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > section:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.threesixty-modal-container"
    ],
    "https://www.corning.com/worldwide/en/sustainability/erg-articles/corning-family-support-network-launches.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/erg-articles/education--advocacy-at-heart-of-spectra.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/erg-articles/take-your-kids-to-work-day-2017.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/people.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.col-sm-9 > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.col-sm-9 > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.col-sm-9 > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.col-sm-9 > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.col-sm-9 > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(9) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.col-sm-9 > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(11) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.cards-carousel > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)",
      "div.video.video--youtube"
    ],
    "https://www.corning.com/worldwide/en/sustainability/people/future-innovators-program.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/people/health-and-safety.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/people/health-and-safety/management-system.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/people/health-and-safety/policy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/people/health-and-safety/strategy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/people/human-rights-policy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/people/values.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/preservation/a-brighter-cleaner-future.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/WEEE-information-for-corning-customers-and-recyclers.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/enviromental-awareness.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/environmental-policy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/environmental-protection-strategy.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/management-system.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/preservation/environmental-protection/success-stories.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/preservation/global-energy-management.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/preservation/global-energy-management/corning-and-energy-star.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/preservation/improving-air-quality.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/governance.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/information-security.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/security.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility-new/archive-governance.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility-new/environmental-archive.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility-new/social-archive.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility-new/supply-chain-visibility-archive.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/accountability.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/environmental.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/governance.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/social.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/supplier-code-of-conduct.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/supplier-download-library.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/transactions-requirements.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/transactions-requirements/suppliers-payment-options.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/transactions-requirements/suppliers-payment-options/electronic-deposit-of-funds-terms-and-conditions.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/sustainability/processes/supply-chain-social-responsibility/supplier-responsibility/transactions-requirements/suppliers-payment-options/supplier-enrollment.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  }
};

const parsers = {
  'hero-banner': heroBannerParser,
  'tabs-content': tabsContentParser,
  'columns-media': columnsMediaParser,
  'cards-horizontal': cardsHorizontalParser,
  'cards-teaser': cardsTeaserParser,
  'columns-text': columnsTextParser,
  'table-data': tableDataParser,
  'callout': calloutParser,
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
