
# The PepSQuad — Crypto-only Storefront (Minimal Next.js)

- Next.js 14 (App Router)
- Inventory in `data/products.json`
- Local cart
- `/api/create-charge` posts to Coinbase Commerce to create a hosted charge and redirects buyers

## Run
npm i
npm run dev

## Env
COINBASE_COMMERCE_API_KEY=your_key
NEXT_PUBLIC_SUCCESS_URL=https://yourdomain/success
NEXT_PUBLIC_CANCEL_URL=https://yourdomain/cancel
