/* eslint-disable */
/* global WebImporter */

import cardsTeaserParser from './parsers/cards-teaser.js';
import cardsTileParser from './parsers/cards-tile.js';
import heroBannerParser from './parsers/hero-banner.js';
import corningCleanupTransformer from './transformers/corning-cleanup.js';
import corningSectionsTransformer from './transformers/corning-sections.js';

const PAGE_TEMPLATE = {
  "name": "text-article-company",
  "urls": [
    "https://www.corning.com/worldwide/en/about-us/corporate-citizenship.html",
    "https://www.corning.com/worldwide/en/about-us/investor-relations/2019-shareholder-letter.html",
    "https://www.corning.com/worldwide/en/about-us/investor-relations/2020-annual-meeting.html",
    "https://www.corning.com/worldwide/en/about-us/news-events.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/a-message-from-our-ceo.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-2020-fourth-quarter-highlights.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2004/07/news_center_news_releases_2004_2004070801.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2005/09/news_center_news_releases_2005_2005092901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2005/10/news_center_news_releases_2005_2005102001.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2007/04/news_center_news_releases_2007_2007040201.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2008/01/newsrelease-9937.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2008/07/cablesystems_nafta_en_news_events_news_releases_2008_2008070903.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2009/06/cablesystems_emea_en_news_events_news_releases_2009_2009062201.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2010/04/cablesystems_nafta_en_news_events_news_releases_2010_2010040801.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/01/cablesystems_nafta_en_news_events_news_releases_2011_2011011401.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/01/corning-announces-fourth-quarter-and-full-year-financial-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/03/news_center_news_releases_2011_2011030201.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/03/news_center_news_releases_2011_2011030301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/03/news_center_news_releases_2011_2011032101.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/03/news_center_news_releases_2011_2011032401.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/04/news_center_news_releases_2011_2011040801.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/04/news_center_news_releases_2011_2011041401.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/04/news_center_news_releases_2011_2011042701.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/04/news_center_news_releases_2011_2011042702.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/04/news_center_news_releases_2011_2011042801.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/05/news_center_news_releases_2011_2011050201.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/05/news_center_news_releases_2011_2011051901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/06/news_center_news_releases_2011_2011060701.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/06/news_center_news_releases_2011_2011060801.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/06/news_center_news_releases_2011_2011061301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/06/news_center_news_releases_2011_2011061401.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/06/news_center_news_releases_2011_2011061601.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/06/news_center_news_releases_2011_2011062701.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/07/corning-announces-second-quarter-results.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/07/news_center_news_releases_2011_2011072001.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/07/news_center_news_releases_2011_2011072002.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/07/news_center_news_releases_2011_2011072101.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/09/cn_en_news_center_news_releases_2011_2011092901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/09/news_center_news_releases_2011_2011090801.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/09/news_releases_2011_2011091501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/10/news_center_news_releases_2011_2011100301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/10/news_center_news_releases_2011_2011100501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/10/news_center_news_releases_2011_2011101101.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/10/news_center_news_releases_2011_2011102601.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/11/_news_center_news_releases_2011_2011111401.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/11/news_center_news_releases_2011_2011112901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/12/news_center_news_releases_2011_2011120101.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/12/news_center_news_releases_2011_2011120601.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/01/news_center_news_releases_2012_2012010301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/01/news_center_news_releases_2012_2012010501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/01/news_center_news_releases_2012_2012010901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/01/news_center_news_releases_2012_2012010902.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/01/news_center_news_releases_2012_2012010903.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/01/news_center_news_releases_2012_2012012501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/01/news_center_news_releases_2012_2012013001.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/01/news_center_news_releases_2012_2012013101.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/02/news_center_news_releases_2012_2012020101.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/02/news_center_news_releases_2012_2012020102.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/02/news_center_news_releases_2012_2012020201.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/02/news_center_news_releases_2012_2012020202.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/02/news_center_news_releases_2012_2012020301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/02/news_center_news_releases_2012_2012020901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/02/news_center_news_releases_2012_2012021501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/02/news_center_news_releases_2012_2012022701.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/02/news_center_news_releases_2012_2012022801.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/03/news_center_news_releases_2012_2012030501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/03/news_center_news_releases_2012_2012031901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/03/news_center_news_releases_2012_2012032201.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/04/news_center_news_releases_2012_2012041001.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/04/news_center_news_releases_2012_2012042501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/04/news_center_news_releases_2012_2012042601.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/04/news_center_news_releases_2012_2012042602.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/05/news_center_news_releases_2012_2012050701.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/05/news_center_news_releases_2012_2012050702.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/05/news_center_news_releases_2012_2012051501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/05/news_center_news_releases_2012_2012051502.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/05/news_center_news_releases_2012_2012052901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/05/news_center_news_releases_2012_2012053101.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/06/news_center_news_releases_2012_2012060401.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/06/news_center_news_releases_2012_2012060501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/06/news_center_news_releases_2012_2012060701.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/06/news_center_news_releases_2012_2012062601.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/06/newsrelease-49837.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/07/news_center_news_releases_2012_2012071801.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/07/news_center_news_releases_2012_2012071901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/07/news_center_news_releases_2012_2012071902.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/07/news_center_news_releases_2012_2012072401.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/07/news_center_news_releases_2012_2012072501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/08/news_center_news_releases_2012_2012082801.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/09/news_center_news_releases_2012_2012091201.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/09/news_center_news_releases_2012_2012092501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/10/news_center_news_releases_2012_2012100301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/10/news_center_news_releases_2012_2012100302.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/10/news_center_news_releases_2012_2012101601.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/10/news_center_news_releases_2012_2012102401.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/10/news_center_news_releases_2012_2012102601.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/10/news_center_news_releases_2012_2012102602.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/10/news_center_news_releases_2012_2012102901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/11/news_center_news_releases_2012_2012110101.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/11/news_center_news_releases_2012_2012110801.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/11/news_center_news_releases_2012_2012110901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/11/news_center_news_releases_2012_2012112701.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/11/news_center_news_releases_2012_2012112702.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/01/news_center_news_releases_2013_2013010301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/01/news_center_news_releases_2013_2013010702.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/01/news_center_news_releases_2013_2013010801.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/01/news_center_news_releases_2013_2013012501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/01/news_center_news_releases_2013_2013012901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/02/news_center_news_releases_2013_2013020501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/02/news_center_news_releases_2013_2013020601.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/02/news_center_news_releases_2013_2013020801.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/02/news_center_news_releases_2013_2013022701.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/02/news_center_news_releases_2013_2013022702.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/03/news_center_news_releases_2013_2013031801.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/04/news_center_news_releases_2013_2013040501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/04/news_center_news_releases_2013_2013042401.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/04/news_center_news_releases_2013_2013042402.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/04/news_center_news_releases_2013_2013042501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/04/news_center_news_releases_2013_2013042502.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/05/news_Center_news_releases_2013_2013052302.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/05/news_center_news_releases_2013_2013050901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/05/news_center_news_releases_2013_2013051601.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/05/news_center_news_releases_2013_2013052001.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/05/news_center_news_releases_2013_2013052002.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/05/news_center_news_releases_2013_2013052201.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/05/news_center_news_releases_2013_2013052301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/06/news_center_news_releases_2013_2013060501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/06/news_center_news_releases_2013_2013061301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/06/news_center_news_releases_2013_2013061801.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/07/news_center_news_releases_2013_2013071701.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/07/news_center_news_releases_2013_2013071702.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/07/news_center_news_releases_2013_2013072901.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/07/news_center_news_releases_2013_2013073001.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/08/news_center_news_releases_2013_2013081501.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/08/news_center_news_releases_2013_2013082801.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/09/news_center_news_releases_2013_2013090301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/09/news_center_news_releases_2013_2013090401.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/09/news_center_news_releases_2013_2013091101.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/09/news_center_news_releases_2013_2013092001.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/09/news_center_news_releases_2013_2013092601.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/09/news_center_news_releases_2013_2013093001.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/10/news_center_news_releases_2013_2013100201.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/10/news_center_news_releases_2013_2013100301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/10/news_center_news_releases_2013_2013102201.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/10/news_center_news_releases_2013_2013102202.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/10/news_center_news_releases_2013_2013103001.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/10/news_center_news_releases_2013_2013103101.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/11/news_center_news_releases_2013_2013111301.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/11/news_center_news_releases_2013_2013112001.html",
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/12/news_center_news_releases_2013_2013121101.html"
  ],
  "description": "Company news release or article: title band and breadcrumb, then long-form body copy, no hero image",
  "blocks": [
    {
      "name": "cards-teaser",
      "instances": [
        "section.story-snippets-multimedia-carousel > div.carousel",
        "div.cards-wrap",
        "div.phw-container > div.phw-content-block.phw-grid-3"
      ],
      "pageInstances": {
        "https://www.corning.com/worldwide/en/about-us/investor-relations/2020-annual-meeting.html": [
          "body > main > div.page > div > div:nth-child(5) > div.cards"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div > div:nth-child(1) > div:nth-child(4)",
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(2) > section > div > div:nth-child(1) > div.storysnippetmultimediacarousel.baseComponent > section > div.carousel.multiple.order.slick-initialized.slick-slider"
        ],
        "https://www.corning.com/worldwide/en/about-us/news-events/corning-2020-fourth-quarter-highlights.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(3)"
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
        "https://www.corning.com/worldwide/en/about-us/news-events.html": [
          "body > main > div.page > div > div:nth-child(5) > div:nth-child(1) > section > div > div:nth-child(1) > div.twocol"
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
        "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/09/news_center_news_releases_2013_2013091101.html": [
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
      "blocks": [
        "cards-teaser",
        "cards-tile"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.corning.com/worldwide/en/about-us/investor-relations/2019-shareholder-letter.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.slick-track > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.slick-track > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.item-image.video-modal-launch-wrapper"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/a-message-from-our-ceo.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/corning-2020-fourth-quarter-highlights.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2005/10/news_center_news_releases_2005_2005102001.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/03/news_center_news_releases_2011_2011030201.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/03/news_center_news_releases_2011_2011032401.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/04/news_center_news_releases_2011_2011040801.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/04/news_center_news_releases_2011_2011041401.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/04/news_center_news_releases_2011_2011042702.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/04/news_center_news_releases_2011_2011042801.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/05/news_center_news_releases_2011_2011050201.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/05/news_center_news_releases_2011_2011051901.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/06/news_center_news_releases_2011_2011061601.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/07/news_center_news_releases_2011_2011072001.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/07/news_center_news_releases_2011_2011072002.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/09/cn_en_news_center_news_releases_2011_2011092901.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/10/news_center_news_releases_2011_2011101101.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/11/_news_center_news_releases_2011_2011111401.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2011/12/news_center_news_releases_2011_2011120101.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/01/news_center_news_releases_2012_2012010901.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/01/news_center_news_releases_2012_2012010903.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/01/news_center_news_releases_2012_2012012501.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/01/news_center_news_releases_2012_2012013001.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/02/news_center_news_releases_2012_2012022701.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/08/news_center_news_releases_2012_2012082801.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2012/11/news_center_news_releases_2012_2012112701.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/01/news_center_news_releases_2013_2013010801.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/01/news_center_news_releases_2013_2013012501.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/01/news_center_news_releases_2013_2013012901.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/02/news_center_news_releases_2013_2013020501.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/02/news_center_news_releases_2013_2013022701.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/02/news_center_news_releases_2013_2013022702.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/04/news_center_news_releases_2013_2013042401.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/05/news_center_news_releases_2013_2013052002.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/05/news_center_news_releases_2013_2013052301.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/06/news_center_news_releases_2013_2013060501.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/07/news_center_news_releases_2013_2013071702.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/08/news_center_news_releases_2013_2013081501.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/09/news_center_news_releases_2013_2013090301.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/09/news_center_news_releases_2013_2013091101.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/09/news_center_news_releases_2013_2013092601.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/10/news_center_news_releases_2013_2013100201.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/10/news_center_news_releases_2013_2013102201.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/11/news_center_news_releases_2013_2013111301.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2013/12/news_center_news_releases_2013_2013121101.html": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  }
};

const parsers = {
  'cards-teaser': cardsTeaserParser,
  'cards-tile': cardsTileParser,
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
