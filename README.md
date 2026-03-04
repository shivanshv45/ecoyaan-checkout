# Ecoyaan Checkout Flow

I built a simple 3-step checkout flow (Cart -> Address -> Payment) as asked.

## Live Demo

[Deployment Link] [https://ecoyaan-checkout-teal.vercel.app/]

## How to run it locally

Clone this repo down, then:

```bash
npm install
npm run dev
```

Open up `http://localhost:3000` in your browser.

## Tech choices

- **Next.js (App Router)**: Used a server component for the initial data fetching.
- **Context API**: Seemed like the cleanest way to persist cart and address data 
- **Tailwind CSS**: for speed.
- 
## Folder structure

- `/api/cart`: Sends back the mock JSON provided.
- `app/page.js`: Cart page (as SSR was exclusively mentioned)
- `app/checkout`: Address form
- `app/payment`: Order review and fake payment
- `context/CheckoutContext.js`: Holds the global state management


