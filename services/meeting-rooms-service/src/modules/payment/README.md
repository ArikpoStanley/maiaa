
## Local test of Stripe webhooks

- install `stripe cli` and execute following 2 commands in 2 different terminal:
  - `stripe listen --skip-verify --forward-to localhost:3001/api/v1/stripe/webhook`
  - `stripe events send payment_intent.succeeded`
