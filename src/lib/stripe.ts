import Stripe from "stripe";

/**
 * Server-side Stripe client, created on first use so the site still builds and runs without Stripe keys.
 * Returns null when STRIPE_SECRET_KEY is not set. Only import this from route handlers or server code.
 */
let client: Stripe | null | undefined;

export function getStripe(): Stripe | null {
  if (client === undefined) {
    const key = process.env.STRIPE_SECRET_KEY;
    client = key ? new Stripe(key) : null;
  }
  return client;
}
