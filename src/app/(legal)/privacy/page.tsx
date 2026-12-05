import { LegalShell, Mail, legalMetadata } from "@/components/sites/cocinaconconchi/legal-shell";
import { BRAND } from "@/lib/config";

export const metadata = legalMetadata("Privacy policy", "Privacy policy");

export default function Page() {
  return (
    <LegalShell title="Privacy policy">
      <p>
        Data controller: {BRAND}. Email: <Mail />.
      </p>
      <h2>What data we process</h2>
      <p>
        When you buy, Payhip collects your payment details and gives us your name, email address, country and what you bought, so that we can deliver the book, help you and keep the records required by law. We do not see your card details.
      </p>
      <p>
        Our hosting provider (Cloudflare) keeps the usual technical logs, such as your IP address, for security. This website does not use tracking cookies or show advertising. It only remembers, in your browser tab and while it is open, which video you came from and whether you have already closed the offer notice, so it does not show it to you again.
      </p>
      <p>
        To find out how many people visit the website we use Cloudflare Web Analytics, which counts visits anonymously and without cookies: it does not store your name, your email or anything that identifies you.
      </p>
      <h2>Why, and on what legal basis</h2>
      <p>
        We use your data to fulfil the purchase contract (delivering the book and answering your questions) and to meet our legal, tax and accounting obligations.
      </p>
      <h2>Who else processes it</h2>
      <p>
        Payhip (payments and file delivery) and Cloudflare (hosting) process data on our behalf, with their own privacy safeguards, including the European Union’s standard contractual clauses when data leaves the EU. We never sell your data.
      </p>
      <h2>How long</h2>
      <p>We keep order data for as long as tax and accounting rules require, and then delete it.</p>
      <h2>Your rights</h2>
      <p>
        You can ask us to access, correct or delete your data, to restrict or object to its use, or to take it with you, by writing to <Mail />. If you think we are not handling it properly, you can complain to the Spanish Data Protection Agency (www.aepd.es).
      </p>
    </LegalShell>
  );
}
