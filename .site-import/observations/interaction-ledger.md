# Website Import Observation Ledger

**Source:** <https://groclinics.com.au/>  
**Permission:** The user confirmed permission to copy the site.

## Imported pages

- Homepage: `/`
- Before and after: `/pages/hair-transplant-before-after`
- News: `/blogs/news`
- Medical team: `/pages/our-medical-team`
- Hair transplant costs: `/pages/hair-transplant-costs`

## Route checks

All five source and imported pages returned HTTP 200 at 1440×1000 and 390×844. Their measured document heights matched at both viewport sizes. Each imported route has its own title, description, Open Graph title/description/type, and Twitter card metadata.

| Page | Desktop height | Phone height |
| --- | ---: | ---: |
| Homepage | 13,325 px | 21,252 px |
| Before and after | 9,674 px | 11,716 px |
| News | 5,593 px | 12,227 px |
| Medical team | 8,858 px | 15,687 px |
| Costs | 11,731 px | 17,321 px |

Paired first-viewport screenshots are in `screenshots/`, named `original-*` and `imported-*`.

## Interaction checks

- Desktop Hair Transplant menu and Clinics “More” menu open; Escape closes the menu.
- Phone navigation opens, the Hair Transplant submenu opens, Back returns to the main menu, and Close/Escape dismiss it.
- Desktop search opens, accepts a query, and closes with Escape. The cart opens as a right-side panel and closes with Escape; the phone cart also opens and closes.
- Homepage snapshot link jumps to the snapshot section; the homepage video advances while playing.
- The costs page’s five process cards scroll forward and backward; both arrows disable at the correct ends.
- Before-and-after hero carousel advances to another case on source and imported pages.
- Phone results gallery now matches the original’s three independently scrollable rows. The detail arrows render, card details expand/collapse, and the filter panel opens/closes by button or Escape.

## Known limits

The results snapshot includes 9 of the source’s 110 cases. The filter panel and details controls work, but applying filters and paginating across all 110 records are not connected because the import contains only the first 9 cards. Other linked pages beyond the five listed above remain at their original destinations.

A third-party CustomerLabs analytics script returned HTTP 403 in preview; the page content still rendered and fresh-page checks showed no app runtime exceptions.
