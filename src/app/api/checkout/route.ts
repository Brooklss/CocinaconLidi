import { GUMROAD_URL, SITE_URL } from "@/lib/config";
import { getStripe } from "@/lib/stripe";

/**
 * GET /api/checkout: creates a Stripe Checkout Session for the recipe book and redirects the buyer to it.
 * The buy buttons only link here when NEXT_PUBLIC_CHECKOUT_PROVIDER=stripe. If Stripe is not configured yet,
 * buyers are sent to Gumroad so a sale is never lost.
 *
 * TODO (Stripe, to finish later):
 * - Create the product and a one-time EUR price in the Stripe dashboard and put its id in STRIPE_PRICE_ID.
 * - Turn on the payment methods you want (cards, PayPal, Bizum…) in the dashboard; Checkout shows them automatically.
 * - Decide on tax (Stripe Tax: add `automatic_tax: { enabled: true }`) and invoices (`invoice_creation`).
 */
export async function GET() {
  const stripe = getStripe();
  const price = process.env.STRIPE_PRICE_ID;
  if (!stripe || !price) {
    console.warn("[checkout] Stripe is not configured (STRIPE_SECRET_KEY / STRIPE_PRICE_ID); sending the buyer to Gumroad.");
    return Response.redirect(GUMROAD_URL, 303);
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{ price, quantity: 1 }],
    locale: "es",
    success_url: `${SITE_URL}/gracias?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${SITE_URL}/#comprar`,
  });

  if (!session.url) return new Response("No se pudo iniciar el pago.", { status: 500 });
  return Response.redirect(session.url, 303);
}
