import { LegalShell, Mail, legalMetadata } from "@/components/sites/cocinaconconchi/legal-shell";
import { BRAND } from "@/lib/config";

export const metadata = legalMetadata("Política de privacidad", "Política de privacidad");

export default function Page() {
  return (
    <LegalShell title="Política de privacidad">
      <p>
        Responsable del tratamiento: {BRAND}. Correo electrónico: <Mail />.
      </p>
      <h2>Qué datos tratamos</h2>
      <p>
        Cuando compras, Gumroad recoge los datos de pago y nos facilita tu nombre, tu correo electrónico, tu país y lo que has comprado, para entregarte el libro, atenderte y llevar los registros que exige la ley. No vemos los datos de tu tarjeta.
      </p>
      <p>
        Nuestro proveedor de alojamiento (Cloudflare) guarda registros técnicos habituales, como la dirección IP, por seguridad. Esta web no usa cookies de seguimiento ni muestra publicidad. Solo recuerda, en la pestaña de tu navegador y mientras está abierta, de qué vídeo vienes y si ya has cerrado el aviso de la oferta, para no volver a mostrártelo.
      </p>
      <p>
        Para saber cuántas personas visitan la web usamos Cloudflare Web Analytics, que cuenta las visitas de forma anónima y sin cookies: no guarda tu nombre, tu correo ni nada que te identifique.
      </p>
      <h2>Para qué y con qué base legal</h2>
      <p>
        Usamos tus datos para cumplir el contrato de compra (entregarte el libro y atender tus consultas) y para cumplir nuestras obligaciones legales, fiscales y contables.
      </p>
      <h2>Quién más los trata</h2>
      <p>
        Gumroad (pagos y entrega de los archivos) y Cloudflare (alojamiento) tratan datos por nuestra cuenta, con sus propias garantías de privacidad, incluidas las cláusulas contractuales tipo de la Unión Europea cuando los datos salen de ella. Nunca vendemos tus datos.
      </p>
      <h2>Cuánto tiempo</h2>
      <p>Guardamos los datos de los pedidos el tiempo que exige la normativa fiscal y contable, y después los borramos.</p>
      <h2>Tus derechos</h2>
      <p>
        Puedes pedirnos acceder a tus datos, corregirlos, borrarlos, limitar u oponerte a su uso, o llevártelos, escribiendo a <Mail />. Si crees que no los tratamos bien, puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).
      </p>
    </LegalShell>
  );
}
