export const technicalBase = "/technical-seo";
export const technicalGuides = [
  {
    "title": "Merchant Center price and stock mismatch: trace one SKU end to end",
    "slug": "merchant-center-price-availability-mismatch",
    "description": "Diagnose a disapproved listing by comparing the exact feed item, selected variant, page markup and checkout.",
    "body": [
      [
        false,
        "If Merchant Center says a price is wrong, don’t change the retail price until you know where the discrepancy starts. A correct number on the product page is not enough if the feed links to a cheaper default variant or the page switches to a different currency."
      ],
      [
        true,
        "Write down five values"
      ],
      [
        false,
        "Start with the item ID, target country and exact feed link in Merchant Center. Record feed price and currency, the price displayed when you open that link in a fresh browser, the structured-data price, price at checkout with the same variant without extras, and the timestamp of the last inventory or price refresh. Repeat the comparison for availability. For a multi-market store, use one worksheet row per country: country | exact SKU and final URL | displayed price, currency and availability | markup price, currency and availability | feed price, currency and availability | feed processed time. Reuse the same SKU for every served market so a market mismatch stands out. Use the item’s intended market and a logged-out session so saved preferences don’t hide the problem."
      ],
      [
        false,
        "An illustrative example: the feed says A$129 for size 10, but the link opens size 8 at A$109. That’s a variant destination problem. If both the link and page are correct but the feed still shows last week’s sale, check the refresh schedule and effective sale dates instead."
      ],
      [
        true,
        "Fix the system that owns the bad value"
      ],
      [
        false,
        "Make the feed link land directly on the right option; align feed, visible offer and structured data; and fix market routing if the destination swaps currency. Check inventory and sale timestamps for batches. Use Google’s price mismatch guidance and availability guidance for the exact issue before requesting review. Don’t edit many SKUs by hand if a connector will overwrite the changes on its next sync."
      ],
      [
        true,
        "Close the loop in Merchant Center"
      ],
      [
        false,
        "After refreshing the item, check the processed record, landing page and issue status. Sample one sale item, one unavailable item and a second market before broad rollout. Resolution means that the feed and live landing page agree and the item’s issue clears after reprocessing, not simply that a feed uploaded successfully. If the mismatch returns every sync, ask 22i Digital to scope the feed-to-storefront handoff."
      ]
    ]
  },
  {
    "title": "Shopify sold out or discontinued? When to keep, redirect or remove a product page",
    "slug": "shopify-out-of-stock-product-seo",
    "description": "Decide whether to keep, redirect or remove a Shopify product URL, then fix the links that shoppers still use.",
    "body": [
      [
        false,
        "A customer clicks an evergreen buying guide and lands on a product you stopped selling months ago. Or you take down a bestseller that’s back next week. Those situations look the same in a stock report, but they need different fixes."
      ],
      [
        true,
        "Will shoppers still get a useful answer at this URL?"
      ],
      [
        false,
        "If it’s temporarily out of stock and the page remains useful, keep the page live and say it’s unavailable. If you offer a restock alert, make it optional and avoid dates you can’t confirm. Update stock in the visible offer, structured data and Merchant Center feed, including the affected variant or market. Google’s temporary availability guidance explains why it’s better to keep useful pages accessible rather than hiding them from Search."
      ],
      [
        false,
        "For a permanently discontinued item with a close replacement, redirect to that replacement and update your links to point directly there. If people still need manuals or compatibility information, a useful product archive may serve them better than a redirect; don’t pretend it’s for sale. If nothing equivalent exists and the old page no longer serves a purpose, remove it and return 404 or 410. Don’t redirect a dead item to the homepage to make Search Console look cleaner. See Google’s crawling error guidance for what happens when a page returns the wrong status."
      ],
      [
        true,
        "Run the ten-link audit"
      ],
      [
        false,
        "Start with product links on your highest-traffic buying guides, not just your latest posts. Record: source page | link | final URL/status | visible stock | temporary or permanent | keep, update or remove | owner. Replace links to obsolete products with genuinely relevant ones, and remove links where none fits. Check suggestions, bundles and menus too."
      ],
      [
        false,
        "Test one item in each group after changes: a sold-out item remains useful and its feed agrees; a replacement is one hop away; a retired item really returns the intended status. If stock rules fail by market or the same broken links reappear in bulk, 22i Digital can scope the template and feed fixes."
      ]
    ]
  }
] as const;
