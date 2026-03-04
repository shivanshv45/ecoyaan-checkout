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

## Tech choices & Architecture

- **Next.js (App Router)**: Used the App Router. The Cart page (`app/page.js`) is a Server Component that grabs the mock data directly from our local `cartData` file during SSR, proving out the SSR requirement.
- **Context API**: Seemed like the cleanest way to persist cart and address data across the 3 checkout steps (Cart -> Address -> Payment) without over-engineering it with Redux. The layout wraps the app in an initialized `CheckoutContext`.
- **Tailwind CSS**: For speed styling and to just make it better and more responsive overalll.
- **Form Validation**: Wrote a custom validator that runs on blur and submits for the shipping address (checks email format, exact 10-digit phone number, and 6-digit pin).
## Folder structure

- `/api/cart`: Sends back the mock JSON provided.
- `app/page.js`: Cart page (as SSR was exclusively mentioned)
- `app/checkout`: Address form
- `app/payment`: Order review and fake payment
- `context/CheckoutContext.js`: Holds the global state management


