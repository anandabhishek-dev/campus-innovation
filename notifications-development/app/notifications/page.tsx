import Link from "next/link";
import DemoShell from "../components/demo-shell";
import { currentExamples } from "../../features/notifications/fixtures";
import s from "./notifications.module.css";

export default function Notifications() {
  return (
    <DemoShell>
      <div className={s.wrap}>
        <h1>Notifications</h1>
        <p className={s.muted}>Stay updated with your campus.</p>
        <section aria-label="Example notifications" className={s.list}>
          {currentExamples.map(n => (
            <article key={n.id} className={s.card}>
              <h2>{n.title}</h2>
              <p>{n.message}</p>
              <Link href={"/demo-target?item=" + encodeURIComponent(n.id)}>{n.actionLabel} →</Link>
            </article>
          ))}
          {currentExamples.length === 0 && (
            <article className={s.card}>
              <h2>You're all caught up!</h2>
              <p>Your campus updates will appear here.</p>
            </article>
          )}
        </section>
      </div>
    </DemoShell>
  );
}
