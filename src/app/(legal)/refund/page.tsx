import { LegalShell, Mail, legalMetadata } from "@/components/sites/cocinaconconchi/legal-shell";

export const metadata = legalMetadata("Refunds", "Refunds");

export default function Page() {
  return (
    <LegalShell title="Refunds">
      <p>
        The recipe book is a digital book delivered instantly. When you pay, you agree that the download starts at that moment, and so, as consumer law provides (article 103 m) of the consolidated text of the Spanish General Law for the Defence of Consumers and Users), once it has been delivered there is no right of withdrawal.
      </p>
      <p>
        If the file won’t download, won’t open or is damaged, write to us at <Mail /> from the email address you paid with (or with your receipt) and we’ll sort it out. If we can’t fix it, we’ll refund your money to the same card or account you paid with.
      </p>
      <p>This does not limit any of your rights as a consumer.</p>
    </LegalShell>
  );
}
