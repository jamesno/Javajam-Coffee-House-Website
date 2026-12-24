# JavaJam Coffee House · AI Barista & Business Insights

[![License MIT](https://img.shields.io/badge/License-MIT-076b57.svg)](LICENSE)

[**Open the live demo →**](https://jamesno.github.io/Javajam-Coffee-House-Website/)

JavaJam turns the original 2016 coffee shop assignment into a working storefront and a business dashboard. Pick a drink, place a simulated order and see how one sale changes the numbers. No account or payment is required.

## Try the AI Barista

Choose **Find my drink** and select **Hot**, **Creamy** and **Honey**. The recommender compares those preferences with the drinks in stock. A large Honey Latte with oat milk costs **$6.60**.

![JavaJam storefront with the AI Barista, menu search and category filters](docs/storefront.jpg)

## Follow the sale

Open [Business insights](https://jamesno.github.io/Javajam-Coffee-House-Website/#insights) in the same browser before and after placing the order. Sales should rise by **$6.60**, the order count should increase by one, and Honey Latte stock should fall by one serving. The chart on the right forecasts order counts for the next seven days.

![Business insights showing seven days of sales, an order forecast and inventory by product](docs/insights.jpg)

The screenshots show sample data. Your totals will vary with the date and orders in your browser.

## Quick start

Download the repository as a ZIP, extract the folder and open **index.html**. No installation, model keys, CDN or account required. For consistent storage and a local careers demo, run `node server.js` with Node.js 22+ and open http://127.0.0.1:4173. Run `node test.js` to check the model and `node smoke.cjs` to exercise UI logic using simulated DOM elements.

1. Open Business insights and select Today. Note sales, orders and Honey Latte stock.
2. Choose Menu → Find my drink → Hot / Creamy / Honey. Choose a large Honey Latte with oat milk. The total is $6.60.
3. Place the demo order. Today's sales increase by $6.60, orders by one and Honey Latte stock drops by one serving.
4. Review the next week’s expected order counts, add ten servings to a low-stock item or export product totals as CSV. Hover or focus a bar to see the daily value.

## How it works

- **AI Barista** uses a local content-based recommender. It filters for available servings, temperature and selected base. It ranks drinks by cosine similarity weighted toward distinctive flavor tags. Up to ten recent drink selections provide a smaller preference signal. This is a recommendation algorithm without a generative chatbot. Flavor matches are approximate and do not certify ingredients or allergens.
- **Operations** starts with 28 completed days of synthetic sales plus a sample partial day. The sample regenerates relative to the current date. Sales are gross item value in integer cents, including upgrades. Average order value divides gross sales by order count. Forecasts average the four most recent completed matching weekdays. These are illustrative estimates with no accuracy guarantee.
- **Data boundaries** The bag, demo orders and inventory live in one browser under javajam-v2. Clear that key to reset. Use one tab. No shared database, authentication, payments, fulfillment or real business data. The dashboard is visible to every visitor and shows that browser's simulation.
- **Careers** Static mode validates fictional entries only. The optional Node server accepts same-origin local JSON and writes plaintext records to ~/.javajam-demo/applications.jsonl outside the website. Delete that file to clear test entries. Do not collect personal information or expose the server to the internet. Real hiring would require a production backend, privacy controls, access restrictions and retention policy.
- **Legacy pages** Home, Menu, Music and Jobs redirect to the new interface. The original music lineup is sample content. New illustration and product photography are AI-generated demo assets. Prices and stock are illustrative.

## License and participation

The [MIT license](LICENSE) applies to original software contributions released by the maintainer to the extent the maintainer holds the relevant rights. Third-party materials retain their own terms. See [copyright](COPYRIGHT.md) and [third-party notices](THIRD_PARTY_NOTICES.md).

[Contributing](CONTRIBUTING.md) · [Reporting a security issue](SECURITY.md)
