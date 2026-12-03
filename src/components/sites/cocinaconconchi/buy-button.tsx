import { CHECKOUT_URL, PRICE } from "@/lib/config";

/** The orange pill used for every purchase on the page: "Get my recipe book · €40 €18". */
export function BuyButton({ label = "Get my recipe book" }: { label?: string }) {
  return (
    <a className="pbtn" href={CHECKOUT_URL}>
      <span>{label}</span>
      <span className="pp">
        <s>{PRICE.old}</s>
        <b>{PRICE.now}</b>
      </span>
    </a>
  );
}

export function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}
