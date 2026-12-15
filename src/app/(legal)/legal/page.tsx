import { LegalShell, Mail, legalMetadata } from "@/components/sites/cocinaconconchi/legal-shell";
import { BRAND, SITE_HOST } from "@/lib/config";

export const metadata = legalMetadata("Aviso legal", "Aviso legal");

export default function Page() {
  return (
    <LegalShell title="Aviso legal" aiNote>
      <h2>Titular del sitio web</h2>
      <p>
        {BRAND}. Correo electrónico: <Mail />.
      </p>
      <h2>Actividad</h2>
      <p>
        {SITE_HOST} presenta y da a conocer libros digitales de cocina en formato PDF. La venta la realiza Gumroad, que actúa como vendedor (comerciante registrado o «merchant of record»): cobra el pago, emite la factura y aplica los impuestos. Sus datos aparecen en la ventana de pago y en la factura de cada compra.
      </p>
      <h2>Contenido</h2>
      <p>Los textos e imágenes de este sitio y de los libros están protegidos por la propiedad intelectual. No se pueden copiar ni distribuir sin permiso.</p>
    </LegalShell>
  );
}
