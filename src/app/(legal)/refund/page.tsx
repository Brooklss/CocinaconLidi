import { LegalShell, Mail, legalMetadata } from "@/components/sites/cocinaconconchi/legal-shell";

export const metadata = legalMetadata("Devoluciones", "Devoluciones");

export default function Page() {
  return (
    <LegalShell title="Devoluciones">
      <p>
        El recetario es un libro digital que se entrega al momento. Al pagar aceptas que la descarga empiece en ese momento, y por eso, como marca la ley de consumidores (artículo 103 m) del texto refundido de la Ley General para la Defensa de los Consumidores y Usuarios), una vez entregado no hay derecho de desistimiento.
      </p>
      <p>
        Si el archivo no se descarga, no se abre o está dañado, escríbenos a <Mail /> desde el correo con el que pagaste (o con tu recibo) y te lo solucionamos. Si no pudiéramos solucionarlo, te devolvemos el dinero a la misma tarjeta o cuenta con la que pagaste.
      </p>
      <p>Esto no limita ninguno de tus derechos como consumidor.</p>
    </LegalShell>
  );
}
