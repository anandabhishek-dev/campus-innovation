import DemoShell from "../components/demo-shell";
import { demoAnnouncements, demoNow, demoViewers } from "../../features/announcements/fixtures";
import s from "../starter.module.css";

export default function AnnouncementsStarter() {
  return (
    <DemoShell>
      <h1 className={s.title}>Announcements</h1>
      <p className={s.description}>
        Module assignment starter. The preview below is a raw mock dataset, not a student feed.
        Build the actual experience and visibility rules described in the feature brief.
      </p>
      <p className={s.meta}>Test clock: {demoNow} · {demoViewers.length} sample viewers · {demoAnnouncements.length} sample records</p>
      <section aria-label="Raw fixture preview">
        {demoAnnouncements.map((item) => (
          <article className={s.card} key={item.id}>
            <div className={s.meta}>{item.category} · {item.id} · {item.status}</div>
            <h2>{item.title}</h2>
            <p>{item.body}</p>
            <p className={s.meta}>Priority: {item.priority} · Pinned: {item.pinned ? "Yes" : "No"}</p>
          </article>
        ))}
      </section>
    </DemoShell>
  );
}
