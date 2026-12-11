# Spec: Airbnb

## User stories

### Story 1 — Browse stays on the home page (Priority: P1)

As a traveler, I want to see a list of available stays with photos, prices and ratings so that I can browse options for my next getaway.

Why P1: The home page is the first page people see and its main purpose is showing stays.

Acceptance scenarios:

1. Given I am on the home page, When the page loads, Then I see a hero section with a search bar ("Where", "Check-in", "Check-out", "Who") and quick filter chips ("Flexible dates", "Entire place", "Under $120/night", "Guest favourite").
2. Given I am on the home page, When I look at the stay list, Then I see the title "Homes for your next getaway." with the subtitle "Prices shown per night, before taxes." and 12 stay cards in a row of 4.
3. Given I see a stay card, Then it shows a photo, location, distance, dates, price per night, rating and a heart save button.

### Story 2 — Search stays by place (Priority: P1)

As a traveler, I want to type a place in the search bar and see only matching stays so that I can find stays in a specific location.

Why P1: Search is the main interaction on the home page.

Acceptance scenarios:

1. Given I am on the home page, When I type a place in the "Where" search bar and press the search button, Then only stay cards whose place matches the typed word are shown.
2. Given I have searched for a place, When no stays match, Then I see the message "No stays found."

### Story 3 — Save a stay from the home page (Priority: P2)

As a traveler, I want to click the heart on a stay card so that I can mark it as saved or unsaved.

Acceptance scenarios:

1. Given I see a stay card, When I click the heart, Then the heart turns full if it was empty, or empty if it was full.
2. Given I have clicked the heart, When I reload the page, Then the heart state is not saved.

### Story 4 — View listing details (Priority: P1)

As a traveler, I want to see the full details of a listing so that I can decide whether to book it.

Why P1: The listing page is the second main page of the site.

Acceptance scenarios:

1. Given I navigate to the listing page, Then I see the title "Desert retreat with mountain views", "★ 4.98 · 128 reviews · Joshua Tree, California, United States", and a 5-photo grid.
2. Given I am on the listing page, Then the left column shows the property summary ("Entire home in Joshua Tree, California", "4 guests · 2 bedrooms · 2 beds · 1 bathroom"), a highlight box ("Desert views, all to yourself. Enjoy your own private patio."), "About this space" with a "Show more" link, "Where you'll sleep" with 2 bedroom cards, and "What this place offers" with 8 amenities and a "Show all 24 amenities" button.
3. Given I am on the listing page, Then the right column shows a booking card with "$275" crossed out, "$245 night", "★ 4.98 · 128 reviews", check-in (11/12/2026), checkout (11/17/2026), guests (2 guests), a "Reserve" button with "You won't be charged yet", and a price breakdown ($275 x 5 nights ($1,375), Stay discount (-$150), Cleaning fee ($100), Service fee ($0), Total before taxes ($1,325)).
4. Given I am on the listing page, Then I see a reviews section with "★ 4.98 · 128 reviews", the heading "A peaceful place to return to", a summary paragraph, a "Show all 128 reviews" link, and 6 rating bars (Cleanliness 4.9, Accuracy 5.0, Communication 5.0, Location 4.9, Check-in 5.0, Value 4.9).
5. Given I am on the listing page, Then I see "Things to know" with 3 columns ("House rules", "Safety & property", "Cancellation policy"), each with its list and a "Show more" link.

### Story 5 — Save a listing (Priority: P2)

As a traveler, I want to click "Save" on the listing page so that I can mark it as saved or unsaved.

Acceptance scenarios:

1. Given I am on the listing page, When I click "Save", Then the heart turns full or empty.
2. Given I have clicked "Save", When I reload the page, Then the state is not saved.

## Edge cases

- Search with no matching stays: show "No stays found."
- Listing page with no photos: show a grey placeholder box.

## Functional requirements

- FR-001: The home page MUST display 12 stay cards, 4 per row, each with a photo, location, distance, dates, price per night, rating and heart save button.
- FR-002: The "Where" search bar MUST filter stay cards by place when the search button is pressed.
- FR-003: When no stays match the search, the page MUST show "No stays found."
- FR-004: Quick filter chips MUST allow selection (one chip selected at a time). The cards do not change.
- FR-005: Service tabs ("All", "Homes", "Experiences", "Services") MUST allow selection. Nothing else changes.
- FR-006: The listing page MUST show a 5-photo grid (1 large, 4 small) with a "Show all photos" button.
- FR-007: The listing page MUST show a two-column layout: details on the left, booking card on the right.
- FR-008: The listing page MUST show reviews with 6 rating bars.
- FR-009: The listing page MUST show "Things to know" in 3 columns.
- FR-010: The heart on stay cards and the "Save" button on the listing page MUST toggle full/empty. State is not saved after reload.
- FR-011: Inspiration tabs on both pages MUST allow selection. The list stays the same.

## Key entities

- Stay: photo, place, distance, dates, price per night, rating, heart (saved or not).
- Listing: title, location, rating, review count, 5 photos, property summary, about this space, sleeping arrangements (bedroom cards), amenities, price breakdown (original price, discounted price, nights, discount, cleaning fee, service fee, total), reviews, rating categories, house rules, safety & property, cancellation policy.
- Inspiration: category tabs, place links.

## Success criteria

- SC-001: Both pages (Home and Listing) load and look like the Figma design.

## Clarifications

### Session 2026-12-10

- Q: What is the name of the site? → A: Airbnb (chosen in chat)
- Q: Who is the site for? → A: Travelers looking for vacation rentals (chosen in chat)
- Q: What three mood words describe the look? → A: Clean, warm, minimal (chosen in chat)
- Q: How will you know the website works? → A: Both pages load and look like the Figma (chosen in chat)
- Q: What should the main action color do? → A: Highlight the primary action on each page (chosen in chat)
- Q: What should text colors do? → A: Show hierarchy between headings, body and secondary text (chosen in chat)
- Q: Inspiration and Footer content from Figma? → A: Resolved from Figma screens — inspiration destinations, footer links, things to know items all filled in from Figma layers (resolved in chat)
- Q: What to show if a listing has no photos? → A: Show a grey placeholder box (chosen in chat)
