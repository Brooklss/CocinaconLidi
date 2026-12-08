import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";

/**
 * POST /api/stripe/webhook: receives Stripe events. Point a webhook endpoint at
 * `${SITE_URL}/api/stripe/webhook` in the Stripe dashboard (or `stripe listen --forward-to localhost:3000/api/stripe/webhook`)
 * and put its signing secret in STRIPE_WEBHOOK_SECRET.
 */
export async function POST(request: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) return new Response("Stripe is not configured", { status: 503 });

  const signature = request.headers.get("stripe-signature");
  if (!signature) return new Response("Missing stripe-signature header", { status: 400 });

  // The signature is computed over the raw body, so read it as text before parsing anything.
  const body = await request.text();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, secret);
  } catch (err) {
    console.error("[stripe webhook] signature check failed:", err instanceof Error ? err.message : err);
    return new Response("Invalid signature", { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object;
      // TODO (Stripe, to finish later): deliver the PDFs. For example, email the buyer
      // (session.customer_details?.email) a signed download link for the recipe book and the three gifts.
      console.log("[stripe webhook] paid checkout session", session.id, session.customer_details?.email ?? "");
      break;
    }
    default:
      break;
  }

  return new Response(null, { status: 200 });
}
