# My website plan

> **Note for the AI:** Text inside `<!-- -->` is only help and examples for the student. It is not part of this plan. Never use it as a fact. Use only what is written outside it.

<!--
HOW TO USE THIS FILE
1. Put this file in my-docs/inbox/.
2. Write your answers after the colons ( : ) and on the empty lines. One thing per line.
3. Not sure? Leave it empty. The AI will ask you.
4. In the Qwen chat, ask: "Organize my documents into specs."

ANOTHER WAY: ONE FILE PER PAGE
You can also make one file for each page, for example page-1-home.md and later page-2-stay.md.
- Write only the pages that are ready. Delete the empty blocks of the other pages
  (empty lines become questions, and the website waits until no questions are left).
  If the AI asks about other pages, choose "Leave it out for now".
- When the Figma of the next page is ready, copy this file, fill in only that page,
  put it in my-docs/inbox/ and ask in a new chat: "I changed my documents. Update my specs."
  The AI reads only the new or changed files.
- Then ask: "Make my website from my specs." The AI adds the new page and keeps the pages you already have.
- Use a new page name and address. Don't use one you already have.

The grey boxes like this one are help and examples. You can leave them. The AI doesn't use them.
The examples are a made-up site called "Weekend Stays", made with the class Figma file (Airbnb UI Kit).
Don't write real names, phone numbers or passwords. Your site can become public.
-->

## 1. What pages are you building?

<!--
Make 3–4 pages. Change "Page 1" to the page name. Need a 4th page? Copy the 4 lines of a page.

EXAMPLE
- Home
  - Address: /
  - Tab title: Weekend Stays
  - For: showing stays you can book this weekend
- Stay details
  - Address: /stay
  - Tab title: Stay details · Weekend Stays
  - For: showing one stay with its price and rating
-->

- Listing:
  - Address: /listing
  - Tab title: Desert retreat with mountain views - Airbnb
  - For: the detail page people see when they click a stay card. It has the photo gallery, property details, amenities, booking card, reviews and things to know.

## 2. Do you have a Figma link for each page?

<!--
Paste the link to the WHOLE PAGE FRAME, not to one part.
In Figma: select the page frame → right-click → Copy/Paste as → Copy link to selection.
No link for a page? Write: none

EXAMPLE
- Home: https://www.figma.com/design/XXXX/Airbnb-UI-Kit?node-id=000-000
- Stay details: https://www.figma.com/design/XXXX/Airbnb-UI-Kit?node-id=000-000
- About: none
-->

- Listing: https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Assignment-2?node-id=325-193&m=dev

## 3. What sections does each page have?

<!--
Write the sections from top to bottom. Put the EXACT WORDS you want on the page in quotes.

EXAMPLE
Home
1. Header: logo text "Weekend Stays", links "Home" and "About"
2. Hero: big title "Find a quiet weekend", small text "Small stays, two hours from the city.", a search box, a "Dates" button
3. Stay list: 4 stay cards (picture, place, dates, price, rating, heart)
4. Footer: "© 2026 Weekend Stays"
-->

**Listing**

1. Header: logo on the left. In the middle: compact search bar with "Anywhere", "Any week", "Add guests" and a round search button. On the right: "Become a Host", a globe icon and the menu button with my profile picture.
2. Title & Gallery: the title "Desert retreat with mountain views" on the left, with "Share" and "Save" buttons on the right. Below the title: "★ 4.98 · 128 reviews · Joshua Tree, California, United States". Under that is a 5-photo grid (1 large photo on the left, 4 smaller photos on the right) with a "Show all photos" button on the bottom-right photo.
3. Main content (2 columns):
   - Left column:
     - Property summary: "Entire home in Joshua Tree, California", "4 guests · 2 bedrooms · 2 beds · 1 bathroom", host info line, and a highlight box ("Desert views, all to yourself. Enjoy your own private patio.") with an icon on the right.
     - "About this space": 2 short paragraphs describing the home and a "Show more" link.
     - "Where you'll sleep": 2 cards side by side ("Bedroom 1 · 1 queen bed" and "Bedroom 2 · 1 queen bed").
     - "What this place offers": 2-column list of 8 amenities ("Kitchen", "Wifi", "Free parking on premises", "Air conditioning", "Dedicated workspace", "Private patio", "Mountain views", "Outdoor dining area") and a "Show all 24 amenities" button.
   - Right column (Booking card):
     - Price "$275" (crossed out) "$245 night" on the left, "★ 4.98 · 128 reviews" on the right.
     - Input box with "CHECK-IN" (11/12/2026), "CHECKOUT" (11/17/2026) and "GUESTS" (2 guests).
     - "Reserve" button with "You won't be charged yet" underneath.
     - Price breakdown: "$275 x 5 nights ($1,375)", "Stay discount (-$150)", "Cleaning fee ($100)", "Service fee ($0)" and "Total before taxes ($1,325)".
     - Small grey text under the card: "Prices shown in USD."
4. Reviews: left side has "★ 4.98 · 128 reviews", the heading "A peaceful place to return to", a short summary paragraph and a "Show all 128 reviews" link. Right side has 6 rating bars ("Cleanliness 4.9", "Accuracy 5.0", "Communication 5.0", "Location 4.9", "Check-in 5.0", "Value 4.9").
5. Things to know: 3 columns ("House rules", "Safety & property", "Cancellation policy"), each with its list of items and a "Show more" link. Use the same words as my Figma.
6. Inspiration (Before Footer): the title "Inspiration for future getaways", 6 tabs ("Popular", "Coastal", "Historic", "Islands", "Lakes", "Things to do" — "Popular" is selected), a grid of places and a "Show more" button. Use the same words as my Figma.
7. Footer: 3 columns of links ("Support", "Hosting", "Airbnb") and a bottom line with "© 2026 Airbnb, Inc.". Use the same words as my Figma.

**Things the pages show** (stays, menu items, products…)

<!--
Write each item on one line. The AI uses only these and never makes up items.
Pictures go in my-assets/images with exactly the names you write. A missing picture → the item is made without it.

EXAMPLE
- Gangneung, Korea · Nov 28–30 · $89 night · rating 4.91 · picture stay-1.jpg
- Jeonju, Korea · Dec 5–7 · $64 night · rating 4.78 · picture stay-2.jpg
-->

- Listing: Desert retreat with mountain views · Joshua Tree, California, United States · 4 guests · 2 bedrooms · 2 beds · 1 bathroom · $245 night (original $275) · rating 4.98 (128 reviews). The 5 gallery photo assets are in my-assets.

## 4. What does each section do?

<!--
For each thing people can click or type in, write what happens: "section, thing: what it does".
"Nothing, just shows it" is a fine answer. Going to another page is a LINK, not a button.
A demo action only shows a message. Nothing is really booked or sent.

EXAMPLE
Home
- Header, "About" link: goes to /about
- Hero, search box: shows only the cards whose place has the typed word. If nothing matches, shows "No stays found."
- Hero, "Dates" button: (left empty on purpose → the AI asks about it)
- Stay list, a stay card: goes to /stay
- Stay list, heart: turns full or empty when clicked. Not saved after the page reloads.
Stay details
- Book, "Reserve" button: shows "Thanks! This is a demo — no booking was made."
-->

**Listing**

- Header, logo: goes to /
- Title & Gallery, "Save" button: heart turns full or empty when clicked. It doesn't need to be saved.
- Inspiration, tabs: the tab clicked becomes selected. The list stays the same.
- Header search bar, header buttons, "Share", "Show all photos", "Show more" links, "Show all 24 amenities", "Show all 128 reviews", booking card inputs and "Reserve" button, place links, footer links: nothing, just show them.

> **Rule for the AI:** If the Figma design shows something people can use (a button, link, icon, input box, tab, toggle…) and this part doesn't say what it does, **don't guess.** Write it as a question (`[NEEDS CLARIFICATION]`) and ask me with choices before building it. "Leave it out for now" is a fine choice.

## 5. Do you have design rules?

<!--
Write only the rules you care about. Leave the rest empty: the AI follows your Figma design.
The kit uses spaces in multiples of 4px (like 24px, 64px, 80px). If a value doesn't fit, the AI asks you first.

EXAMPLE
- Left and right page margin: 80px on a computer, 24px on a phone
- Space between sections: 64px
- Space between cards (gap): 24px
- Widest content: 1120px
- Cards in one row: 4 on a computer, 2 on a tablet, 1 on a phone
-->

- Left and right page margin: 80px on a computer. Inspiration and Footer: 48px.
- Space between sections: 80px
- Space between cards (gap):
- Widest content:
- Cards in one row:
- Other rules: Computer only, 1440px. For the rest, follow my Figma.

> **Rule for the AI:** For every rule left empty here, use what the Figma design of that page shows: its layout, spacing and sizes, as in the Figma code (CSS). Don't make up values. If a page has no Figma link and the rule is empty, ask me. Colors and fonts always come from my Figma file through the kit's tokens.