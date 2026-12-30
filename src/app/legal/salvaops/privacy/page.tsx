import type { Metadata } from "next";
import { LegalPage, LegalTable, PrivacyMail } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "SalvaOps privacy notice",
  description: "What data SalvaOps handles, where it stays, who receives it and how to use your rights.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/legal/salvaops/privacy", languages: { es: "/legal/salvaops/privacidad", en: "/legal/salvaops/privacy" } },
};

export default function PrivacyPageInEnglish() {
  return (
    <LegalPage
      lang="en"
      title="SalvaOps privacy notice"
      meta={<>Version 2.1 · In force since December 30, 2026; it replaces 2.0, of December 29 · Translation: the <a href="/legal/salvaops/privacidad" hrefLang="es">Spanish text</a> prevails</>}
      inShort={{
        title: "In short",
        points: [
          <>SalvaOps runs on your computer. Your projects, messages, calls and passwords are kept there: we do not receive them and cannot see them.</>,
          <>It has no advertising and does not report how you use it, and we do not sell data.</>,
          <>When you connect a service, data goes from your computer to that service. You choose which ones.</>,
          <>Only one thing goes through a server of ours: signing in to Vercel, Supabase and PlanetScale, and renewing those connections. It does not keep your keys.</>,
          <>For anything about your data, write to <PrivacyMail />.</>,
        ],
      }}
    >
      <section>
        <h2>1. Who answers for your data</h2>
        <p>Lehi Salvador Rangel Cárdenas, an individual trading as Salva Systems, is the controller of the personal data we receive through SalvaOps and handles privacy requests. Address: Indelpro 307, Corredor Industrial, Altamira, Tamaulipas, Mexico. Email: <PrivacyMail />.</p>
        <p>What SalvaOps keeps on your computer is under your control and does not reach us, so we cannot look at it or delete it for you. If you use SalvaOps to process other people&apos;s data, such as the customers in a database or somebody you call, you decide what it is used for, and complying with the law towards them is up to you.</p>
      </section>

      <section>
        <h2>2. What data SalvaOps handles on your computer</h2>
        <p>It depends on what you turn on. Nothing in this table is sent to us, except what section 3 explains.</p>
        <LegalTable
          columns={["Data", "What for", "Where it goes", "How long it is kept"]}
          rows={[
            ["Development accounts", <>Name and identifier of your account or organization, permissions, the resources you choose and access keys, to work on them.</>, <>To the service you connect: GitHub, Vercel, Supabase, Cloudflare or PlanetScale.</>, <>Keys are encrypted. Removing the account makes them unusable.</>],
            ["AI accounts", <>The session or key of each tool, so that it can work on your projects.</>, <>What you write to an AI, and what it reads of your project, goes to its provider, such as Anthropic, OpenAI or Google.</>, <>While you use that account in SalvaOps.</>],
            ["Telegram messages", <>Your number to pair you, your messages, voice notes and files, so that you can talk with your projects.</>, <>They go through Telegram. An AI reads what you write or say, already as text.</>, <>Messages, with their project. Files and audio, thirty days.</>],
            ["Calls with you", <>Your number and your telephony account, to call you.</>, <>The sound goes through Zadarma and the telephone network. If you choose Google&apos;s voice, also through Google.</>, <>They are not recorded. The text stays in your project. If you ask for a call to be measured, its recording deletes itself after seven days.</>],
            ["Your voice", <>If you register it, how it sounds, to tell it apart from others on a call. If you allow it, it is refined with your calls.</>, <>What is learnt goes nowhere. If you record the reading on Telegram, the recording goes through Telegram.</>, <>Encrypted, until you delete it with a button.</>],
            ["Directory", <>Name, number and who each person is that you want to be called.</>, <>The number goes to Zadarma when calling.</>, <>Until you remove them. The number is encrypted. What they answer, thirty days.</>],
            ["Vault", <>Accounts, passwords and cards you decide to keep, to sign in or pay when you allow it.</>, <>Only to the page where you allow their use, once each time.</>, <>Encrypted, until you remove them.</>],
            ["The AIs' browser and desktop", <>The pages and programs they open to do their work.</>, <>To the pages they visit.</>, <>Deleted on closing, except a profile you ask to keep.</>],
            ["Program records", <>Which operation was done, when and with what result, so that it can be reviewed.</>, <>Nowhere. They hold no keys.</>, <>On your computer.</>],
          ]}
        />
      </section>

      <section>
        <h2>3. What data reaches us</h2>
        <LegalTable
          columns={["From", "What we receive", "How long we keep it"]}
          rows={[
            ["Signing in to Vercel, Supabase and PlanetScale", <>The code with which the service confirms your permission, an identifier of your SalvaOps installation, and the keys the service hands over, encrypted while your computer collects them. To renew the connection, your computer sends us what is needed and we do not keep it.</>, <>The sign-in expires after fifteen minutes and its result after five. All of it is deleted in less than two hours. The IP address is used for a moment to stop abuse.</>],
            ["Technical records of that service", <>Technical data of each request, such as the time, the operation and the result; it may include the IP address. No codes, keys or data of your accounts.</>, <>Three days.</>],
            ["Emails you send us", <>Your address, what you tell us and what you attach.</>, <>While your matter is dealt with, and as long as the law requires.</>],
            ["These pages", <>Technical data of the visit, such as the IP address and the page requested, recorded by whoever hosts them.</>, <>As that provider establishes.</>],
          ]}
        />
        <p>GitHub and Cloudflare connect directly from your computer. In no case do we receive the password of your accounts.</p>
      </section>

      <section>
        <h2>4. What we use it for</h2>
        <ul>
          <li>Completing and renewing the sign-in to the services you connect.</li>
          <li>Answering you and giving support.</li>
          <li>Protecting the service from abuse and fixing faults.</li>
          <li>Complying with legal duties.</li>
        </ul>
        <p>All of them are needed to give you the service. There are no secondary purposes: we do not advertise, build profiles or sell data.</p>
      </section>

      <section>
        <h2>5. Who it is shared with</h2>
        <h3>The services you connect</h3>
        <p>They receive what is needed to do what you ask and process it under their own policies. Read them before you connect.</p>
        <h3>Those who provide a service to us</h3>
        <p>They process data on our behalf: Cloudflare hosts the sign-in service; Vercel, these pages; ImprovMX forwards the mail and Microsoft Outlook receives it. That is why our answer may come from another address. Some of them are outside Mexico.</p>
        <h3>Nobody else</h3>
        <p>We do not transfer your data to third parties for their own purposes. If it were ever needed, we would tell you and ask for your permission when the law requires it. Without asking you, we would hand it over only where the law allows it, such as an order from a competent authority.</p>
      </section>

      <section>
        <h2>6. Your voice, your cards and other delicate data</h2>
        <p><strong>Your voice.</strong> How it sounds can identify you, and we treat it as sensitive data. It is learnt only if you record the reading that asks for it. If you also allow it, it is refined with your own calls: what is kept of them is numbers that describe it, never the sound, and you turn it off whenever you want. The recording of the reading is destroyed; what was learnt stays encrypted on your computer and is not part of backups. A voice that matches authorizes nothing.</p>
        <p><strong>Passwords and cards.</strong> They are encrypted on your computer, and SalvaOps gives them to no AI: it writes them directly in the page you allowed. If you send them on Telegram, they go through its servers before they reach SalvaOps, which deletes the message from the chat when it receives it.</p>
        <p>We do not ask for data about your health, beliefs, political opinions or other sensitive data. If your projects contain it, how it is processed is up to you.</p>
      </section>

      <section>
        <h2>7. If SalvaOps called you on somebody&apos;s behalf</h2>
        <p>The call was allowed by the person who uses SalvaOps, and at its beginning you are told that you are speaking with an artificial intelligence, on whose behalf it calls and that it will take notes. The sound is not recorded. What you say is kept in writing on that person&apos;s computer and is deleted after thirty days. We do not receive it: to correct it, delete it or not be called again, tell them, or say so on the call itself.</p>
      </section>

      <section>
        <h2>8. How we protect it</h2>
        <p>On your computer, keys are encrypted with the protection of Windows. In the sign-in service, what is stored is encrypted and expires in minutes. No system is infallible, so look after your computer and your accounts too. If a security failure of ours significantly affected your rights, we would tell you immediately so that you can defend them.</p>
      </section>

      <section>
        <h2>9. How to delete it</h2>
        <ul>
          <li><strong>A connected account:</strong> remove it in SalvaOps and its keys stop working there. To withdraw the permission altogether, remove it on that service&apos;s page too.</li>
          <li><strong>Your voice, a contact or something in the Vault:</strong> from SalvaOps, whenever you want.</li>
          <li><strong>Everything on your computer:</strong> uninstalling SalvaOps does not delete your data, in case you install it again. To remove it, delete its folders afterwards. If you need help, write to us.</li>
          <li><strong>What you have written to us:</strong> ask at <PrivacyMail />.</li>
        </ul>
      </section>

      <section>
        <h2>10. Your rights</h2>
        <p>You can ask for access to your data, have it corrected or cancelled, object to its use, withdraw your consent or limit how we use it. It is free. Write to <PrivacyMail /> with:</p>
        <ul>
          <li>your name and a way to answer you;</li>
          <li>a document that proves your identity, or that you represent that person;</li>
          <li>which right you want to use and on what data;</li>
          <li>anything that helps to find it.</li>
        </ul>
        <p>We answer within twenty business days and, where it applies, carry it out within the following fifteen business days. Each period may be extended once, for the same length, if the case justifies it. Withdrawing consent does not change what was already done with it.</p>
        <p>If we do not answer or you disagree with the answer, you can go to Mexico&apos;s Secretaría Anticorrupción y Buen Gobierno: within the fifteen business days after our answer or, if you got none, from the moment the period ends.</p>
      </section>

      <section>
        <h2>11. Cookies</h2>
        <p>These pages use no cookies or tracking tools.</p>
      </section>

      <section>
        <h2>12. Changes to this notice</h2>
        <p>We publish each version here with its date. If a change is important, we will also tell you through the contact details we have for you, and ask for your permission when the law requires it.</p>
        <p>See also the <a href="/legal/salvaops/terms">SalvaOps terms of use and license</a>.</p>
      </section>
    </LegalPage>
  );
}
