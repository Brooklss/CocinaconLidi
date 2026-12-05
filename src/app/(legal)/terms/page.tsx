import { LegalShell, Mail, legalMetadata } from "@/components/sites/cocinaconconchi/legal-shell";
import { BRAND } from "@/lib/config";

export const metadata = legalMetadata("Terms of sale", "Terms of sale");

export default function Page() {
  return (
    <LegalShell title="Terms of sale">
      <h2>Who sells it</h2>
      <p>
        Grandma Conchi’s Recipe Book is sold through Payhip, which acts as the seller (registered merchant or “merchant of record”): it charges you, issues your invoice and applies the taxes. Its details appear in the payment window and on the invoice. The recipe book and this website belong to {BRAND}. Email: <Mail /> (“we”).
      </p>
      <h2>What you are buying</h2>
      <p>
        Digital books in PDF format, downloaded as soon as you pay from the payment window and from the email you receive. Nothing is sent by post. The final price, including any applicable taxes, is shown in the payment window before you pay.
      </p>
      <h2>Your licence</h2>
      <p>
        You may read, print and save the files for your own personal and family use, on all your devices. You may not share, resell, upload or distribute them, in whole or in part.
      </p>
      <h2>Payment</h2>
      <p>Payments are handled by Payhip. We never see or store your card details.</p>
      <h2>Delivery and right of withdrawal</h2>
      <p>
        When you pay, you agree that the digital content is delivered to you at that moment. Under consumer law (article 103 m) of the consolidated text of the Spanish General Law for the Defence of Consumers and Users), when the download begins with your consent you lose the legal 14-day right of withdrawal. If the file won’t download, won’t open or is damaged, write to us and we’ll sort it out; if we can’t, we’ll refund your money. See the <a href="/refund">refund policy</a>.
      </p>
      <h2>Informational content</h2>
      <p>
        The books are for general information. You are responsible for how you apply them and for your own safety. The food safety information follows the official recommendations in force when they were written; always check the current official recommendations. If you have allergies or intolerances, or follow a diet for health reasons, consult your doctor.
      </p>
      <h2>Liability</h2>
      <p>
        To the extent permitted by law, our liability for any claim relating to the books is limited to the price you paid. Nothing above excludes any liability that cannot be excluded by law.
      </p>
      <h2>Governing law</h2>
      <p>
        These terms are governed by Spanish law (Spain). If you are a consumer, you always keep the protection of the laws of your country of residence and may go to the courts where you live.
      </p>
    </LegalShell>
  );
}
