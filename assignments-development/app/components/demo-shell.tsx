import Link from "next/link";
import type { ReactNode } from "react";
import Starfield from "./starfield";
import styles from "./campus-dashboard.module.css";
import shell from "./demo-shell.module.css";

export default function DemoShell({ children }: { children: ReactNode }) {
  return (
    <main className={styles.dashboard}>
      <Starfield />
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>
          <span className={styles.brandMark} aria-hidden="true">◉</span> campus.
        </Link>
        <nav aria-label="Development navigation" className={shell.nav}>
          <Link href="/">Home</Link>
          <Link href="/academics/assignments">Assignments</Link>
        </nav>
      </header>
      <div className={shell.content}>
        <p className={shell.notice}>Development sandbox · Fictional data only</p>
        {children}
      </div>
    </main>
  );
}
