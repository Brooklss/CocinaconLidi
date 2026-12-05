import { LegalShell, Mail, legalMetadata } from "@/components/sites/cocinaconconchi/legal-shell";
import { BRAND, SITE_HOST } from "@/lib/config";

export const metadata = legalMetadata("Legal notice", "Legal notice");

export default function Page() {
  return (
    <LegalShell title="Legal notice" aiNote>
      <h2>Website owner</h2>
      <p>
        {BRAND}. Email: <Mail />.
      </p>
      <h2>Activity</h2>
      <p>
        {SITE_HOST} presents and promotes digital cookbooks in PDF format. Sales are made by Payhip, which acts as the seller (registered merchant or “merchant of record”): it takes the payment, issues the invoice and applies the taxes. Its details appear in the payment window and on the invoice for each purchase.
      </p>
      <h2>Content</h2>
      <p>The text and images on this site and in the books are protected by intellectual property law. They may not be copied or distributed without permission.</p>
    </LegalShell>
  );
}
