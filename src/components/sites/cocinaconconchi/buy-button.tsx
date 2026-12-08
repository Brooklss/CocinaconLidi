import { CHECKOUT_URL, PRICE } from "@/lib/config";

/** The orange pill used for every purchase on the page: "Quiero mi recetario · 40 € 18 €". */
export function BuyButton({ label = "Quiero mi recetario" }: { label?: string }) {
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
