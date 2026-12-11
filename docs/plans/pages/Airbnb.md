---
kind: page
site: Airbnb
revision: 8
status: approved
source_ref: my-docs/specs/plan.md; my-website/figma/Home.png; my-website/figma/Listing.png
facts_complete: true
open_questions: 0
---

# Website assembly plan — Airbnb

Built from `my-docs/specs/plan.md`, `my-docs/specs/spec.md`, `my-website/figma/Home.png`, and `my-website/figma/Listing.png` using reviewed catalog components and approved `SF Pro` typography tokens. Revision 8 reverts all 12 Home stay cards back to Figma's exact locations, distances, dates, prices, and ratings (keeping `/listing` links), adds a full-width horizontal divider line (`Text` `divider={true}`) between the Support/Hosting/Airbnb footer columns and the bottom 2 rows of footer text on both pages, and applies a full Figma typography hierarchy pass (`display` 40px bold hero headline, `heading` 24px semibold section titles, `label` 14px semibold subheadings).

```page-spec
{
  "title": "Airbnb",
  "locale": "en",
  "catalog": {
    "Navigation": {
      "codeHash": "d8bc4d4fd0f0d363622cde7f8ea7468f8cfad9a5a1635ea75596534cbb6b9cbc",
      "cssHash": "3c7c6466db1597c5cf85df177c9d311b3a161dae5676cf2a38c3731047eb865e",
      "dependencyHash": "e0ee18d884456a20457e3dca58f2df977c6c3783c6d3e2b08352c5ddc68007c2",
      "tokensHash": "06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"
    },
    "Tabs": {
      "codeHash": "9bf3a2830b292e288eb52ffb3ad0fe0577b58e22da2273897f9d9007d698d5d8",
      "cssHash": "270311b8db3fdfb5a71f6c5d4fa874d95a3d29a3c590f9dc3aa7e51387fcb0c3",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"
    },
    "Chips": {
      "codeHash": "caeffdc794d7ef01ec8cde85d8005a0824d10920f7d74b1cb247bbc79288e1bc",
      "cssHash": "e8dd15dc4e213c4829381f3a269523c94577cd749f6aeeaab67c41b5f037a973",
      "dependencyHash": "a8690df98952284785ca24226f51be4418f02e3aa4bae3383aac1f3d5f15932f",
      "tokensHash": "06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"
    },
    "Card": {
      "codeHash": "9a8e115333b1182a66e43b03104d9d1a9d11c0c238f6e3697fd06aa02a34e410",
      "cssHash": "82029eb8ae9949b4410aa8331653d22df4bf7656f9ac7fdc105ce718f233a874",
      "dependencyHash": "a8690df98952284785ca24226f51be4418f02e3aa4bae3383aac1f3d5f15932f",
      "tokensHash": "06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"
    },
    "ReviewCard": {
      "codeHash": "647c31b75a15e57adcaa3ed7d437f7c3971cea6ce74e49ac97033b7c419b0e6b",
      "cssHash": "e9ae34179c4394be9d285da62e96691aee9c61fa9fccf3cc6e5515e2a9341f96",
      "dependencyHash": "a8690df98952284785ca24226f51be4418f02e3aa4bae3383aac1f3d5f15932f",
      "tokensHash": "06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"
    },
    "Button": {
      "codeHash": "7917bb30ed4fcd42ade01a78ed59fb0deda84324c7df82bfa08e1f87e1359f05",
      "cssHash": "3b13c5820aea21ec3777cfb8766ee69818af6b037e046b957d76da504e507e22",
      "dependencyHash": "f00da4792466ff3e16f1bc709a6404036b7f5b6e8a86b1117f03bc4128e0a81a",
      "tokensHash": "06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"
    },
    "Icon": {
      "codeHash": "fdff6b57e0d30452144822b0d9b0b0c3d4ae6e7a7aa85b1254550cafa915755a",
      "cssHash": "90618475f26ad96e8828c508cc9ea804b463da82c89814896a777d24834fe580",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"
    },
    "Text": {
      "codeHash": "3d67814859b5c7e633b54c829076a3666b77b091dfacd88deb26d5e33bd2e1f1",
      "cssHash": "987cb819d248e2e225a5670fcf8f7ab148e9470549ed57a8b0f64783600f4153",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Home",
      "evidence": "my-docs/specs/plan.md; my-docs/specs/spec.md; my-website/figma/Home.png",
      "responsive": "Computer only, 1440px centered max-width container for consistent scaling on wide screens (per my-docs/specs/plan.md)",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "nav-header",
              "component": "Navigation",
              "props": {
                "variant": "header",
                "logoHref": "/"
              },
              "states": ["default", "hover", "active", "focus"]
            }
          ]
        },
        {
          "id": "hero-banner",
          "items": [
            {
              "id": "hero-image",
              "image": "img-lakeside-hero",
              "alt": "Lakeside cabin surrounded by mountains and trees"
            }
          ]
        },
        {
          "id": "hero-scrim",
          "tag": "div",
          "items": [
            {
              "id": "hero-scrim-image",
              "image": "darkened-hero",
              "alt": ""
            }
          ]
        },
        {
          "id": "hero",
          "items": [
            {
              "id": "hero-title",
              "component": "Text",
              "props": {
                "as": "h1",
                "variant": "display",
                "tone": "inverse"
              },
              "children": ["Find your kind of getaway."],
              "states": ["default"]
            },
            {
              "id": "hero-subtext",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body",
                "tone": "inverse"
              },
              "children": ["From a weekend nearby to somewhere entirely new, feel at home anywhere."],
              "states": ["default"]
            },
            {
              "id": "hero-search",
              "component": "Navigation",
              "props": {
                "variant": "stays-expanded"
              },
              "bindings": {
                "onSearch": {
                  "name": "handleSearch",
                  "purpose": "Filter stay cards by place; show 'No stays found.' if none match"
                }
              },
              "states": ["default", "hover", "active", "focus"]
            }
          ]
        },
        {
          "id": "hero-filters",
          "tag": "div",
          "items": [
            {
              "id": "filter-label",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "label",
                "tone": "inverse"
              },
              "children": ["Quick filters"],
              "states": ["default"]
            },
            {
              "id": "filter-flexible",
              "component": "Chips",
              "props": {
                "variant": "default",
                "favorited": false,
                "type": "button"
              },
              "bindings": {
                "onClick": {
                  "name": "handleStaticClick",
                  "purpose": "Toggle quick filter chip selection on click"
                }
              },
              "children": ["Flexible dates"],
              "states": ["default", "hover", "active", "focus"]
            },
            {
              "id": "filter-entire",
              "component": "Chips",
              "props": {
                "variant": "default",
                "favorited": false,
                "type": "button"
              },
              "bindings": {
                "onClick": {
                  "name": "handleStaticClick",
                  "purpose": "Toggle quick filter chip selection on click"
                }
              },
              "children": ["Entire place"],
              "states": ["default", "hover", "active", "focus"]
            },
            {
              "id": "filter-price",
              "component": "Chips",
              "props": {
                "variant": "default",
                "favorited": false,
                "type": "button"
              },
              "bindings": {
                "onClick": {
                  "name": "handleStaticClick",
                  "purpose": "Toggle quick filter chip selection on click"
                }
              },
              "children": ["Under $120/night"],
              "states": ["default", "hover", "active", "focus"]
            },
            {
              "id": "filter-favourite",
              "component": "Chips",
              "props": {
                "variant": "default",
                "favorited": false,
                "type": "button"
              },
              "bindings": {
                "onClick": {
                  "name": "handleStaticClick",
                  "purpose": "Toggle quick filter chip selection on click"
                }
              },
              "children": ["Guest favourite"],
              "states": ["default", "hover", "active", "focus"]
            }
          ]
        },
        {
          "id": "service-tabs",
          "items": [
            {
              "id": "tabs-services",
              "component": "Tabs",
              "props": {
                "variant": "underline",
                "size": "md",
                "orientation": "horizontal",
                "iconPosition": "start",
                "toggleMode": false,
                "fullWidth": true,
                "defaultTab": "all",
                "label": "Service categories"
              },
              "bindings": {
                "items": {
                  "name": "serviceTabItems",
                  "purpose": "Tabs with icons for All, Homes, Hotels, Experiences, Services"
                },
                "onTabChange": {
                  "name": "handleServiceTabChange",
                  "purpose": "Update selected service tab (cards do not change)"
                }
              },
              "states": ["default", "hover", "focus"]
            }
          ]
        },
        {
          "id": "stay-list-header",
          "tag": "div",
          "items": [
            {
              "id": "stay-list-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "heading",
                "tone": "default"
              },
              "children": ["Homes for your next getaway."],
              "states": ["default"]
            },
            {
              "id": "stay-list-subtitle",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": ["Prices shown per night, before taxes."],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "stay-grid",
          "items": [
            {
              "id": "stay-card-1",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorited": false,
                "superhost": false,
                "href": "/listing",
                "title": "Joshua Tree, California",
                "subtitle": "128 miles away",
                "dates": "Nov 10–15",
                "price": "$245",
                "rating": 4.98
              },
              "bindings": {
                "imageSrc": { "name": "stayImg1", "purpose": "Stay photo from my-assets/images/img-sunlit-desert-retreat.png" },
                "onFavorite": { "name": "handleFavoriteStay", "purpose": "Toggle stay heart state in memory (not saved after reload)" }
              },
              "states": ["default", "hover", "focus"]
            },
            {
              "id": "stay-card-2",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorited": false,
                "superhost": false,
                "href": "/listing",
                "title": "Malibu, California",
                "subtitle": "On the beach",
                "dates": "Nov 3–8",
                "price": "$425",
                "rating": 4.96
              },
              "bindings": {
                "imageSrc": { "name": "stayImg2", "purpose": "Stay photo from my-assets/images/img-malibu-stay-photo.png" },
                "onFavorite": { "name": "handleFavoriteStay", "purpose": "Toggle stay heart state in memory (not saved after reload)" }
              },
              "states": ["default", "hover", "focus"]
            },
            {
              "id": "stay-card-3",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorited": false,
                "superhost": false,
                "href": "/listing",
                "title": "Big Bear Lake, California",
                "subtitle": "94 miles away",
                "dates": "Nov 12–17",
                "price": "$219",
                "rating": 4.95
              },
              "bindings": {
                "imageSrc": { "name": "stayImg3", "purpose": "Stay photo from my-assets/images/img-a-frame-forest-cabin.png" },
                "onFavorite": { "name": "handleFavoriteStay", "purpose": "Toggle stay heart state in memory (not saved after reload)" }
              },
              "states": ["default", "hover", "focus"]
            },
            {
              "id": "stay-card-4",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorited": false,
                "superhost": false,
                "href": "/listing",
                "title": "Palm Springs, California",
                "subtitle": "107 miles away",
                "dates": "Nov 5–10",
                "price": "$359",
                "rating": 4.99
              },
              "bindings": {
                "imageSrc": { "name": "stayImg4", "purpose": "Stay photo from my-assets/images/img-mid-century-pool-house.png" },
                "onFavorite": { "name": "handleFavoriteStay", "purpose": "Toggle stay heart state in memory (not saved after reload)" }
              },
              "states": ["default", "hover", "focus"]
            },
            {
              "id": "stay-card-5",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorited": false,
                "superhost": false,
                "href": "/listing",
                "title": "Topanga, California",
                "subtitle": "24 miles away",
                "dates": "Nov 8–13",
                "price": "$285",
                "rating": 4.93
              },
              "bindings": {
                "imageSrc": { "name": "stayImg5", "purpose": "Stay photo from my-assets/images/img-woodland-hideaway.png" },
                "onFavorite": { "name": "handleFavoriteStay", "purpose": "Toggle stay heart state in memory (not saved after reload)" }
              },
              "states": ["default", "hover", "focus"]
            },
            {
              "id": "stay-card-6",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorited": false,
                "superhost": false,
                "href": "/listing",
                "title": "Yucca Valley, California",
                "subtitle": "121 miles away",
                "dates": "Nov 16–21",
                "price": "$198",
                "rating": 4.97
              },
              "bindings": {
                "imageSrc": { "name": "stayImg6", "purpose": "Stay photo from my-assets/images/img-desert-adobe-casita.png" },
                "onFavorite": { "name": "handleFavoriteStay", "purpose": "Toggle stay heart state in memory (not saved after reload)" }
              },
              "states": ["default", "hover", "focus"]
            },
            {
              "id": "stay-card-7",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorited": false,
                "superhost": false,
                "href": "/listing",
                "title": "Lake Arrowhead, California",
                "subtitle": "80 miles away",
                "dates": "Nov 2–7",
                "price": "$265",
                "rating": 4.94
              },
              "bindings": {
                "imageSrc": { "name": "stayImg7", "purpose": "Stay photo from my-assets/images/img-lakeside-cabin.png" },
                "onFavorite": { "name": "handleFavoriteStay", "purpose": "Toggle stay heart state in memory (not saved after reload)" }
              },
              "states": ["default", "hover", "focus"]
            },
            {
              "id": "stay-card-8",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorited": false,
                "superhost": false,
                "href": "/listing",
                "title": "Ojai, California",
                "subtitle": "62 miles away",
                "dates": "Nov 14–19",
                "price": "$310",
                "rating": 4.92
              },
              "bindings": {
                "imageSrc": { "name": "stayImg8", "purpose": "Stay photo from my-assets/images/img-countryside-guesthouse.png" },
                "onFavorite": { "name": "handleFavoriteStay", "purpose": "Toggle stay heart state in memory (not saved after reload)" }
              },
              "states": ["default", "hover", "focus"]
            },
            {
              "id": "stay-card-9",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorited": false,
                "superhost": false,
                "href": "/listing",
                "title": "Topanga, California",
                "subtitle": "24 miles away",
                "dates": "Nov 8–13",
                "price": "$285",
                "rating": 4.93
              },
              "bindings": {
                "imageSrc": { "name": "stayImg5", "purpose": "Stay photo from my-assets/images/img-woodland-hideaway.png" },
                "onFavorite": { "name": "handleFavoriteStay", "purpose": "Toggle stay heart state in memory (not saved after reload)" }
              },
              "states": ["default", "hover", "focus"]
            },
            {
              "id": "stay-card-10",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorited": false,
                "superhost": false,
                "href": "/listing",
                "title": "Yucca Valley, California",
                "subtitle": "121 miles away",
                "dates": "Nov 16–21",
                "price": "$198",
                "rating": 4.97
              },
              "bindings": {
                "imageSrc": { "name": "stayImg6", "purpose": "Stay photo from my-assets/images/img-desert-adobe-casita.png" },
                "onFavorite": { "name": "handleFavoriteStay", "purpose": "Toggle stay heart state in memory (not saved after reload)" }
              },
              "states": ["default", "hover", "focus"]
            },
            {
              "id": "stay-card-11",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorited": false,
                "superhost": false,
                "href": "/listing",
                "title": "Lake Arrowhead, California",
                "subtitle": "80 miles away",
                "dates": "Nov 2–7",
                "price": "$265",
                "rating": 4.94
              },
              "bindings": {
                "imageSrc": { "name": "stayImg7", "purpose": "Stay photo from my-assets/images/img-lakeside-cabin.png" },
                "onFavorite": { "name": "handleFavoriteStay", "purpose": "Toggle stay heart state in memory (not saved after reload)" }
              },
              "states": ["default", "hover", "focus"]
            },
            {
              "id": "stay-card-12",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorited": false,
                "superhost": false,
                "href": "/listing",
                "title": "Ojai, California",
                "subtitle": "62 miles away",
                "dates": "Nov 14–19",
                "price": "$310",
                "rating": 4.92
              },
              "bindings": {
                "imageSrc": { "name": "stayImg8", "purpose": "Stay photo from my-assets/images/img-countryside-guesthouse.png" },
                "onFavorite": { "name": "handleFavoriteStay", "purpose": "Toggle stay heart state in memory (not saved after reload)" }
              },
              "states": ["default", "hover", "focus"]
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {
              "id": "inspiration-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "heading",
                "tone": "default"
              },
              "children": ["Inspiration for future getaways"],
              "states": ["default"]
            },
            {
              "id": "tabs-inspiration",
              "component": "Tabs",
              "props": {
                "variant": "underline",
                "size": "md",
                "orientation": "horizontal",
                "iconPosition": "top",
                "toggleMode": false,
                "fullWidth": false,
                "defaultTab": "popular",
                "label": "Inspiration categories"
              },
              "bindings": {
                "items": {
                  "name": "inspirationTabItems",
                  "purpose": "Tabs for Popular, Coastal, Historic, Islands, Lakes, Things to do"
                },
                "onTabChange": {
                  "name": "handleInspirationTabChange",
                  "purpose": "Update selected inspiration tab (list stays the same)"
                }
              },
              "states": ["default", "hover", "focus"]
            }
          ]
        },
        {
          "id": "inspiration-grid",
          "tag": "div",
          "items": [
            { "id": "dest-valencia", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (no navigation)" } }, "children": ["Valencia · Flat rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "dest-nyc", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (no navigation)" } }, "children": ["New York City · Flat rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "dest-funchal", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (no navigation)" } }, "children": ["Funchal · Cottage rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "dest-london", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (no navigation)" } }, "children": ["London · Flat rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "dest-barcelona", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (no navigation)" } }, "children": ["Barcelona · Holiday rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "dest-playa-blanca", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (no navigation)" } }, "children": ["Playa Blanca · Villa rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "dest-marbella", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (no navigation)" } }, "children": ["Marbella · Villa rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "dest-tenby", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (no navigation)" } }, "children": ["Tenby · Holiday rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "dest-tignes", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (no navigation)" } }, "children": ["Tignes · Serviced apartment rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "dest-seville", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (no navigation)" } }, "children": ["Seville · Serviced apartment rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "dest-bath", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (no navigation)" } }, "children": ["Bath · Flat rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "dest-newcastle", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (no navigation)" } }, "children": ["Newcastle upon Tyne · Cabin rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "dest-st-ives", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (no navigation)" } }, "children": ["St Ives · Holiday rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "dest-scarborough", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (no navigation)" } }, "children": ["Scarborough · Flat rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "dest-costa-del-sol", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (no navigation)" } }, "children": ["Costa del Sol · Flat rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "dest-athens", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (no navigation)" } }, "children": ["Athens · Pet-friendly rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "dest-glasgow", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (no navigation)" } }, "children": ["Glasgow · Villa rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "dest-show-more-link", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (no navigation)" } }, "children": ["Show more ›"], "states": ["default", "hover", "active", "focus"] }
          ]
        },
        {
          "id": "footer-support",
          "tag": "div",
          "items": [
            { "id": "footer-support-heading", "component": "Text", "props": { "as": "h3", "variant": "label", "tone": "default" }, "children": ["Support"], "states": ["default"] },
            { "id": "sup-help", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Help Centre"], "states": ["default", "hover", "active", "focus"] },
            { "id": "sup-safety", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Get help with a safety issue"], "states": ["default", "hover", "active", "focus"] },
            { "id": "sup-aircover", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["AirCover"], "states": ["default", "hover", "active", "focus"] },
            { "id": "sup-antidisc", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Anti-discrimination"], "states": ["default", "hover", "active", "focus"] },
            { "id": "sup-disability", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Disability support"], "states": ["default", "hover", "active", "focus"] },
            { "id": "sup-cancel", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Cancellation options"], "states": ["default", "hover", "active", "focus"] },
            { "id": "sup-report", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Report neighbourhood concern"], "states": ["default", "hover", "active", "focus"] }
          ]
        },
        {
          "id": "footer-hosting",
          "tag": "div",
          "items": [
            { "id": "footer-hosting-heading", "component": "Text", "props": { "as": "h3", "variant": "label", "tone": "default" }, "children": ["Hosting"], "states": ["default"] },
            { "id": "host-home", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Airbnb your home"], "states": ["default", "hover", "active", "focus"] },
            { "id": "host-hotel", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Airbnb your hotel"], "states": ["default", "hover", "active", "focus"] },
            { "id": "host-exp", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Airbnb your experience"], "states": ["default", "hover", "active", "focus"] },
            { "id": "host-serv", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Airbnb your service"], "states": ["default", "hover", "active", "focus"] },
            { "id": "host-aircover", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["AirCover for Hosts"], "states": ["default", "hover", "active", "focus"] },
            { "id": "host-resources", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Hosting resources"], "states": ["default", "hover", "active", "focus"] },
            { "id": "host-community", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Community Centre"], "states": ["default", "hover", "active", "focus"] },
            { "id": "host-resp", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Hosting responsibly"], "states": ["default", "hover", "active", "focus"] },
            { "id": "host-class", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Join a free hosting class"], "states": ["default", "hover", "active", "focus"] },
            { "id": "host-cohost", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Find a co-host"], "states": ["default", "hover", "active", "focus"] },
            { "id": "host-refer", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Refer a host"], "states": ["default", "hover", "active", "focus"] }
          ]
        },
        {
          "id": "footer-airbnb",
          "tag": "div",
          "items": [
            { "id": "footer-airbnb-heading", "component": "Text", "props": { "as": "h3", "variant": "label", "tone": "default" }, "children": ["Airbnb"], "states": ["default"] },
            { "id": "abnb-release", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["2026 Summer Release"], "states": ["default", "hover", "active", "focus"] },
            { "id": "abnb-news", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Newsroom"], "states": ["default", "hover", "active", "focus"] },
            { "id": "abnb-careers", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Careers"], "states": ["default", "hover", "active", "focus"] },
            { "id": "abnb-investors", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Investors"], "states": ["default", "hover", "active", "focus"] },
            { "id": "abnb-gift", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Gift cards"], "states": ["default", "hover", "active", "focus"] },
            { "id": "abnb-ref-exp", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Refer a friend to try experiences"], "states": ["default", "hover", "active", "focus"] },
            { "id": "abnb-ref-serv", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Refer a friend to try services"], "states": ["default", "hover", "active", "focus"] },
            { "id": "abnb-org", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Airbnb.org emergency stays"], "states": ["default", "hover", "active", "focus"] }
          ]
        },
        {
          "id": "footer-meta",
          "tag": "div",
          "items": [
            { "id": "footer-copyright", "component": "Text", "props": { "as": "p", "variant": "body-sm", "tone": "secondary", "divider": true }, "children": ["© 2026 Airbnb, Inc. · English (GB) · £ GBP · Facebook · X · Instagram"], "states": ["default"] }
          ]
        },
        {
          "id": "footer-bottom",
          "items": [
            { "id": "legal-privacy", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Privacy"], "states": ["default", "hover", "active", "focus"] },
            { "id": "legal-terms", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Terms"], "states": ["default", "hover", "active", "focus"] },
            { "id": "legal-slavery", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["UK Modern Slavery Act"], "states": ["default", "hover", "active", "focus"] },
            { "id": "legal-company", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Company details"], "states": ["default", "hover", "active", "focus"] },
            { "id": "legal-s172-uk", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Airbnb UK Limited S.172 Statement"], "states": ["default", "hover", "active", "focus"] },
            { "id": "legal-s172-pay", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Airbnb Payments UK Limited S.172 Statement"], "states": ["default", "hover", "active", "focus"] },
            { "id": "legal-gov", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Airbnb Payments UK Limited Corporate Governance Statement"], "states": ["default", "hover", "active", "focus"] }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "grid",
          "grid-template-columns": "repeat(12, 1fr)",
          "row-gap": "calc(var(--spacing) * 5)",
          "width": "100%",
          "max-width": "calc(var(--spacing) * 360)",
          "margin-inline": "auto"
        },
        "header": {
          "grid-column": "1 / -1",
          "grid-row": "1 / 2"
        },
        "hero-banner": {
          "grid-column": "1 / -1",
          "grid-row": "2 / 3",
          "display": "flex",
          "align-items": "center",
          "height": "calc(var(--spacing) * 110)",
          "overflow": "hidden"
        },
        "hero-image": {
          "width": "100%",
          "height": "auto"
        },
        "hero-scrim": {
          "grid-column": "1 / -1",
          "grid-row": "2 / 3",
          "display": "flex",
          "height": "calc(var(--spacing) * 110)",
          "overflow": "hidden"
        },
        "hero-scrim-image": {
          "width": "100%",
          "height": "100%"
        },
        "hero": {
          "grid-column": "1 / -1",
          "grid-row": "2 / 3",
          "align-self": "start",
          "display": "grid",
          "justify-items": "center",
          "gap": "calc(var(--spacing) * 4)",
          "padding-block": "calc(var(--spacing) * 18)",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "hero-filters": {
          "grid-column": "1 / -1",
          "grid-row": "2 / 3",
          "align-self": "end",
          "display": "flex",
          "flex-wrap": "wrap",
          "justify-content": "center",
          "align-items": "center",
          "gap": "calc(var(--spacing) * 3)",
          "padding-block": "calc(var(--spacing) * 20)",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "service-tabs": {
          "grid-column": "1 / -1",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "stay-list-header": {
          "grid-column": "1 / -1",
          "display": "flex",
          "justify-content": "space-between",
          "align-items": "baseline",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "stay-grid": {
          "grid-column": "1 / -1",
          "display": "grid",
          "grid-template-columns": "repeat(4, 1fr)",
          "gap": "calc(var(--spacing) * 6)",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "inspiration": {
          "grid-column": "1 / -1",
          "display": "grid",
          "gap": "calc(var(--spacing) * 4)",
          "padding-inline": "calc(var(--spacing) * 16)",
          "padding-block": "calc(var(--spacing) * 4)"
        },
        "inspiration-grid": {
          "grid-column": "1 / -1",
          "display": "grid",
          "grid-template-columns": "repeat(6, 1fr)",
          "row-gap": "calc(var(--spacing) * 4)",
          "column-gap": "calc(var(--spacing) * 6)",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "footer-support": {
          "grid-column": "1 / 5",
          "display": "grid",
          "align-content": "start",
          "justify-items": "start",
          "gap": "calc(var(--spacing) * 2.5)",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "footer-hosting": {
          "grid-column": "5 / 9",
          "display": "grid",
          "align-content": "start",
          "justify-items": "start",
          "gap": "calc(var(--spacing) * 2.5)",
          "padding-inline": "calc(var(--spacing) * 8)"
        },
        "footer-airbnb": {
          "grid-column": "9 / 13",
          "display": "grid",
          "align-content": "start",
          "justify-items": "start",
          "gap": "calc(var(--spacing) * 2.5)",
          "padding-inline": "calc(var(--spacing) * 8)"
        },
        "footer-meta": {
          "grid-column": "1 / -1",
          "padding-inline": "calc(var(--spacing) * 16)",
          "padding-block": "calc(var(--spacing) * 2)"
        },
        "footer-bottom": {
          "grid-column": "1 / -1",
          "display": "flex",
          "flex-wrap": "wrap",
          "align-items": "center",
          "gap": "calc(var(--spacing) * 4)",
          "padding-inline": "calc(var(--spacing) * 16)",
          "padding-block": "calc(var(--spacing) * 4)"
        }
      },
      "media": []
    },
    {
      "name": "Listing",
      "path": "/listing",
      "title": "Desert retreat with mountain views - Airbnb",
      "evidence": "my-docs/specs/plan.md; my-docs/specs/spec.md; my-website/figma/Listing.png",
      "responsive": "Computer only, 1440px centered max-width container for consistent scaling on wide screens (per my-docs/specs/plan.md)",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "nav-main",
              "component": "Navigation",
              "props": {
                "variant": "main",
                "logoHref": "/"
              },
              "states": ["default", "hover", "active", "focus"]
            }
          ]
        },
        {
          "id": "title-left",
          "items": [
            {
              "id": "listing-title",
              "component": "Text",
              "props": { "as": "h1", "variant": "heading", "tone": "default" },
              "children": ["Desert retreat with mountain views"],
              "states": ["default"]
            },
            {
              "id": "listing-meta",
              "component": "Text",
              "props": { "as": "p", "variant": "body-sm", "tone": "secondary" },
              "children": ["★ 4.98 · 128 reviews · Joshua Tree, California, United States"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "title-actions",
          "tag": "div",
          "items": [
            {
              "id": "listing-share",
              "component": "Button",
              "props": { "variant": "tertiary", "size": "s", "loading": false, "type": "button" },
              "children": ["Share"],
              "states": ["default", "hover", "active", "focus"]
            },
            {
              "id": "listing-save",
              "component": "Button",
              "props": { "variant": "tertiary", "size": "s", "loading": false, "type": "button" },
              "bindings": {
                "onClick": {
                  "name": "handleToggleSave",
                  "purpose": "Toggle saved heart state in memory (not saved after reload)"
                }
              },
              "children": ["Save"],
              "states": ["default", "hover", "active", "focus"]
            }
          ]
        },
        {
          "id": "gallery",
          "items": [
            { "id": "gallery-photo-1", "image": "img-sunlit-desert-retreat", "alt": "Desert retreat with mountain views exterior" },
            { "id": "gallery-photo-2", "image": "img-living-room", "alt": "Living room interior" },
            { "id": "gallery-photo-3", "image": "img-bedroom", "alt": "Bedroom interior" },
            { "id": "gallery-photo-4", "image": "img-kitchen", "alt": "Kitchen interior" },
            { "id": "gallery-photo-5", "image": "img-private-patio", "alt": "Private patio with mountain views" }
          ]
        },
        {
          "id": "gallery-actions",
          "tag": "div",
          "items": [
            {
              "id": "show-all-photos",
              "component": "Button",
              "props": { "variant": "secondary", "size": "s", "loading": false, "type": "button" },
              "children": ["Show all photos"],
              "states": ["default", "hover", "active", "focus"]
            }
          ]
        },
        {
          "id": "listing-intro",
          "items": [
            { "id": "property-summary-title", "component": "Text", "props": { "as": "h2", "variant": "heading", "tone": "default" }, "children": ["Entire home in Joshua Tree, California"], "states": ["default"] },
            { "id": "property-summary-details", "component": "Text", "props": { "as": "p", "variant": "body", "tone": "secondary" }, "children": ["4 guests · 2 bedrooms · 2 beds · 1 bathroom"], "states": ["default"] },
            { "id": "host-info", "component": "Text", "props": { "as": "p", "variant": "body-sm", "tone": "secondary" }, "children": ["Hosted by Maya · Superhost · 3 years hosting"], "states": ["default"] },
            { "id": "highlight-box", "component": "Text", "props": { "as": "p", "variant": "label", "tone": "default" }, "children": ["Desert views, all to yourself. Enjoy your own private patio."], "states": ["default"] },
            { "id": "about-heading", "component": "Text", "props": { "as": "h2", "variant": "heading", "tone": "default" }, "children": ["About this space"], "states": ["default"] },
            { "id": "about-p1", "component": "Text", "props": { "as": "p", "variant": "body", "tone": "default" }, "children": ["Slow down in a light-filled desert hideaway, surrounded by Joshua trees and sweeping mountain views. This two-bedroom home pairs warm natural materials with the comfort of a private retreat."], "states": ["default"] },
            { "id": "about-p2", "component": "Text", "props": { "as": "p", "variant": "body", "tone": "default" }, "children": ["Spend mornings on the patio, cook together in the open kitchen, and watch the desert change colour at sunset. Joshua Tree National Park and the town's cafés are a short drive away."], "states": ["default"] },
            { "id": "about-show-more", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["Show more"], "states": ["default", "hover", "active", "focus"] }
          ]
        },
        {
          "id": "listing-sleep-header",
          "tag": "div",
          "items": [
            { "id": "sleep-heading", "component": "Text", "props": { "as": "h2", "variant": "heading", "tone": "default" }, "children": ["Where you'll sleep"], "states": ["default"] }
          ]
        },
        {
          "id": "listing-sleep-grid",
          "tag": "div",
          "items": [
            {
              "id": "bedroom-1",
              "component": "Card",
              "props": { "variant": "sleep", "favorited": false, "superhost": false, "title": "Bedroom 1", "subtitle": "1 queen bed" },
              "bindings": { "imageSrc": { "name": "sleepImg1", "purpose": "Bedroom 1 photo from my-assets/images/img-bedroom.png" } },
              "states": ["default", "hover", "focus"]
            },
            {
              "id": "bedroom-2",
              "component": "Card",
              "props": { "variant": "sleep", "favorited": false, "superhost": false, "title": "Bedroom 2", "subtitle": "1 queen bed" },
              "bindings": { "imageSrc": { "name": "sleepImg2", "purpose": "Bedroom 2 photo from my-assets/images/img-living-room.png" } },
              "states": ["default", "hover", "focus"]
            }
          ]
        },
        {
          "id": "listing-amenities-header",
          "tag": "div",
          "items": [
            { "id": "amenities-heading", "component": "Text", "props": { "as": "h2", "variant": "heading", "tone": "default" }, "children": ["What this place offers"], "states": ["default"] }
          ]
        },
        {
          "id": "listing-amenities-grid",
          "tag": "div",
          "items": [
            { "id": "amenity-icon-kitchen", "image": "icon-kitchen2x", "alt": "" },
            { "id": "amenity-kitchen", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "children": ["Kitchen"], "states": ["default"] },
            { "id": "amenity-icon-wifi", "image": "icon-wifi2x", "alt": "" },
            { "id": "amenity-wifi", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "children": ["Wifi"], "states": ["default"] },
            { "id": "amenity-icon-parking", "image": "icon-parking2x", "alt": "" },
            { "id": "amenity-parking", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "children": ["Free parking on premises"], "states": ["default"] },
            { "id": "amenity-icon-ac", "image": "icon-air-conditioning2x", "alt": "" },
            { "id": "amenity-ac", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "children": ["Air conditioning"], "states": ["default"] },
            { "id": "amenity-icon-workspace", "image": "icon-workspace2x", "alt": "" },
            { "id": "amenity-workspace", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "children": ["Dedicated workspace"], "states": ["default"] },
            { "id": "amenity-icon-patio", "image": "icon-private-patio2x", "alt": "" },
            { "id": "amenity-patio", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "children": ["Private patio"], "states": ["default"] },
            { "id": "amenity-icon-mountain", "image": "icon-mountain-views2x", "alt": "" },
            { "id": "amenity-mountain", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "children": ["Mountain views"], "states": ["default"] },
            { "id": "amenity-icon-dining", "image": "icon-outdoor-dining2x", "alt": "" },
            { "id": "amenity-dining", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "children": ["Outdoor dining area"], "states": ["default"] }
          ]
        },
        {
          "id": "listing-amenities-action",
          "tag": "div",
          "items": [
            { "id": "show-all-amenities", "component": "Button", "props": { "variant": "secondary", "size": "s", "loading": false, "type": "button" }, "children": ["Show all 24 amenities"], "states": ["default", "hover", "active", "focus"] }
          ]
        },
        {
          "id": "main-right",
          "items": [
            {
              "id": "booking-card",
              "component": "Card",
              "props": {
                "variant": "reservation",
                "favorited": false,
                "superhost": false,
                "price": "$245",
                "originalPrice": "$275",
                "rating": 4.98,
                "reviewCount": 128,
                "checkIn": "11/12/2026",
                "checkOut": "11/17/2026",
                "guests": "2 guests",
                "totalLabel": "Total before taxes",
                "totalPrice": "$1,325",
                "priceBreakdown": [
                  { "label": "$275 x 5 nights", "value": "$1,375" },
                  { "label": "Stay discount", "value": "-$150", "discount": true },
                  { "label": "Cleaning fee", "value": "$100" },
                  { "label": "Service fee", "value": "$0" }
                ]
              },
              "states": ["default", "hover", "focus"]
            },
            { "id": "prices-usd", "component": "Text", "props": { "as": "p", "variant": "body-sm", "tone": "secondary" }, "children": ["Prices shown in USD."], "states": ["default"] }
          ]
        },
        {
          "id": "reviews-left",
          "items": [
            { "id": "reviews-heading", "component": "Text", "props": { "as": "h2", "variant": "heading", "tone": "default" }, "children": ["★ 4.98 · 128 reviews"], "states": ["default"] },
            { "id": "reviews-subheading", "component": "Text", "props": { "as": "h3", "variant": "label", "tone": "default" }, "children": ["A peaceful place to return to"], "states": ["default"] },
            { "id": "reviews-summary", "component": "Text", "props": { "as": "p", "variant": "body-sm", "tone": "secondary" }, "children": ["Guests especially appreciate the easy check-in, thoughtful details and quiet desert setting. Make yourself at home, take in the views and enjoy a slower pace."], "states": ["default"] },
            { "id": "show-all-reviews", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["Show all 128 reviews"], "states": ["default", "hover", "active", "focus"] }
          ]
        },
        {
          "id": "reviews-right",
          "items": [
            {
              "id": "rating-breakdown",
              "component": "ReviewCard",
              "props": {
                "variant": "breakdown",
                "size": "wide",
                "name": "",
                "ratings": [
                  { "label": "Cleanliness", "value": 4.9 },
                  { "label": "Accuracy", "value": 5.0 },
                  { "label": "Communication", "value": 5.0 },
                  { "label": "Location", "value": 4.9 },
                  { "label": "Check-in", "value": 5.0 },
                  { "label": "Value", "value": 4.9 }
                ]
              },
              "states": ["default", "static"]
            }
          ]
        },
        {
          "id": "things-header",
          "tag": "div",
          "items": [
            { "id": "things-heading", "component": "Text", "props": { "as": "h2", "variant": "heading", "tone": "default" }, "children": ["Things to know"], "states": ["default"] }
          ]
        },
        {
          "id": "things-house-header",
          "tag": "div",
          "items": [
            { "id": "house-title", "component": "Text", "props": { "as": "h3", "variant": "label", "tone": "default" }, "children": ["House rules"], "states": ["default"] }
          ]
        },
        {
          "id": "things-house-list",
          "tag": "div",
          "items": [
            { "id": "house-icon-checkin", "image": "icon-check-in2x", "alt": "" },
            { "id": "house-1", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Check-in after 3:00 pm"], "states": ["default"] },
            { "id": "house-icon-checkout", "image": "icon-checkout2x", "alt": "" },
            { "id": "house-2", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Checkout before 11:00 am"], "states": ["default"] },
            { "id": "house-icon-guests", "image": "icon-guests2x", "alt": "" },
            { "id": "house-3", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["4 guests maximum"], "states": ["default"] },
            { "id": "house-icon-nosmoking", "image": "icon-no-smoking2x", "alt": "" },
            { "id": "house-4", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["No smoking"], "states": ["default"] }
          ]
        },
        {
          "id": "things-house-more",
          "tag": "div",
          "items": [
            { "id": "house-more", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["Show more"], "states": ["default", "hover", "active", "focus"] }
          ]
        },
        {
          "id": "things-safety",
          "tag": "div",
          "items": [
            { "id": "safety-title", "component": "Text", "props": { "as": "h3", "variant": "label", "tone": "default" }, "children": ["Safety & property"], "states": ["default"] },
            { "id": "safety-1", "component": "Text", "props": { "as": "p", "variant": "body-sm", "tone": "secondary" }, "children": ["Smoke alarm"], "states": ["default"] },
            { "id": "safety-2", "component": "Text", "props": { "as": "p", "variant": "body-sm", "tone": "secondary" }, "children": ["Carbon monoxide alarm"], "states": ["default"] },
            { "id": "safety-3", "component": "Text", "props": { "as": "p", "variant": "body-sm", "tone": "secondary" }, "children": ["Wildlife may be present outdoors"], "states": ["default"] },
            { "id": "safety-more", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["Show more"], "states": ["default", "hover", "active", "focus"] }
          ]
        },
        {
          "id": "things-cancel",
          "tag": "div",
          "items": [
            { "id": "cancel-title", "component": "Text", "props": { "as": "h3", "variant": "label", "tone": "default" }, "children": ["Cancellation policy"], "states": ["default"] },
            { "id": "cancel-1", "component": "Text", "props": { "as": "p", "variant": "body-sm", "tone": "secondary" }, "children": ["Free cancellation before 5 November."], "states": ["default"] },
            { "id": "cancel-2", "component": "Text", "props": { "as": "p", "variant": "body-sm", "tone": "secondary" }, "children": ["Review the full policy before you reserve."], "states": ["default"] },
            { "id": "cancel-more", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["Show more"], "states": ["default", "hover", "active", "focus"] }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            { "id": "listing-inspiration-title", "component": "Text", "props": { "as": "h2", "variant": "heading", "tone": "default" }, "children": ["Inspiration for future getaways"], "states": ["default"] },
            {
              "id": "listing-tabs-inspiration",
              "component": "Tabs",
              "props": {
                "variant": "underline",
                "size": "md",
                "orientation": "horizontal",
                "iconPosition": "top",
                "toggleMode": false,
                "fullWidth": false,
                "defaultTab": "popular",
                "label": "Inspiration categories"
              },
              "bindings": {
                "items": { "name": "inspirationTabItems", "purpose": "Tabs for Popular, Coastal, Historic, Islands, Lakes, Things to do" },
                "onTabChange": { "name": "handleInspirationTabChange", "purpose": "Update selected inspiration tab (list stays the same)" }
              },
              "states": ["default", "hover", "focus"]
            }
          ]
        },
        {
          "id": "inspiration-grid",
          "tag": "div",
          "items": [
            { "id": "ldest-valencia", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["Valencia · Flat rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "ldest-nyc", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["New York City · Flat rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "ldest-funchal", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["Funchal · Cottage rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "ldest-london", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["London · Flat rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "ldest-barcelona", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["Barcelona · Holiday rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "ldest-playa-blanca", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["Playa Blanca · Villa rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "ldest-marbella", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["Marbella · Villa rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "ldest-tenby", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["Tenby · Holiday rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "ldest-tignes", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["Tignes · Serviced apartment rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "ldest-seville", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["Seville · Serviced apartment rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "ldest-bath", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["Bath · Flat rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "ldest-newcastle", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["Newcastle upon Tyne · Cabin rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "ldest-st-ives", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["St Ives · Holiday rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "ldest-scarborough", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["Scarborough · Flat rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "ldest-costa-del-sol", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["Costa del Sol · Flat rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "ldest-athens", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["Athens · Pet-friendly rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "ldest-glasgow", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["Glasgow · Villa rentals"], "states": ["default", "hover", "active", "focus"] },
            { "id": "ldest-show-more-link", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable neutral text (does nothing)" } }, "children": ["Show more ›"], "states": ["default", "hover", "active", "focus"] }
          ]
        },
        {
          "id": "footer-support",
          "tag": "div",
          "items": [
            { "id": "lfooter-support-heading", "component": "Text", "props": { "as": "h3", "variant": "label", "tone": "default" }, "children": ["Support"], "states": ["default"] },
            { "id": "lsup-help", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Help Centre"], "states": ["default", "hover", "active", "focus"] },
            { "id": "lsup-safety", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Get help with a safety issue"], "states": ["default", "hover", "active", "focus"] },
            { "id": "lsup-aircover", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["AirCover"], "states": ["default", "hover", "active", "focus"] },
            { "id": "lsup-antidisc", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Anti-discrimination"], "states": ["default", "hover", "active", "focus"] },
            { "id": "lsup-disability", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Disability support"], "states": ["default", "hover", "active", "focus"] },
            { "id": "lsup-cancel", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Cancellation options"], "states": ["default", "hover", "active", "focus"] },
            { "id": "lsup-report", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Report neighbourhood concern"], "states": ["default", "hover", "active", "focus"] }
          ]
        },
        {
          "id": "footer-hosting",
          "tag": "div",
          "items": [
            { "id": "lfooter-hosting-heading", "component": "Text", "props": { "as": "h3", "variant": "label", "tone": "default" }, "children": ["Hosting"], "states": ["default"] },
            { "id": "lhost-home", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Airbnb your home"], "states": ["default", "hover", "active", "focus"] },
            { "id": "lhost-hotel", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Airbnb your hotel"], "states": ["default", "hover", "active", "focus"] },
            { "id": "lhost-exp", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Airbnb your experience"], "states": ["default", "hover", "active", "focus"] },
            { "id": "lhost-serv", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Airbnb your service"], "states": ["default", "hover", "active", "focus"] },
            { "id": "lhost-aircover", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["AirCover for Hosts"], "states": ["default", "hover", "active", "focus"] },
            { "id": "lhost-resources", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Hosting resources"], "states": ["default", "hover", "active", "focus"] },
            { "id": "lhost-community", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Community Centre"], "states": ["default", "hover", "active", "focus"] },
            { "id": "lhost-resp", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Hosting responsibly"], "states": ["default", "hover", "active", "focus"] },
            { "id": "lhost-class", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Join a free hosting class"], "states": ["default", "hover", "active", "focus"] },
            { "id": "lhost-cohost", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Find a co-host"], "states": ["default", "hover", "active", "focus"] },
            { "id": "lhost-refer", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Refer a host"], "states": ["default", "hover", "active", "focus"] }
          ]
        },
        {
          "id": "footer-airbnb",
          "tag": "div",
          "items": [
            { "id": "lfooter-airbnb-heading", "component": "Text", "props": { "as": "h3", "variant": "label", "tone": "default" }, "children": ["Airbnb"], "states": ["default"] },
            { "id": "labnb-release", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["2026 Summer Release"], "states": ["default", "hover", "active", "focus"] },
            { "id": "labnb-news", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Newsroom"], "states": ["default", "hover", "active", "focus"] },
            { "id": "labnb-careers", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Careers"], "states": ["default", "hover", "active", "focus"] },
            { "id": "labnb-investors", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Investors"], "states": ["default", "hover", "active", "focus"] },
            { "id": "labnb-gift", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Gift cards"], "states": ["default", "hover", "active", "focus"] },
            { "id": "labnb-ref-exp", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Refer a friend to try experiences"], "states": ["default", "hover", "active", "focus"] },
            { "id": "labnb-ref-serv", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Refer a friend to try services"], "states": ["default", "hover", "active", "focus"] },
            { "id": "labnb-org", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Airbnb.org emergency stays"], "states": ["default", "hover", "active", "focus"] }
          ]
        },
        {
          "id": "footer-meta",
          "tag": "div",
          "items": [
            { "id": "listing-footer-copyright", "component": "Text", "props": { "as": "p", "variant": "body-sm", "tone": "secondary", "divider": true }, "children": ["© 2026 Airbnb, Inc. · English (GB) · £ GBP · Facebook · X · Instagram"], "states": ["default"] }
          ]
        },
        {
          "id": "footer-bottom",
          "items": [
            { "id": "llegal-privacy", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Privacy"], "states": ["default", "hover", "active", "focus"] },
            { "id": "llegal-terms", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Terms"], "states": ["default", "hover", "active", "focus"] },
            { "id": "llegal-slavery", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["UK Modern Slavery Act"], "states": ["default", "hover", "active", "focus"] },
            { "id": "llegal-company", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Company details"], "states": ["default", "hover", "active", "focus"] },
            { "id": "llegal-s172-uk", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Airbnb UK Limited S.172 Statement"], "states": ["default", "hover", "active", "focus"] },
            { "id": "llegal-s172-pay", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Airbnb Payments UK Limited S.172 Statement"], "states": ["default", "hover", "active", "focus"] },
            { "id": "llegal-gov", "component": "Button", "props": { "variant": "text", "size": "s", "loading": false, "type": "button" }, "bindings": { "onClick": { "name": "handleStaticClick", "purpose": "Clickable footer text (does nothing)" } }, "children": ["Airbnb Payments UK Limited Corporate Governance Statement"], "states": ["default", "hover", "active", "focus"] }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "grid",
          "grid-template-columns": "repeat(12, 1fr)",
          "row-gap": "calc(var(--spacing) * 5)",
          "width": "100%",
          "max-width": "calc(var(--spacing) * 360)",
          "margin-inline": "auto"
        },
        "header": {
          "grid-column": "1 / -1"
        },
        "title-left": {
          "grid-column": "1 / 9",
          "display": "grid",
          "gap": "calc(var(--spacing) * 1)",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "title-actions": {
          "grid-column": "9 / 13",
          "display": "flex",
          "justify-content": "flex-end",
          "align-items": "center",
          "gap": "calc(var(--spacing) * 2)",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "gallery": {
          "grid-column": "1 / -1",
          "display": "grid",
          "grid-template-columns": "2fr 1fr 1fr",
          "grid-template-rows": "1fr 1fr",
          "gap": "calc(var(--spacing) * 2)",
          "max-height": "calc(var(--spacing) * 120)",
          "overflow": "hidden",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "gallery-photo-1": {
          "grid-column": "1 / 2",
          "grid-row": "1 / 3",
          "width": "100%",
          "height": "100%"
        },
        "gallery-photo-2": {
          "width": "100%",
          "height": "100%"
        },
        "gallery-photo-3": {
          "width": "100%",
          "height": "100%"
        },
        "gallery-photo-4": {
          "width": "100%",
          "height": "100%"
        },
        "gallery-photo-5": {
          "width": "100%",
          "height": "100%"
        },
        "gallery-actions": {
          "grid-column": "1 / -1",
          "display": "flex",
          "justify-content": "flex-end",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "listing-intro": {
          "grid-column": "1 / 8",
          "grid-row": "5 / 6",
          "display": "grid",
          "align-content": "start",
          "justify-items": "start",
          "gap": "calc(var(--spacing) * 3)",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "listing-sleep-header": {
          "grid-column": "1 / 8",
          "grid-row": "6 / 7",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "listing-sleep-grid": {
          "grid-column": "1 / 8",
          "grid-row": "7 / 8",
          "display": "grid",
          "grid-template-columns": "repeat(2, 1fr)",
          "gap": "calc(var(--spacing) * 4)",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "listing-amenities-header": {
          "grid-column": "1 / 8",
          "grid-row": "8 / 9",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "listing-amenities-grid": {
          "grid-column": "1 / 8",
          "grid-row": "9 / 10",
          "display": "grid",
          "grid-template-columns": "calc(var(--spacing) * 5) 1fr calc(var(--spacing) * 5) 1fr",
          "align-items": "center",
          "row-gap": "calc(var(--spacing) * 3)",
          "column-gap": "calc(var(--spacing) * 3)",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "amenity-icon-kitchen": { "width": "calc(var(--spacing) * 5)", "height": "calc(var(--spacing) * 5)" },
        "amenity-icon-wifi": { "width": "calc(var(--spacing) * 5)", "height": "calc(var(--spacing) * 5)" },
        "amenity-icon-parking": { "width": "calc(var(--spacing) * 5)", "height": "calc(var(--spacing) * 5)" },
        "amenity-icon-ac": { "width": "calc(var(--spacing) * 5)", "height": "calc(var(--spacing) * 5)" },
        "amenity-icon-workspace": { "width": "calc(var(--spacing) * 5)", "height": "calc(var(--spacing) * 5)" },
        "amenity-icon-patio": { "width": "calc(var(--spacing) * 5)", "height": "calc(var(--spacing) * 5)" },
        "amenity-icon-mountain": { "width": "calc(var(--spacing) * 5)", "height": "calc(var(--spacing) * 5)" },
        "amenity-icon-dining": { "width": "calc(var(--spacing) * 5)", "height": "calc(var(--spacing) * 5)" },
        "listing-amenities-action": {
          "grid-column": "1 / 8",
          "grid-row": "10 / 11",
          "display": "flex",
          "justify-content": "flex-start",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "main-right": {
          "grid-column": "8 / 13",
          "grid-row": "5 / 11",
          "display": "grid",
          "align-content": "start",
          "justify-items": "end",
          "gap": "calc(var(--spacing) * 2)",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "reviews-left": {
          "grid-column": "1 / 7",
          "grid-row": "11 / 12",
          "display": "grid",
          "align-content": "start",
          "justify-items": "start",
          "gap": "calc(var(--spacing) * 3)",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "reviews-right": {
          "grid-column": "7 / 13",
          "grid-row": "11 / 12",
          "display": "grid",
          "align-content": "start",
          "justify-items": "end",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "things-header": {
          "grid-column": "1 / -1",
          "grid-row": "12 / 13",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "things-house-header": {
          "grid-column": "1 / 5",
          "grid-row": "13 / 14",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "things-house-list": {
          "grid-column": "1 / 5",
          "grid-row": "14 / 15",
          "display": "grid",
          "grid-template-columns": "calc(var(--spacing) * 5) 1fr",
          "align-items": "center",
          "row-gap": "calc(var(--spacing) * 2)",
          "column-gap": "calc(var(--spacing) * 2)",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "house-icon-checkin": { "width": "calc(var(--spacing) * 5)", "height": "calc(var(--spacing) * 5)" },
        "house-icon-checkout": { "width": "calc(var(--spacing) * 5)", "height": "calc(var(--spacing) * 5)" },
        "house-icon-guests": { "width": "calc(var(--spacing) * 5)", "height": "calc(var(--spacing) * 5)" },
        "house-icon-nosmoking": { "width": "calc(var(--spacing) * 5)", "height": "calc(var(--spacing) * 5)" },
        "things-house-more": {
          "grid-column": "1 / 5",
          "grid-row": "15 / 16",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "things-safety": {
          "grid-column": "5 / 9",
          "grid-row": "13 / 16",
          "display": "grid",
          "align-content": "start",
          "justify-items": "start",
          "gap": "calc(var(--spacing) * 2)",
          "padding-inline": "calc(var(--spacing) * 8)"
        },
        "things-cancel": {
          "grid-column": "9 / 13",
          "grid-row": "13 / 16",
          "display": "grid",
          "align-content": "start",
          "justify-items": "start",
          "gap": "calc(var(--spacing) * 2)",
          "padding-inline": "calc(var(--spacing) * 8)"
        },
        "inspiration": {
          "grid-column": "1 / -1",
          "display": "grid",
          "gap": "calc(var(--spacing) * 4)",
          "padding-inline": "calc(var(--spacing) * 16)",
          "padding-block": "calc(var(--spacing) * 4)"
        },
        "inspiration-grid": {
          "grid-column": "1 / -1",
          "display": "grid",
          "grid-template-columns": "repeat(6, 1fr)",
          "row-gap": "calc(var(--spacing) * 4)",
          "column-gap": "calc(var(--spacing) * 6)",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "footer-support": {
          "grid-column": "1 / 5",
          "display": "grid",
          "align-content": "start",
          "justify-items": "start",
          "gap": "calc(var(--spacing) * 2.5)",
          "padding-inline": "calc(var(--spacing) * 16)"
        },
        "footer-hosting": {
          "grid-column": "5 / 9",
          "display": "grid",
          "align-content": "start",
          "justify-items": "start",
          "gap": "calc(var(--spacing) * 2.5)",
          "padding-inline": "calc(var(--spacing) * 8)"
        },
        "footer-airbnb": {
          "grid-column": "9 / 13",
          "display": "grid",
          "align-content": "start",
          "justify-items": "start",
          "gap": "calc(var(--spacing) * 2.5)",
          "padding-inline": "calc(var(--spacing) * 8)"
        },
        "footer-meta": {
          "grid-column": "1 / -1",
          "padding-inline": "calc(var(--spacing) * 16)",
          "padding-block": "calc(var(--spacing) * 2)"
        },
        "footer-bottom": {
          "grid-column": "1 / -1",
          "display": "flex",
          "flex-wrap": "wrap",
          "align-items": "center",
          "gap": "calc(var(--spacing) * 4)",
          "padding-inline": "calc(var(--spacing) * 16)",
          "padding-block": "calc(var(--spacing) * 4)"
        }
      },
      "media": []
    }
  ]
}
```

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Complete screens, sections, copy, data and optional matching images | `my-docs/specs/plan.md`, `my-docs/specs/spec.md`, `my-website/figma/Home.png`, `my-website/figma/Listing.png`, `my-assets/images/` | Added 5 Service tab icons (`icon-language2x`, `ui-06-property-type2x`, `ui-08-property-type2x`, `ui-09-callout-icons2x`, `ui-10-callout-icons2x`), borderless 1-decimal `ReviewCard` (`4.9`/`5.0`), and unstretched hero image (`height: auto`) | Confirmed via student revision request |
| Parts, public props, eligible scope and versions | `pnpm ds:catalog Navigation Tabs Tag Card ReviewCard Button Icon Text` (all `approved_scope`) | Used `Tabs` (`fullWidth: true`, `iconPosition: "start"`), `Card` (`href: "/listing"`), `ReviewCard` (`variant: "breakdown"`, `name: ""`), and `Button` (`variant: "text"`, `size: "s"`) for Footer/Inspiration clickable text | Confirmed via `pnpm ds:review` on 2026-12-11 |
| Routes, events, and real/demo outcomes | `Home` (`/`), `Listing` (`/listing`); all 12 Home stay cards navigate to `/listing`; Footer & Inspiration clickable text buttons do nothing | Connected `handleStaticClick` no-op on Footer/Inspiration/Show more `Button`s and `href="/listing"` on all 12 stay `Card`s | Confirmed via student revision request |
| Layout tokens, viewports and responsive behavior | Computer only, 1440px (`my-docs/specs/plan.md`) | Centered `max-width: calc(var(--spacing) * 360)` (1440px) root container with `margin-inline: auto` to prevent wide-screen stretching on 27-inch monitors | Confirmed via student revision request |

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| Q-01 | What location should the 12 stay cards on Home show? | Q: What location should the 12 stay cards show? → A: Joshua Tree, California (matching the listing page) (chosen in chat) | closed |
| Q-02 | Should revision 3 add the multi-column layouts, stay photos, `"$219"` price fix, and full Listing/Inspiration/Footer sections? | Q: Conduct revision 3? → A: Conduct revision 3 (chosen in chat) | closed |
| Q-03 | Should revision 4 center Home service tabs, split Listing title/actions, place sleep cards side by side with photos, add 2-column amenity icons, and keep the amenities button natural width? | Q: Continue revisioning? → A: Continue revisioning (chosen in chat) | closed |
| Q-04 | Should revision 5 hide the Home header search bar, overlay the Home hero on the lakeside photo with white text, add `ReviewCard` rating bars, and add House rules icons? | Q: Adjustments 1–4 → A: Approved `Navigation` `"header"` + `Text` `"inverse"` + `SF Pro` typography + `ReviewCard` breakdown + House rules icons (chosen in chat) | closed |
| Q-05 | Should revision 6 constrain pages to 1440px max-width, fix hero image aspect ratio, add full-width Service tabs with 5 icons, switch Footer/Inspiration items to clickable neutral text buttons that do nothing, use borderless 1-decimal `ReviewCard`, and link all 12 stay cards to `/listing`? | Q: Revision items 1–6 → A: All 6 items confirmed in chat | closed |
| Q-06 | How should hero darkening and wide-monitor outer background be handled alongside logo Home link, centered Listing search bar, shorter hero search bar, and clickable `Chips` filters? | Q: Hero darkening & outer background → A: Student uploaded semi-transparent `my-assets/images/darkened-hero.png` (2880×880 RGBA overlay), layered over `img-lakeside-hero` in the hero grid row; outer wide-monitor backdrop uses a random blurred scenic photo from `my-assets/images/` behind the centered 1440px white canvas | closed |
| Q-07 | Should revision 8 add a horizontal divider line above the bottom 2 rows of footer text, revert the 12 stay cards to Figma locations/prices/ratings, and apply the typography sizing/weight pass across both pages? | Q: Final adjustments & typography pass → A: Requested directly by student in chat (`Text` Revision 4 reviewed) | closed |
