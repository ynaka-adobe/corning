# form

Custom **custom** block. Purpose: Lead-generation / request / sign-up form (contact sales, request demo, download guide, job alert, printed brochure).

## Authoring (Document Authoring)

Model: `standalone`

Single block table. Content: one row per field: Label (rich text; leading/trailing * = required) | type (text, email, tel, number, date, url, textarea, select, checkboxes, radio, consent, hidden, submit) | options (list or comma separated) or placeholder | optional "required". Single-cell rows are free content (heading/intro/note) kept in order. Optional "action" row with a link = POST endpoint (JSON); optional "confirmation" row = thank-you text. Alternatively a single link to a same-origin .json form definition.

## Supported variations

| Variation | Option class |
| --- | --- |
| Alt | `alt` |
| Alt 2 | `alt-2` |
| Blue | `blue` |

## Universal Editor fields

N/A (Document Authoring project)
