# Paradise Nursery

Paradise Nursery is an online houseplant shop built with React, Vite, and Redux Toolkit. Browse eighteen plants across foliage, succulents, and fragrant plants. Add plants to the cart, change quantities, remove plants, and see subtotals and the order total update. Reducing a plant’s quantity to zero removes it from the cart. Checkout shows a “Coming Soon” message.

## Run locally

Use Node.js 22.15 or newer.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Select **Get Started** to browse plants. The cart retains its contents as you navigate within the app and resets when you reload.

```sh
npm test
npm run lint
npm run build
npm run preview
```

## Project files

| File | Purpose |
| --- | --- |
| [src/AboutUs.jsx](src/AboutUs.jsx) | Nursery and product collection |
| [src/App.css](src/App.css) | Landing-page background image and responsive styles |
| [src/App.jsx](src/App.jsx) | Landing page, Get Started link, and view selection |
| [src/CartSlice.jsx](src/CartSlice.jsx) | Redux actions, item count, and totals in integer cents |
| [src/ProductList.jsx](src/ProductList.jsx) | Shared shop navigation, catalog, and Add to Cart controls |
| [src/CartItem.jsx](src/CartItem.jsx) | Cart rows, quantity controls, and order summary |

## Attribution

Based on the [IBM Developer Skills Network e-plantShopping starter](https://github.com/ibm-developer-skills-network/e-plantShopping/tree/593fad009ebdc3ff51657387810cf698ff7ec457). The Vite entry point, configuration, and Redux store setup were adapted from the starter. See the [Apache-2.0 license](LICENSE).

The storefront implementation and plant imagery were created with AI assistance. The bundled images are illustrative.
