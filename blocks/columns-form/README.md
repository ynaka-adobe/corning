# columns-form

Custom **columns** block. Purpose: content teaser (optional image, intro text and bullet list) beside a lead-capture form.

## Authoring (Document Authoring)

Model: `standalone`

Single block table. Content: one row with 2-3 cells: [optional image cell] | text cell (heading, paragraphs, list) | form cell (a single link to a same-site fragment path that holds the form, or inline content such as a 'form unavailable' message). The form cell is the cell containing a form, else the fragment-link-only cell, else the last cell. Empty cells act as layout spacers on desktop..

## Supported variations

| Variation | Option class |
| --- | --- |
| Light | `light` |

Desktop (>= 900px) layouts: default 3 cells = image 3/12 | text 6/12 | form 3/12; 2 cells = text 8/12 | form 4/12; `light` = image 4/12 beside text and form stacked in 8/12. A form fragment with no input fields (e.g. "This form is temporarily unavailable.") renders as a grey notice panel.

## Universal Editor fields

N/A (Document Authoring project)
