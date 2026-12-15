import { LegalShell, Mail, legalMetadata } from "@/components/sites/cocinaconconchi/legal-shell";
import { BRAND } from "@/lib/config";
import { BOOK_TITLE } from "@/components/sites/cocinaconconchi/content";

export const metadata = legalMetadata("Condiciones de venta", "Condiciones de venta");

export default function Page() {
  return (
    <LegalShell title="Condiciones de venta">
      <h2>Quién lo vende</h2>
      <p>
        «{BOOK_TITLE}» se vende a través de Gumroad, que actúa como vendedor (comerciante registrado o «merchant of record»): es quien te cobra, te emite la factura y aplica los impuestos. Sus datos aparecen en la ventana de pago y en la factura. El recetario y esta web son de {BRAND}. Correo electrónico: <Mail /> («nosotros»).
      </p>
      <h2>Qué compras</h2>
      <p>
        Libros digitales en formato PDF, que se descargan nada más pagar desde la ventana de pago y desde el correo que te llega. No se envía nada por correo. El precio final, con los impuestos que correspondan, aparece en la ventana de pago antes de pagar.
      </p>
      <h2>Tu licencia</h2>
      <p>
        Puedes leer, imprimir y guardar los archivos para tu uso personal y familiar, en todos tus dispositivos. No puedes compartirlos, revenderlos, subirlos a internet ni distribuirlos, ni enteros ni en parte.
      </p>
      <h2>Pago</h2>
      <p>Los pagos los gestiona Gumroad. Nunca vemos ni guardamos los datos de tu tarjeta.</p>
      <h2>Entrega y derecho de desistimiento</h2>
      <p>
        Al pagar, aceptas que el contenido digital se te entregue en ese momento. Según la ley de consumidores (artículo 103 m) del texto refundido de la Ley General para la Defensa de los Consumidores y Usuarios), cuando la descarga empieza con tu consentimiento se pierde el derecho legal de desistimiento de 14 días. Si el archivo no se descarga, no se abre o está dañado, escríbenos y te lo solucionamos; si no pudiéramos, te devolvemos el dinero. Mira la <a href="/refund">política de devoluciones</a>.
      </p>
      <h2>Contenido divulgativo</h2>
      <p>
        Los libros son divulgativos. Eres responsable de cómo los aplicas y de tu propia seguridad. Los datos de seguridad alimentaria siguen las recomendaciones oficiales vigentes al escribirlos; consulta siempre las recomendaciones oficiales actuales. Si tienes alergias, intolerancias o sigues una dieta por motivos de salud, consulta a tu médico.
      </p>
      <h2>Responsabilidad</h2>
      <p>
        En la medida en que la ley lo permite, nuestra responsabilidad por cualquier reclamación relacionada con los libros se limita al precio que pagaste. Nada de lo anterior excluye la responsabilidad que la ley no permite excluir.
      </p>
      <h2>Ley aplicable</h2>
      <p>
        Estas condiciones se rigen por la ley española (España). Si eres consumidor, conservas siempre la protección de las leyes de tu país de residencia y puedes acudir a los tribunales de tu domicilio.
      </p>
    </LegalShell>
  );
}
