import type { Metadata } from "next";
import { LegalPage, PrivacyMail, SupportMail } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Términos de uso y licencia de SalvaOps",
  description: "Qué puedes hacer con SalvaOps, qué responsabilidades tienes y qué ofrece Salva Systems.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/legal/salvaops/eula", languages: { es: "/legal/salvaops/eula", en: "/legal/salvaops/terms" } },
};

export default function EulaPage() {
  return (
    <LegalPage
      lang="es"
      title="Términos de uso y licencia de SalvaOps"
      meta={<>Versión 2.0 · En vigor desde el 29 de diciembre de 2026; sustituye a la del 10 de octubre · <a href="/legal/salvaops/terms">English</a></>}
      inShort={{
        title: "Lo esencial",
        points: [
          <>Tú decides qué conectas a SalvaOps, qué permites y qué publicas.</>,
          <>Las inteligencias artificiales que trabajan con SalvaOps pueden equivocarse. Revisa lo importante y ten copias de seguridad.</>,
          <>Los servicios que conectas tienen sus propias reglas y precios, y te cobran ellos.</>,
          <>Úsalo solo con cuentas, proyectos y datos sobre los que tengas derecho.</>,
        ],
      }}
    >
      <section>
        <h2>1. Quiénes somos y qué aceptas</h2>
        <p>SalvaOps es de Lehi Salvador Rangel Cárdenas, que opera con el nombre comercial Salva Systems. Estos términos valen para el programa y para sus conexiones con otros servicios, como SalvaOps Connections. Al instalarlo, usarlo o conectar una cuenta, los aceptas. Si lo haces por una empresa, declaras que puedes decidir por ella.</p>
        <p>Debes ser mayor de edad para usarlo.</p>
      </section>

      <section>
        <h2>2. La licencia</h2>
        <p>Te damos permiso para instalar y usar SalvaOps en tus proyectos, según su documentación y lo que hayas contratado, si contrataste algo. Es un permiso limitado, no exclusivo y que no puedes pasar a otra persona. No puedes vender el programa, alquilarlo ni repartir copias, y usarlo no te da derechos sobre su código ni sus marcas.</p>
      </section>

      <section>
        <h2>3. Las cuentas y servicios que conectas</h2>
        <ul>
          <li>Conecta solo cuentas tuyas o que puedas usar con permiso de su titular: GitHub, Vercel, Supabase, Cloudflare, PlanetScale, Telegram, Zadarma, las de inteligencia artificial y cualquier otra.</li>
          <li>Cada servicio se rige por sus propios términos, y debes cumplirlos. No controlamos su disponibilidad, sus límites ni sus cambios.</li>
          <li>Puedes quitar una cuenta en SalvaOps cuando quieras. Para anular el permiso del todo, quítalo también en la página de ese servicio.</li>
        </ul>
      </section>

      <section>
        <h2>4. Lo que hacen las IAs en tu nombre</h2>
        <p>Cuando das permiso a un proyecto, las inteligencias artificiales pueden trabajar en él sin preguntarte cada paso: cambiar código, publicar, modificar bases de datos o crear recursos, dentro de lo que permitiste. Puedes quitar ese permiso en cualquier momento.</p>
        <p>Lo que hacen o te dicen puede estar equivocado o incompleto, y no es asesoría legal, médica ni financiera. Comprueba los resultados antes de apoyarte en ellos, sobre todo si afectan a otras personas, a dinero o a un sitio que ya usan tus clientes.</p>
      </section>

      <section>
        <h2>5. Costos</h2>
        <p>Lo que crees o uses en otros servicios, como bases de datos, llamadas o modelos de inteligencia artificial, te lo cobran ellos con sus tarifas. Un precio que veas en SalvaOps es una referencia: el que vale es el del servicio. Revisa tus facturas y pon ahí los límites de gasto que quieras.</p>
      </section>

      <section>
        <h2>6. Llamadas y mensajes a otras personas</h2>
        <p>Si le pides a SalvaOps que llame a alguien, debe ser por un motivo legítimo y a una persona a la que puedas contactar según la ley. No lo uses para publicidad masiva, acoso, cobranza abusiva, engaños ni para hacerte pasar por nadie. SalvaOps avisa siempre de que habla una inteligencia artificial, y no puedes quitar ese aviso.</p>
        <p>No sirve para llamar a servicios de emergencia.</p>
      </section>

      <section>
        <h2>7. Contraseñas y pagos</h2>
        <p>SalvaOps entra a una cuenta o paga con lo que guardaste en el Baúl solo cuando lo permites, una vez cada vez. Antes de decir que sí, lee en qué página es, para qué y cuánto cuesta: esa autorización es tuya.</p>
      </section>

      <section>
        <h2>8. Lo que no puedes hacer</h2>
        <ul>
          <li>Entrar en sistemas, cuentas o datos sin permiso, o ayudar a otros a hacerlo.</li>
          <li>Saltarte los límites, controles o condiciones de otro servicio.</li>
          <li>Extraer claves, crear programas dañinos o interrumpir servicios ajenos.</li>
          <li>Violar la privacidad, la propiedad intelectual u otros derechos de alguien.</li>
          <li>Usarlo para cualquier otra cosa que prohíba la ley.</li>
        </ul>
      </section>

      <section>
        <h2>9. Tu parte en la seguridad</h2>
        <p>Protege tu computadora, tu teléfono y tus cuentas, porque desde ahí se maneja SalvaOps. Guarda copias de lo que no quieras perder. SalvaOps reduce la exposición de tus claves, pero no te protege de un equipo infectado ni de una cuenta que ya está en manos de otra persona.</p>
      </section>

      <section>
        <h2>10. Tus datos y los de otras personas</h2>
        <p>El <a href="/legal/salvaops/privacidad">Aviso de privacidad</a> explica qué datos se manejan y dónde quedan. Si con SalvaOps tratas datos de otras personas, te toca informarles y cumplir la ley ante ellas.</p>
      </section>

      <section>
        <h2>11. De quién es cada cosa</h2>
        <p>Tus proyectos, archivos y datos son tuyos, y usar SalvaOps no nos da ningún derecho sobre ellos. SalvaOps, su diseño y sus marcas son nuestros. Los componentes de terceros que incluye conservan sus propias licencias.</p>
      </section>

      <section>
        <h2>12. Actualizaciones y funciones en prueba</h2>
        <p>SalvaOps sigue en desarrollo. Podemos corregir, cambiar o retirar funciones, y algunas pueden estar en prueba. Si un cambio afecta de forma importante a tus datos o permisos, te avisaremos y te pediremos la autorización que haga falta. El soporte, los plazos de respuesta o la disponibilidad solo se garantizan si los contrataste expresamente.</p>
      </section>

      <section>
        <h2>13. Garantías y responsabilidad</h2>
        <p>Hasta donde la ley lo permite, SalvaOps se ofrece como está, sin garantizar que funcione sin errores ni interrupciones o que sirva para un fin particular. Tampoco respondemos por las decisiones que tomes con él, por lo que autorices ni por los servicios de otras empresas.</p>
        <p>Nada de esto limita los derechos que la ley te da como persona consumidora ni una responsabilidad que legalmente no se pueda limitar.</p>
      </section>

      <section>
        <h2>14. Cómo termina</h2>
        <p>Puedes dejar de usar SalvaOps cuando quieras. Nosotros podemos retirar el permiso, o el acceso al servicio que mantenemos para iniciar sesión, si incumples estos términos de forma grave, si lo exige la ley o si hace falta para proteger a alguien. Te avisaremos antes, salvo que esperar cause un daño.</p>
      </section>

      <section>
        <h2>15. Ley aplicable y cambios</h2>
        <p>Se aplican las leyes de México, sin quitarte los derechos que te dé como persona consumidora la ley del lugar donde vives.</p>
        <p>Publicamos aquí cada versión con su fecha. Un cambio no se aplica hacia atrás y, cuando la ley lo pida, te pediremos aceptarlo de nuevo.</p>
      </section>

      <section>
        <h2>16. Contacto</h2>
        <p>Licencia y soporte: <SupportMail />. Privacidad: <PrivacyMail />.</p>
      </section>
    </LegalPage>
  );
}
