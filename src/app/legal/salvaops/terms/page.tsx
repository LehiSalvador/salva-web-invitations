import type { Metadata } from "next";
import { LegalPage, PrivacyMail, SupportMail } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "SalvaOps terms of use and license",
  description: "What you may do with SalvaOps, what you answer for and what Salva Systems offers.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/legal/salvaops/terms", languages: { es: "/legal/salvaops/eula", en: "/legal/salvaops/terms" } },
};

export default function TermsPageInEnglish() {
  return (
    <LegalPage
      lang="en"
      title="SalvaOps terms of use and license"
      meta={<>Version 2.0 · In force since December 29, 2026; it replaces the one of October 10 · Translation: the <a href="/legal/salvaops/eula" hrefLang="es">Spanish text</a> prevails</>}
      inShort={{
        title: "In short",
        points: [
          <>You decide what you connect to SalvaOps, what you allow and what you publish.</>,
          <>The artificial intelligences that work with SalvaOps can be wrong. Check what matters and keep backups.</>,
          <>The services you connect have their own rules and prices, and they are the ones that charge you.</>,
          <>Use it only with accounts, projects and data you have a right to.</>,
        ],
      }}
    >
      <section>
        <h2>1. Who we are and what you accept</h2>
        <p>SalvaOps belongs to Lehi Salvador Rangel Cárdenas, trading as Salva Systems. These terms cover the program and its connections with other services, such as SalvaOps Connections. By installing it, using it or connecting an account, you accept them. If you do so for a company, you state that you can decide for it.</p>
        <p>You must be of legal age to use it.</p>
      </section>

      <section>
        <h2>2. The license</h2>
        <p>We allow you to install and use SalvaOps in your projects, according to its documentation and to what you have contracted, if anything. The permission is limited and non-exclusive, and you cannot pass it on to somebody else. You may not sell the program, rent it or hand out copies, and using it gives you no rights over its code or its brands.</p>
      </section>

      <section>
        <h2>3. The accounts and services you connect</h2>
        <ul>
          <li>Connect only accounts that are yours or that you may use with their holder&apos;s permission: GitHub, Vercel, Supabase, Cloudflare, PlanetScale, Telegram, Zadarma, the AI ones and any other.</li>
          <li>Each service has its own terms, and you must comply with them. We do not control their availability, limits or changes.</li>
          <li>You can remove an account in SalvaOps whenever you want. To withdraw the permission altogether, remove it on that service&apos;s page too.</li>
        </ul>
      </section>

      <section>
        <h2>4. What the AIs do in your name</h2>
        <p>When you give a project permission, artificial intelligences can work on it without asking you at every step: changing code, publishing, modifying databases or creating resources, within what you allowed. You can take that permission back at any time.</p>
        <p>What they do or tell you may be wrong or incomplete, and it is not legal, medical or financial advice. Check the results before you rely on them, above all when they affect other people, money or a site your customers already use.</p>
      </section>

      <section>
        <h2>5. Costs</h2>
        <p>What you create or use in other services, such as databases, calls or AI models, is charged to you by them at their rates. A price you see in SalvaOps is a reference: the one that counts is the service&apos;s. Check your invoices and set there the spending limits you want.</p>
      </section>

      <section>
        <h2>6. Calls and messages to other people</h2>
        <p>If you ask SalvaOps to call somebody, it must be for a legitimate reason and to a person you may lawfully contact. Do not use it for mass advertising, harassment, abusive debt collection, deceit or impersonating anybody. SalvaOps always says that an artificial intelligence is speaking, and you cannot remove that notice.</p>
        <p>It cannot be used to call emergency services.</p>
      </section>

      <section>
        <h2>7. Passwords and payments</h2>
        <p>SalvaOps signs in to an account or pays with what you kept in the Vault only when you allow it, once each time. Before you say yes, read on what page it is, what for and how much it costs: that authorization is yours.</p>
      </section>

      <section>
        <h2>8. What you may not do</h2>
        <ul>
          <li>Enter systems, accounts or data without permission, or help others to do so.</li>
          <li>Get around the limits, controls or conditions of another service.</li>
          <li>Extract keys, create harmful programs or disrupt services of others.</li>
          <li>Violate anybody&apos;s privacy, intellectual property or other rights.</li>
          <li>Use it for anything else the law forbids.</li>
        </ul>
      </section>

      <section>
        <h2>9. Your part in security</h2>
        <p>Protect your computer, your telephone and your accounts, because SalvaOps is run from them. Keep copies of what you do not want to lose. SalvaOps reduces how exposed your keys are, but it does not protect you from an infected computer or from an account that is already in somebody else&apos;s hands.</p>
      </section>

      <section>
        <h2>10. Your data and other people&apos;s</h2>
        <p>The <a href="/legal/salvaops/privacy">privacy notice</a> explains what data is handled and where it stays. If you use SalvaOps to process other people&apos;s data, informing them and complying with the law towards them is up to you.</p>
      </section>

      <section>
        <h2>11. What belongs to whom</h2>
        <p>Your projects, files and data are yours, and using SalvaOps gives us no right over them. SalvaOps, its design and its brands are ours. The third-party components it includes keep their own licenses.</p>
      </section>

      <section>
        <h2>12. Updates and features on trial</h2>
        <p>SalvaOps is still being developed. We may fix, change or withdraw features, and some may be on trial. If a change significantly affects your data or permissions, we will tell you and ask for whatever authorization is needed. Support, response times or availability are guaranteed only if you contracted them expressly.</p>
      </section>

      <section>
        <h2>13. Warranties and liability</h2>
        <p>As far as the law allows, SalvaOps is offered as it is, with no guarantee that it works without errors or interruptions or that it suits a particular purpose. Nor do we answer for the decisions you take with it, for what you authorize or for the services of other companies.</p>
        <p>None of this limits the rights the law gives you as a consumer, or a liability that cannot legally be limited.</p>
      </section>

      <section>
        <h2>14. How it ends</h2>
        <p>You can stop using SalvaOps whenever you want. We may withdraw the permission, or access to the service we run for signing in, if you seriously breach these terms, if the law requires it or if it is needed to protect somebody. We will tell you first, unless waiting would cause harm.</p>
      </section>

      <section>
        <h2>15. Applicable law and changes</h2>
        <p>The laws of Mexico apply, without taking away the rights that the law of the place where you live gives you as a consumer.</p>
        <p>We publish each version here with its date. A change does not apply to the past and, when the law asks for it, we will ask you to accept it again.</p>
      </section>

      <section>
        <h2>16. Contact</h2>
        <p>License and support: <SupportMail />. Privacy: <PrivacyMail />.</p>
      </section>
    </LegalPage>
  );
}
