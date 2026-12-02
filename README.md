# Pedidos Labs

A minimal Node.js and TypeScript project for the **CI em pull requests** study exercise. `createOrder` creates a fictional order and rejects an empty item list.

## Run locally

Use Node.js 22 with npm.

```sh
npm ci
npm test
npm run build
```

Jest runs the unit tests in `tests/orders.test.ts`. The TypeScript build writes JavaScript to `dist/`.
