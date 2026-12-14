"use client";

import Link from "next/link";
import { useState } from "react";
import Starfield from "../../components/starfield";
import { fixtures, kinds, type Resource, type ResourceKind } from "../../../features/resources/fixtures";
import s from "./resources.module.css";

const get = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

function safeURL(raw: string) {
  try {
    const u = new URL(raw);
    return u.protocol === "https:" && !u.username && !u.password ? u.href : null;
  } catch { return null; }
}

export default function Resources() {
  // Mock data only; no authentication or production database calls.
  const [resources, setResources] = useState<Resource[]>(fixtures);
  const [q, setQ] = useState("");
  const [kind, setKind] = useState("");
  const [page, setPage] = useState(1);
  const [result, setResult] = useState("");

  function filter(f: FormData) {
    setQ(get(f, "q").slice(0, 80));
    setKind(get(f, "kind"));
    setPage(1);
  }

  function submit(f: FormData) {
    const title = get(f, "title"), subject = get(f, "subject"), kind = get(f, "kind");
    const description = get(f, "description"), url = safeURL(get(f, "url"));
    if (!title || title.length > 120 || !subject || subject.length > 80 ||
        !kinds.includes(kind as ResourceKind) || !url || url.length > 2048 ||
        description.length > 500 || get(f, "permission") !== "on") {
      setResult("invalid");
      return;
    }
    const entry: Resource = {id: crypto.randomUUID(), title, subject, kind: kind as ResourceKind,
      url, description, status: "pending", created_at: new Date().toISOString()};
    setResources(old => [entry, ...old]);
    setResult("submitted");
  }

  function withdraw(f: FormData) {
    const id = get(f, "id");
    if (!resources.some(r => r.id === id && r.status === "pending")) {
      setResult("failed");
      return;
    }
    setResources(old => old.filter(r => r.id !== id || r.status !== "pending"));
    setResult("withdrawn");
  }

  const published = resources.filter(r => r.status === "published" &&
    (!kind || r.kind === kind) && (!q || r.subject.toLowerCase().includes(q.toLowerCase())));
  const rows = published.slice((page - 1) * 24, page * 24);
  const mine = resources.filter(r => r.status !== "published");
  const messages: Record<string, string> = {
    submitted: "Mock submission created for review.",
    withdrawn: "Mock submission withdrawn.",
    invalid: "Please check the fields and your HTTPS link.",
    failed: "Could not save. Please try again."
  };

  return (
    <main className={s.page}>
      <Starfield />

      <header className={s.top}>
        <Link href="/">◉ campus.</Link>
        <Link href="/academics">Academics ↗</Link>
      </header>

      <div className={s.wrap}>
        <p className={s.muted}>
          NIT Delhi / Academics · Mock development
        </p>

        <h1>Resource library.</h1>

        <p className={s.muted}>
          Find notes, past papers and learning
          material shared by your campus.
        </p>

        {result &&
          Object.hasOwn(messages, result) && (
            <p role="status" className={s.notice}>
              {messages[result]}
            </p>
          )}

        <div className={s.layout}>
          <section>
            <form action={filter} className={s.filters}>
              <input
                name="q"
                defaultValue={q}
                placeholder="Search by subject or course code"
                aria-label="Subject"
              />

              <select
                name="kind"
                defaultValue={kind}
                aria-label="Resource type"
              >
                <option value="">All types</option>

                {kinds.map(k => (
                  <option key={k}>{k}</option>
                ))}
              </select>

              <button>Search</button>
            </form>

            <div className={s.list}>
              {!rows.length && (
                <p className={s.empty}>
                  No matching resources yet.
                  Be the first to contribute.
                </p>
              )}

              {rows.map(r => (
                <article key={r.id} className={s.card}>
                  <p className={s.label}>
                    {r.kind} · {r.subject}
                  </p>

                  <h2>{r.title}</h2>
                  <p>{r.description}</p>

                  {safeURL(r.url) && (
                    <a
                      href={safeURL(r.url)!}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open resource ↗
                    </a>
                  )}
                </article>
              ))}
            </div>

            <nav className={s.pagination}>
              {page > 1 && (
                <button type="button" onClick={() => setPage(page - 1)}>← Previous</button>
              )}

              {published.length > page * 24 && (
                <button type="button" onClick={() => setPage(page + 1)}>Next →</button>
              )}
            </nav>
          </section>

          <aside>
            <article className={s.card}>
              <h2>Share a resource</h2>

              <p>
                Submit a link you own or are allowed
                to share. Review is required before
                publication.
              </p>

              <form action={submit} className={s.form}>
                <label>
                  Title
                  <input
                    name="title"
                    required
                    maxLength={120}
                  />
                </label>

                <label>
                  Subject / code
                  <input
                    name="subject"
                    required
                    maxLength={80}
                    placeholder="e.g. CSBB 102"
                  />
                </label>

                <label>
                  Type
                  <select name="kind">
                    {kinds.map(k => (
                      <option key={k}>{k}</option>
                    ))}
                  </select>
                </label>

                <label>
                  HTTPS link
                  <input
                    name="url"
                    type="url"
                    required
                    maxLength={2048}
                    placeholder="https://..."
                  />
                </label>

                <label>
                  Description
                  <textarea
                    name="description"
                    maxLength={500}
                    rows={3}
                  />
                </label>

                <label className={s.check}>
                  <input
                    type="checkbox"
                    name="permission"
                    required
                  />
                  I have permission to share this material.
                </label>

                <button>Submit for review</button>
              </form>
            </article>

            <article className={s.card}>
              <h2>My review status</h2>

              {!mine.length && (
                <p>No pending or rejected submissions.</p>
              )}

              {mine.map(r => (
                <div key={r.id} className={s.submission}>
                  <strong>{r.title}</strong>

                  <p>
                    {r.status === "pending"
                      ? "Awaiting review"
                      : "Not approved"}
                  </p>

                  {r.status === "pending" && (
                    <form action={withdraw}>
                      <input
                        type="hidden"
                        name="id"
                        value={r.id}
                      />
                      <button>Withdraw</button>
                    </form>
                  )}
                </div>
              ))}
            </article>
          </aside>
        </div>

        <footer className={s.muted}>
          Community-contributed links ·
          Open external links with care.
        </footer>
      </div>
    </main>
  );
}