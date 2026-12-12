# columns-promo

Custom **columns** block. Purpose: side-by-side promo columns (heading, short text and a call-to-action link), optionally as image cards, shadowed link-list cards, banner-header event cards, or grey link lists.

## Authoring (Document Authoring)

Model: `standalone`

Single block table. Content: one row with 2-4 cells, one promo per cell. Each cell: heading, optional text, link(s)/button. 'image': heading, then an image, then overlay text (heading, subtitle) and a button. 'shadow': heading plus a list or paragraphs of links (rendered as boxed link rows). 'shadow-blue': banner header content (date heading + location text, or a list) before the title heading, then text and a link. 'grey': eyebrow heading, title and lists of links. A cell holding only an image renders as an image column; empty cells are desktop spacers..

## Supported variations

| Variation | Option class |
| --- | --- |
| Shadow Blue | `shadow-blue` |
| Image | `image` |
| Shadow | `shadow` |
| Grey | `grey` |

## Universal Editor fields

N/A (Document Authoring project)
