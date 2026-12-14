import Link from "next/link";
import DemoShell from "./components/demo-shell";
import s from "./starter.module.css";

export default function Home() {
  return (
    <DemoShell>
      <h1 className={s.title}>CAMPUS Innovation</h1>
      <p className={s.description}>Work locally on the next CAMPUS module. This sandbox is independent of the live platform.</p>
      <section className={s.card}>
        <h2>Announcements</h2>
        <p>Open the starter route and begin developing the assignment with the supplied mock data.</p>
        <Link className={s.button} href="/announcements">Open announcements →</Link>
      </section>
    </DemoShell>
  );
}
