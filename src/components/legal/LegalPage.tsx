import type { ReactNode } from "react";
import styles from "./LegalPage.module.css";

type Props = { lang: "es" | "en"; title: string; meta: ReactNode; inShort: { title: string; points: ReactNode[] }; children: ReactNode };

/** A legal text that is read, also on a phone: what matters first, then each section by itself. */
export function LegalPage({ lang, title, meta, inShort, children }: Props) {
  return (
    <main id="contenido" lang={lang} className={styles.page}>
      <article>
        <p className={styles.meta}>{meta}</p>
        <h1>{title}</h1>
        <section className={styles.short}>
          <h2>{inShort.title}</h2>
          <ul>{inShort.points.map((point, i) => <li key={i}>{point}</li>)}</ul>
        </section>
        {children}
      </article>
    </main>
  );
}

/** Each row: what it is, and one cell per column. On a phone every row is a card that names its columns. */
export function LegalTable({ columns, rows }: { columns: string[]; rows: [string, ...ReactNode[]][] }) {
  return (
    <table className={styles.table}>
      <thead><tr>{columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
      <tbody>
        {rows.map(([name, ...cells]) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            {cells.map((cell, i) => <td key={i} data-label={columns[i + 1]}>{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export const PrivacyMail = () => <a href="mailto:privacidad@salvasystems.site">privacidad@salvasystems.site</a>;
export const SupportMail = () => <a href="mailto:soporte@salvasystems.site">soporte@salvasystems.site</a>;
