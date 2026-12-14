import DemoShell from "../../components/demo-shell";
import { assignments } from "../../../features/assignments/fixtures";
import s from "./assignments.module.css";

const date = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric",
  hour: "numeric", minute: "2-digit", hour12: true,
});

export default function Assignments() {
  return (
    <DemoShell>
      <div className={s.wrap}>
        <header className={s.heading}>
          <h1>Assignments.</h1>
          <p>Stay ahead of deadlines.</p>
        </header>
        <section className={s.list} aria-label="Example assignments">
          {assignments.map(a => (
            <article key={a.id} className={s.card}>
              <p className={s.meta}>{a.subjectCode} · {a.scope === "shared" ? "Shared" : "Personal"}</p>
              <h2>{a.title}</h2>
              <p>{a.description}</p>
              <div className={s.details}>
                <span>Due {date.format(new Date(a.dueAt))} IST</span>
                <span>{a.priority} priority</span>
                <span>{a.status.replaceAll("_"," ")}</span>
              </div>
            </article>
          ))}
        </section>
      </div>
    </DemoShell>
  );
}
