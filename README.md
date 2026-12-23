# JavaJam Coffee House · AI Barista & Business Insights

A portfolio demo built from the original 2016 JavaJam assignment. Try the same order as both a guest and a shop operator.

![JavaJam coffee illustration](hills.webp)

## Quick start

Download the branch as a ZIP, extract the folder and open **index.html**. No installation, model keys, CDN or account required. For consistent storage and a local careers demo, run `node server.js` with Node.js 22+ and open http://127.0.0.1:4173. Run `node test.js` to check the model and `node smoke.cjs` to exercise UI logic using simulated DOM elements.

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
