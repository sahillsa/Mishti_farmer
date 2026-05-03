# Mishti Farmer

Mishti Farmer is a responsive Ionic dairy ecommerce design preview. The current Ionic app is intentionally API-free so client review is not blocked by MongoDB, Node.js, Razorpay keys, or any backend service.

- Ionic Angular `8.8.5`
- Angular `21.2.11`
- Capacitor `8.3.1`
- Design-only mock services for auth, products, orders, help, and payment

The Angular app is intentionally NgModule-based. Components are declared in `AppModule` and marked `standalone: false`. Routes use hash navigation so the app works cleanly on GitHub Pages.

## Features

- Customer auth: login, register, forgot password using local mock data
- Dummy customer and admin accounts
- Product catalog with 15 mock dairy products
- Local cart and checkout
- Razorpay-style payment design with mock checkout completion
- User orders and account page
- Help/contact query form
- Admin-only dashboard, all orders, order status updates, and all help queries
- Angular auth/admin route guards so admin pages are blocked in the client
- Capacitor config for iOS and Android builds

No Ionic client page calls `/api` or `localhost:5000`.

## Run Locally

Install dependencies:

```bash
npm install
```

Start Ionic web app:

```bash
npm run client
```

Open the app at [http://localhost:4200](http://localhost:4200).

## Demo Logins

Customer:

```text
user@mishtifarmer.com
User@12345
```

Admin:

```text
admin@mishtifarmer.com
Admin@12345
```

## GitHub Pages

The repository includes `.github/workflows/deploy-pages.yml`. On every push to `main`, GitHub Actions builds the Ionic app and publishes the static output to the `gh-pages` branch with:

```bash
npm run build:gh-pages --workspace client
```

The expected public design URL is:

[https://sahillsa.github.io/Mishti_farmer/](https://sahillsa.github.io/Mishti_farmer/)

## iOS and Android

Build the web app and sync Capacitor:

```bash
npm run cap:sync
```

Add native platforms when ready:

```bash
npm run cap:add:ios --workspace client
npm run cap:add:android --workspace client
npm run cap:sync
```

Then open the native project with Xcode or Android Studio.

## Verification Done

```bash
npm run build
npm run build:gh-pages --workspace client
```
