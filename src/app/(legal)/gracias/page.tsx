import { LegalShell, Mail, legalMetadata } from "@/components/sites/cocinaconconchi/legal-shell";

export const metadata = { ...legalMetadata("Gracias por tu compra", "Gracias por tu compra"), robots: { index: false } };

/**
 * Where Stripe Checkout returns the buyer after paying (success_url).
 * TODO (Stripe, to finish later): look up the session_id with Stripe and show the download buttons here.
 */
export default function Page() {
  return (
    <LegalShell title="Gracias por tu compra" updated={false}>
      <p>Tu pago se ha completado. En unos minutos te llegará un correo con el enlace para descargar el recetario y los tres regalos.</p>
      <p>
        Si no lo ves, mira en la carpeta de correo no deseado o escríbenos a <Mail /> y te lo solucionamos.
      </p>
    </LegalShell>
  );
}
