# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Assignment-2
- Mood words: Clean, warm, minimal

### Token intent

- Main action: Highlight the primary action on each page (real values come from Figma)
- Text: Show hierarchy between headings, body and secondary text (real values come from Figma)
- Notes from the documents: Colors and fonts come from the Figma file through the kit's tokens. Computer only, 1440px.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Navigation | Header — "main" variant for home page, "stays" variant for listing page, "stays-expanded" variant for home page search bar | Story 1, Story 4 / FR-001, FR-006 |
| Tabs | Service tabs on home page, inspiration tabs on both pages | Story 1, Story 4 / FR-005, FR-011 |
| Tag | Quick filter chips on home page ("Flexible dates", "Entire place", "Under $120/night", "Guest favourite") | Story 1 / FR-004 |
| Card | Stay card base (photo, place, dates, price, rating, heart) | Story 1 / FR-001 |
| Button | Search button, "Reserve" button, "Show more" buttons, "Show all photos", "Show all 24 amenities" | Story 1, Story 2, Story 4 |
| Icon | Heart (save) on stay cards and listing page | Story 3, Story 5 / FR-010 |
| Text | All headings, descriptions, labels, prices and body copy | All stories |
| Link | Footer links, inspiration place links, "Show more" text links | Story 1, Story 4 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Home | The first page people see. It has the search bar, and stays. | Story 1, Story 2, Story 3 / FR-001, FR-002, FR-003, FR-004, FR-005 |
| Listing | /listing | Desert retreat with mountain views - Airbnb | The detail page people see when they click a stay card. It has the photo gallery, property details, amenities, booking card, reviews and things to know. | Story 4, Story 5 / FR-006, FR-007, FR-008, FR-009, FR-010 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation (variant "main") | Logo on the left. On the right: "Become a Host", globe icon, menu button with profile picture. |
| Hero | Navigation (variant "stays-expanded"), Tag | Title: "Find your kind of getaway." Subtext: "From a weekend nearby to somewhere entirely new, feel at home anywhere." Search bar: "Where", "Check-in", "Check-out", "Who", round search button. Quick filters: "Flexible dates", "Entire place", "Under $120/night", "Guest favourite". |
| Service tabs | Tabs | "All", "Homes", "Hotels", "Experiences", "Services". "All" is selected. |
| Stay list | Card, Button, Icon, Text | Title: "Homes for your next getaway." Subtitle: "Prices shown per night, before taxes." 12 stay cards, 4 per row. Each card: Big Bear Lake, California · 946 miles away · Nov 12–17 · $219/night · rating 4.95 · image asset in my-assets. |
| Inspiration | Tabs, Link, Button | Title: "Inspiration for future getaways". 6 tabs: "Popular", "Coastal", "Historic", "Islands", "Lakes", "Things to do". "Popular" is selected. 17 destination links in 3 rows (6 per row) + "Show more destinations" link. Row 1: Valencia · Flat rentals, New York City · Flat rentals, Funchal · Cottage rentals, London · Flat rentals, Barcelona · Holiday rentals, Playa Blanca · Villa rentals. Row 2: Marbella · Villa rentals, Tenby · Holiday rentals, Tignes · Serviced apartment rentals, Seville · Serviced apartment rentals, Bath · Flat rentals, Newcastle upon Tyne · Cabin rentals. Row 3: St Ives · Holiday rentals, Scarborough · Flat rentals, Costa del Sol · Flat rentals, Athens · Pet-friendly rentals, Glasgow · Villa rentals. "Show more" button. |
| Footer | Link, Text | 3 columns: Support (Help Centre, Get help with a safety issue, AirCover, Anti-discrimination, Disability support, Cancellation options, Report neighbourhood concern), Hosting (Airbnb your home, Airbnb your hotel, Airbnb your experience, Airbnb your service, AirCover for Hosts, Hosting resources, Community Centre, Hosting responsibly, Join a free hosting class, Find a co-host, Refer a host), Airbnb (2026 Summer Release, Newsroom, Careers, Investors, Gift cards, Refer a friend to try experiences, Refer a friend to try services, Airbnb.org emergency stays). Bottom line: "© 2026 Airbnb, Inc." with "English (GB)", "£ GBP", Facebook, X, Instagram. Legal links: Privacy, Terms, UK Modern Slavery Act, Company details, Airbnb UK Limited S.172 Statement, Airbnb Payments UK Limited S.172 Statement, Airbnb Payments UK Limited Corporate Governance Statement. |

#### Listing (/listing)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation (variant "stays") | Logo on the left. Compact search bar: "Anywhere", "Any week", "Add guests", round search button. On the right: "Become a Host", globe icon, menu button with profile picture. |
| Title & Gallery | Button, Icon, Text | Title: "Desert retreat with mountain views". "Share" and "Save" buttons. "★ 4.98 · 128 reviews · Joshua Tree, California, United States". 5-photo grid (1 large left, 4 smaller right) with "Show all photos" button. Photo assets in my-assets. |
| Main content — left | Card, Button, Icon, Text | "Entire home in Joshua Tree, California". "4 guests · 2 bedrooms · 2 beds · 1 bathroom". Host info line. Highlight box: "Desert views, all to yourself. Enjoy your own private patio." with icon on the right. "About this space": 2 short paragraphs and "Show more" link. "Where you'll sleep": 2 cards ("Bedroom 1 · 1 queen bed", "Bedroom 2 · 1 queen bed"). "What this place offers": 8 amenities ("Kitchen", "Wifi", "Free parking on premises", "Air conditioning", "Dedicated workspace", "Private patio", "Mountain views", "Outdoor dining area") and "Show all 24 amenities" button. |
| Main content — right (Booking card) | Button, Text | "$275" (crossed out) "$245 night" · "★ 4.98 · 128 reviews". Input box: "CHECK-IN" (11/12/2026), "CHECKOUT" (11/17/2026), "GUESTS" (2 guests). "Reserve" button. "You won't be charged yet". Price breakdown: "$275 x 5 nights ($1,375)", "Stay discount (-$150)", "Cleaning fee ($100)", "Service fee ($0)", "Total before taxes ($1,325)". "Prices shown in USD." |
| Reviews | Text | "★ 4.98 · 128 reviews". Heading: "A peaceful place to return to". Summary paragraph. "Show all 128 reviews" link. 6 rating bars: "Cleanliness 4.9", "Accuracy 5.0", "Communication 5.0", "Location 4.9", "Check-in 5.0", "Value 4.9". |
| Things to know | Text, Link | 3 columns: "House rules" (Check-in after 3:00 pm, Checkout before 11:00 am, 4 guests maximum, No smoking), "Safety & property" (Smoke alarm, Carbon monoxide alarm, Wildlife may be present outdoors), "Cancellation policy" (Free cancellation before 5 November., Review the full policy before you reserve.). Each with "Show more" link. |
| Inspiration | Tabs, Link, Button | Title: "Inspiration for future getaways". 6 tabs: "Popular", "Coastal", "Historic", "Islands", "Lakes", "Things to do". "Popular" is selected. 17 destination links in 3 rows (6 per row) + "Show more destinations" link. Row 1: Valencia · Flat rentals, New York City · Flat rentals, Funchal · Cottage rentals, London · Flat rentals, Barcelona · Holiday rentals, Playa Blanca · Villa rentals. Row 2: Marbella · Villa rentals, Tenby · Holiday rentals, Tignes · Serviced apartment rentals, Seville · Serviced apartment rentals, Bath · Flat rentals, Newcastle upon Tyne · Cabin rentals. Row 3: St Ives · Holiday rentals, Scarborough · Flat rentals, Costa del Sol · Flat rentals, Athens · Pet-friendly rentals, Glasgow · Villa rentals. "Show more" button. |
| Footer | Link, Text | 3 columns: Support (Help Centre, Get help with a safety issue, AirCover, Anti-discrimination, Disability support, Cancellation options, Report neighbourhood concern), Hosting (Airbnb your home, Airbnb your hotel, Airbnb your experience, Airbnb your service, AirCover for Hosts, Hosting resources, Community Centre, Hosting responsibly, Join a free hosting class, Find a co-host, Refer a host), Airbnb (2026 Summer Release, Newsroom, Careers, Investors, Gift cards, Refer a friend to try experiences, Refer a friend to try services, Airbnb.org emergency stays). Bottom line: "© 2026 Airbnb, Inc." with "English (GB)", "£ GBP", Facebook, X, Instagram. Legal links: Privacy, Terms, UK Modern Slavery Act, Company details, Airbnb UK Limited S.172 Statement, Airbnb Payments UK Limited S.172 Statement, Airbnb Payments UK Limited Corporate Governance Statement. |

### Data and actions

- Home, "Where" search bar: type a place. When the search button is pressed, show only stay cards whose place matches. If none match, show "No stays found."
- Home, quick filter chips: the clicked chip becomes selected. The cards do not change.
- Home, service tabs: the clicked tab becomes selected. Nothing else changes.
- Home, stay card heart: toggles full/empty. Not saved after reload.
- Home, stay card: nothing for now (will link to listing page later).
- Home, inspiration tabs: the clicked tab becomes selected. The list stays the same.
- Listing, "Save" button: heart toggles full/empty. Not saved after reload.
- Listing, inspiration tabs: the clicked tab becomes selected. The list stays the same.
- Listing, header search bar, "Share", "Show all photos", "Show more" links, "Show all 24 amenities", "Show all 128 reviews", booking card inputs, "Reserve" button, place links, footer links: nothing, just show them.
- All data is static (demo). Nothing is really booked or sent.
