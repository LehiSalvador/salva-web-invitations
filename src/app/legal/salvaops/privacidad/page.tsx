import type { Metadata } from "next";
import { LegalPage, LegalTable, PrivacyMail } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Aviso de privacidad de SalvaOps",
  description: "Qué datos maneja SalvaOps, dónde quedan, quién los recibe y cómo ejercer tus derechos.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/legal/salvaops/privacidad", languages: { es: "/legal/salvaops/privacidad", en: "/legal/salvaops/privacy" } },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      lang="es"
      title="Aviso de privacidad de SalvaOps"
      meta={<>Versión 2.1 · En vigor desde el 30 de diciembre de 2026; sustituye a la 2.0, del 29 de diciembre · <a href="/legal/salvaops/privacy">English</a></>}
      inShort={{
        title: "Lo esencial",
        points: [
          <>SalvaOps corre en tu computadora. Tus proyectos, mensajes, llamadas y contraseñas se guardan ahí: no los recibimos ni podemos verlos.</>,
          <>No tiene publicidad ni nos informa de cómo lo usas, y no vendemos datos.</>,
          <>Cuando conectas un servicio, los datos van de tu computadora a ese servicio. Tú eliges cuáles conectas.</>,
          <>Por un servidor nuestro solo pasa el inicio de sesión de Vercel, Supabase y PlanetScale, y la renovación de esas conexiones. No guarda tus claves.</>,
          <>Para cualquier cosa sobre tus datos, escribe a <PrivacyMail />.</>,
        ],
      }}
    >
      <section>
        <h2>1. Quién responde por tus datos</h2>
        <p>Lehi Salvador Rangel Cárdenas, persona física que opera con el nombre comercial Salva Systems, es responsable de los datos personales que recibimos por SalvaOps y atiende las solicitudes de privacidad. Domicilio: Indelpro 307, Corredor Industrial, Altamira, Tamaulipas, México. Correo: <PrivacyMail />.</p>
        <p>Lo que SalvaOps guarda en tu computadora está bajo tu control y no llega a nosotros, así que tampoco podemos consultarlo ni borrarlo por ti. Si con SalvaOps tratas datos de otras personas, como los clientes de una base de datos o alguien a quien llamas, tú decides para qué se usan y te corresponde cumplir la ley ante ellas.</p>
      </section>

      <section>
        <h2>2. Qué datos maneja SalvaOps en tu computadora</h2>
        <p>Depende de lo que actives. Nada de esta tabla se nos envía, salvo lo que explica el apartado 3.</p>
        <LegalTable
          columns={["Datos", "Para qué", "A dónde salen", "Cuánto se guardan"]}
          rows={[
            ["Cuentas de desarrollo", <>Nombre e identificador de tu cuenta u organización, permisos, recursos que eliges y claves de acceso, para trabajar en ellos.</>, <>Al servicio que conectas: GitHub, Vercel, Supabase, Cloudflare o PlanetScale.</>, <>Las claves, cifradas. Al quitar la cuenta quedan inutilizadas.</>],
            ["Cuentas de inteligencia artificial", <>La sesión o la clave de cada herramienta, para que trabajen en tus proyectos.</>, <>Lo que le escribes a una IA y lo que lee de tu proyecto va a su proveedor, como Anthropic, OpenAI o Google.</>, <>Mientras uses esa cuenta en SalvaOps.</>],
            ["Mensajes de Telegram", <>Tu número para vincularte, tus mensajes, notas de voz y archivos, para que hables con tus proyectos.</>, <>Pasan por Telegram. Una IA lee lo que escribes o dices, ya en texto.</>, <>Los mensajes, con su proyecto. Los archivos y audios, treinta días.</>],
            ["Llamadas contigo", <>Tu número y tu cuenta de telefonía, para llamarte.</>, <>El sonido pasa por Zadarma y la red telefónica. Si eliges la voz de Google, también por Google.</>, <>No se graban. El texto queda en tu proyecto. Si pides medir una llamada, su grabación se borra sola a los siete días.</>],
            ["Tu voz", <>Si la registras, cómo suena, para distinguirla de otras en una llamada. Si lo permites, se afina con tus llamadas.</>, <>Lo aprendido, a ningún sitio. Si grabas la lectura por Telegram, la grabación pasa por Telegram.</>, <>Cifrada, hasta que la borras con un botón.</>],
            ["Directorio", <>Nombre, número y quién es cada persona a la que quieres que se llame.</>, <>El número va a Zadarma al llamar.</>, <>Hasta que la quitas. El número, cifrado. Lo que contesta, treinta días.</>],
            ["Baúl", <>Cuentas, contraseñas y tarjetas que decides guardar, para entrar o pagar cuando lo permites.</>, <>Solo a la página donde permites usarlas, una vez cada vez.</>, <>Cifradas, hasta que las quitas.</>],
            ["Navegador y escritorio de las IAs", <>Las páginas y programas que abren para hacer su trabajo.</>, <>A las páginas que visitan.</>, <>Se borra al cerrar, salvo un perfil que pidas conservar.</>],
            ["Registros del programa", <>Qué operación se hizo, cuándo y con qué resultado, para poder revisarla.</>, <>A ningún sitio. No contienen claves.</>, <>En tu computadora.</>],
          ]}
        />
      </section>

      <section>
        <h2>3. Qué datos llegan a nosotros</h2>
        <LegalTable
          columns={["De dónde", "Qué recibimos", "Cuánto lo guardamos"]}
          rows={[
            ["Inicio de sesión de Vercel, Supabase y PlanetScale", <>El código con el que el servicio confirma tu permiso, un identificador de tu instalación de SalvaOps y las claves que entrega el servicio, cifradas mientras tu computadora las recoge. Para renovar la conexión, tu computadora nos envía lo necesario y no lo guardamos.</>, <>El inicio de sesión caduca a los quince minutos y su resultado a los cinco. Todo se borra en menos de dos horas. La dirección IP se usa un momento para frenar abusos.</>],
            ["Registros técnicos de ese servicio", <>Datos técnicos de cada petición, como la hora, la operación y el resultado; pueden incluir la dirección IP. No incluyen códigos, claves ni los datos de tus cuentas.</>, <>Tres días.</>],
            ["Correos que nos escribes", <>Tu dirección, lo que nos cuentas y lo que adjuntas.</>, <>Mientras se atiende tu asunto y el tiempo que exija la ley.</>],
            ["Estas páginas", <>Datos técnicos de la visita, como la dirección IP y la página pedida, que registra quien las aloja.</>, <>Lo que establece ese proveedor.</>],
          ]}
        />
        <p>GitHub y Cloudflare se conectan directamente desde tu computadora. En ningún caso recibimos la contraseña de tus cuentas.</p>
      </section>

      <section>
        <h2>4. Para qué los usamos</h2>
        <ul>
          <li>Completar y renovar el inicio de sesión en los servicios que conectas.</li>
          <li>Contestarte y darte soporte.</li>
          <li>Proteger el servicio de abusos y corregir fallos.</li>
          <li>Cumplir obligaciones legales.</li>
        </ul>
        <p>Todas son necesarias para darte el servicio. No hay finalidades secundarias: no hacemos publicidad, no elaboramos perfiles y no vendemos datos.</p>
      </section>

      <section>
        <h2>5. Con quién se comparten</h2>
        <h3>Los servicios que tú conectas</h3>
        <p>Reciben lo necesario para hacer lo que pides y lo tratan según sus propias políticas. Consúltalas antes de conectarlos.</p>
        <h3>Quienes nos prestan un servicio</h3>
        <p>Tratan datos por encargo nuestro: Cloudflare aloja el servicio de inicio de sesión; Vercel, estas páginas; ImprovMX reenvía el correo y Microsoft Outlook lo recibe. Por eso nuestra respuesta puede llegarte desde otra dirección. Algunos están fuera de México.</p>
        <h3>Nadie más</h3>
        <p>No transferimos tus datos a terceros para sus propios fines. Si algún día hiciera falta, te lo diríamos y te pediríamos permiso cuando la ley lo exija. Sin pedírtelo, solo los entregaríamos en los casos que la ley permite, como la orden de una autoridad competente.</p>
      </section>

      <section>
        <h2>6. Tu voz, tus tarjetas y otros datos delicados</h2>
        <p><strong>Tu voz.</strong> Cómo suena puede identificarte, y lo tratamos como dato sensible. Solo se aprende si tú grabas la lectura que lo pide. Si además lo permites, se afina con tus propias llamadas: de ellas se guardan números que la describen, nunca el sonido, y lo apagas cuando quieras. La grabación de la lectura se destruye, lo aprendido queda cifrado en tu computadora y no viaja en los respaldos. Que una voz coincida no autoriza nada.</p>
        <p><strong>Contraseñas y tarjetas.</strong> Se cifran en tu computadora, y SalvaOps no se las da a ninguna IA: las escribe directamente en la página que permitiste. Si las mandas por Telegram, pasan por sus servidores antes de llegar a SalvaOps, que borra el mensaje del chat al recibirlo.</p>
        <p>No te pedimos datos sobre tu salud, tus creencias, tus opiniones políticas ni otros datos sensibles. Si tus proyectos los contienen, su tratamiento depende de ti.</p>
      </section>

      <section>
        <h2>7. Si SalvaOps te llamó de parte de alguien</h2>
        <p>La llamada la permitió la persona que usa SalvaOps, y al empezar se te dice que hablas con una inteligencia artificial, de parte de quién llama y que va a tomar nota. No se graba el sonido. Lo que dices queda por escrito en la computadora de esa persona, y se borra a los treinta días. Nosotros no lo recibimos: para corregirlo, borrarlo o que no te vuelvan a llamar, díselo a ella o en la misma llamada.</p>
      </section>

      <section>
        <h2>8. Cómo los protegemos</h2>
        <p>En tu computadora, las claves se cifran con la protección de Windows. En el servicio de inicio de sesión, lo que se guarda va cifrado y caduca en minutos. Ningún sistema es infalible, así que cuida también tu equipo y tus cuentas. Si un fallo de seguridad nuestro afectara de forma importante tus derechos, te avisaríamos de inmediato para que puedas defenderlos.</p>
      </section>

      <section>
        <h2>9. Cómo borrarlos</h2>
        <ul>
          <li><strong>Una cuenta conectada:</strong> quítala en SalvaOps y sus claves dejan de servir ahí. Para anular el permiso del todo, quítalo también en la página de ese servicio.</li>
          <li><strong>Tu voz, un contacto o algo del Baúl:</strong> desde SalvaOps, cuando quieras.</li>
          <li><strong>Todo lo de tu computadora:</strong> desinstalar SalvaOps no borra tus datos, por si vuelves a instalarlo. Para eliminarlos, borra después sus carpetas. Si necesitas ayuda, escríbenos.</li>
          <li><strong>Lo que nos hayas escrito:</strong> pídelo a <PrivacyMail />.</li>
        </ul>
      </section>

      <section>
        <h2>10. Tus derechos</h2>
        <p>Puedes pedir acceso a tus datos, corregirlos, cancelarlos u oponerte a su uso (derechos ARCO), retirar tu consentimiento o limitar cómo los usamos. Es gratuito. Escribe a <PrivacyMail /> con:</p>
        <ul>
          <li>tu nombre y un medio para contestarte;</li>
          <li>un documento que acredite tu identidad o que representas a esa persona;</li>
          <li>qué derecho quieres ejercer y sobre qué datos;</li>
          <li>cualquier cosa que ayude a encontrarlos.</li>
        </ul>
        <p>Te contestamos en un máximo de veinte días hábiles y, si procede, lo hacemos efectivo en los quince días hábiles siguientes. Cada plazo puede ampliarse una sola vez, por un periodo igual, si el caso lo justifica. Retirar el consentimiento no cambia lo que ya se hizo con él.</p>
        <p>Si no te contestamos o no estás de acuerdo con la respuesta, puedes acudir a la Secretaría Anticorrupción y Buen Gobierno: dentro de los quince días hábiles siguientes a nuestra respuesta o, si no la recibiste, desde que venza el plazo.</p>
      </section>

      <section>
        <h2>11. Cookies</h2>
        <p>Estas páginas no usan cookies ni herramientas de seguimiento.</p>
      </section>

      <section>
        <h2>12. Cambios a este aviso</h2>
        <p>Publicamos aquí cada versión con su fecha. Si un cambio es importante, lo avisaremos también por los medios de contacto que tengamos contigo, y te pediremos permiso cuando la ley lo exija.</p>
        <p>Consulta también los <a href="/legal/salvaops/eula">Términos de uso y licencia de SalvaOps</a>.</p>
      </section>
    </LegalPage>
  );
}
