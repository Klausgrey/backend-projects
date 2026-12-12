import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { money } from "../api";
import { useAuth } from "../auth";
import Icon from "../components/Icon";
import { greeting, ago, relDays } from "../lib/time";
import { css, NoticeList, SectionHead } from "../shared/Widgets";
import { CapArt, Swirl } from "../student/Art";
import { CountUp } from "../student/useCountUp";
import type { Dashboard } from "../types";
import { useData } from "../useData";

const short = (n: number) => (n >= 1e6 ? `₦${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1)}m` : n >= 1e3 ? `₦${Math.round(n / 1e3)}k` : `₦${n}`);
const semLabel = (s: { session: string; resumption_date: string }) =>
  `${s.session}, from ${new Date(s.resumption_date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}`;

export default function AdminOverview() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [semesterId, setSemesterId] = useState("");
  const [q, setQ] = useState("");
  const d = useData<Dashboard>(`/dashboard${semesterId ? `?semesterId=${semesterId}` : ""}`);
  const [capView, setCapView] = useState<"full" | "all">("full");

  const data = d.data;
  const maxMonth = useMemo(() => Math.max(1, ...(data?.months ?? []).map((m) => m.amount)), [data]);
  const agingMax = useMemo(() => Math.max(1, ...Object.values(data?.aging ?? {})), [data]);

  if (d.error) return <div className="card stu-empty"><b>Couldn’t load the overview</b>{d.error} <button className="btn btn-secondary" onClick={d.reload}>Try again</button></div>;
  if (!data) {
    return <div className="ad-grid">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton" style={{ minHeight: i < 2 ? 220 : 140 }} />)}</div>;
  }
  const k = data.kpis;
  const pct = k.billed ? Math.round((k.collected / k.billed) * 100) : 0;
  const caps = capView === "full" ? data.capacity.slice(0, 5) : data.capacity;

  return (
    <div className="ad">
      {/* header row */}
      <div className="ad-head rise">
        <div>
          <h1>{greeting()}, {user?.firstName}</h1>
          <p className="muted-p">{new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
        </div>
        <div className="ad-tools">
          <form className="search-pill" role="search" onSubmit={(e) => { e.preventDefault(); if (q.trim()) nav(`/students?q=${encodeURIComponent(q.trim())}`); }}>
            <Icon name="search" size={18} />
            <input aria-label="Search students" placeholder="Find a student" value={q} onChange={(e) => setQ(e.target.value)} />
          </form>
          <select className="select-pill" aria-label="Semester" value={data.semester?.id ?? ""} onChange={(e) => setSemesterId(e.target.value)}>
            {data.semesters.map((s) => <option key={s.id} value={s.id}>{semLabel(s)}</option>)}
          </select>
        </div>
      </div>

      <div className="ad-grid">
        {/* hero: collection */}
        <section className="card hero ad-hero rise lift" style={css({ "--i": 0 })}>
          <CapArt className="hero-art" />
          <div>
            <p className="hero-kick">Fees collected this semester</p>
            <div className="ad-money"><CountUp to={k.collected} format={money} /></div>
            <p>of {money(k.billed)} billed, <mark>{pct}%</mark> in.</p>
          </div>
          <div className="ad-meter" role="img" aria-label={`${pct}% collected`}><span style={{ width: `${pct}%` }} /></div>
        </section>

        {/* KPI cards */}
        <div className="ad-kpis">
          {[
            { label: "Students", n: k.students, icon: "students", tone: "p", to: "/students" },
            { label: "Teachers", n: k.teachers, icon: "teacher", tone: "w", to: "/teachers" },
            { label: "Enrolments", n: k.enrolments, icon: "enrol", tone: "w", to: "/enrolments" },
            { label: "Outstanding", n: k.outstanding, icon: "money", tone: "o", to: "/fees", fmt: short },
          ].map((c, i) => (
            <Link key={c.label} to={c.to} className={`kpi ${c.tone} rise lift`} style={css({ "--i": i + 1 })}>
              <span className="badge"><Icon name={c.icon} size={18} /></span>
              <span className="kpi-l">{c.label}</span>
              <b><CountUp to={c.n} format={c.fmt} /></b>
            </Link>
          ))}
        </div>

        {/* needs attention + quick actions */}
        <section className="card ad-attn rise" style={css({ "--i": 3 })}>
          <SectionHead title="Needs attention" />
          {data.alerts.length === 0 ? (
            <div className="stu-empty"><b>All clear</b>Nothing needs you right now.</div>
          ) : (
            <div className="rows">
              {data.alerts.map((a, i) => (
                <Link to={a.to} key={a.text} className={`rowc alert ${a.kind}`} style={css({ "--i": i })}>
                  <span className="dot"><Icon name={a.kind === "bad" ? "money" : a.kind === "warn" ? "book" : "bolt"} size={18} /></span>
                  <div className="t"><b>{a.text}</b>{a.detail && <small>{a.kind === "bad" ? `${money(Number(a.detail))} past due` : a.detail}</small>}</div>
                  <Icon name="chevron" size={16} />
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="card feature ad-quick rise" style={css({ "--i": 4 })}>
          <Swirl className="swirl" />
          <h2>Quick actions</h2>
          <div className="quick">
            {[
              { to: "/students?new=1", label: "Add student", icon: "students" },
              { to: "/enrolments?new=1", label: "Enrol", icon: "enrol" },
              { to: "/fees?new=1", label: "Bill fees", icon: "money" },
              { to: "/notices?new=1", label: "Post notice", icon: "bell" },
              { to: "/courses?new=1", label: "New course", icon: "book" },
              { to: "/teachers?new=1", label: "Add teacher", icon: "teacher" },
            ].map((a) => (
              <Link key={a.label} to={a.to} className="quick-a"><span><Icon name={a.icon} size={18} /></span>{a.label}</Link>
            ))}
          </div>
        </section>

        {/* collections chart */}
        <section className="chart ad-chart rise" style={css({ "--i": 5 })}>
          <div className="chart-top">
            <span className="chart-ico"><Icon name="money" size={20} /></span>
            <span className="due-count"><b>{short(data.months.reduce((n, m) => n + m.amount, 0))}</b> in six months</span>
          </div>
          <h3 className="sub-h" style={{ margin: "14px 0 0" }}>Payments by month</h3>
          <div className="bars" role="img" aria-label={data.months.map((m) => `${m.label} ${money(m.amount)}`).join(", ")}>
            {data.months.map((m, i) => (
              <div className="bar" key={m.label + i}>
                <div className="track">
                  <span className={`fill${i === data.months.length - 1 ? " mine" : ""}`} style={css({ height: `${Math.max(8, (m.amount / maxMonth) * 100)}%`, "--i": i })}>
                    {m.amount > 0 && <span className="val">{short(m.amount).replace("₦", "")}</span>}
                  </span>
                </div>
                <span className="lbl">{m.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* overdue ageing */}
        <section className="card ad-aging rise" style={css({ "--i": 6 })}>
          <SectionHead title="Overdue fees by age" to="/fees" link="Fees" />
          <div className="ad-over"><b><CountUp to={k.overdue} format={money} /></b><span>{k.overdueCount} invoice{k.overdueCount === 1 ? "" : "s"} past due</span></div>
          <div className="aging">
            {Object.entries(data.aging).map(([label, v], i) => (
              <div className="aging-r" key={label}>
                <span>{label}</span>
                <span className="aging-t"><i style={css({ width: `${(v / agingMax) * 100}%`, "--i": i })} /></span>
                <b>{v ? short(v) : "—"}</b>
              </div>
            ))}
          </div>
        </section>

        {/* students by department */}
        <section className="card ad-dept rise" style={css({ "--i": 7 })}>
          <SectionHead title="Students by department" to="/students" />
          <div className="dept">
            {data.departments.map((x, i) => (
              <div className="dept-r" key={x.name} style={css({ "--i": i })}>
                <div className="dept-top"><b>{x.name}</b><span>{x.enrolled} of {x.students} enrolled</span></div>
                <div className="dept-bar"><span className="all" style={{ width: "100%" }} /><span className="in" style={css({ width: `${x.students ? (x.enrolled / x.students) * 100 : 0}%`, "--i": i })} /></div>
              </div>
            ))}
          </div>
        </section>

        {/* capacity */}
        <section className="card ad-cap rise" style={css({ "--i": 8 })}>
          <div className="card-head">
            <h2>Course places</h2>
            <div className="seg-toggle" role="group" aria-label="Show">
              <button aria-pressed={capView === "full"} onClick={() => setCapView("full")}>Fullest</button>
              <button aria-pressed={capView === "all"} onClick={() => setCapView("all")}>All</button>
            </div>
          </div>
          <div className="rows">
            {caps.map((c, i) => {
              const p = Math.min(100, Math.round((c.taken / c.capacity) * 100));
              return (
                <div className="cap-r" key={c.id} style={css({ "--i": i })}>
                  <div className="cap-t"><b>{c.name}</b><small>{c.code ?? ""} {c.department}, {c.level}</small></div>
                  <div className="cap-m"><span className={p >= 100 ? "full" : p >= 80 ? "near" : ""} style={css({ width: `${Math.max(3, p)}%`, "--i": i })} /></div>
                  <span className="cap-n">{c.taken}/{c.capacity}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* activity */}
        <section className="card ad-act rise" style={css({ "--i": 9 })}>
          <SectionHead title="Recent activity" />
          {data.activity.length === 0 ? <div className="stu-empty"><b>Quiet so far</b>Enrolments and payments show up here.</div> : (
            <ol className="feed">
              {data.activity.map((a, i) => (
                <li key={i} className={a.kind} style={css({ "--i": i })}>
                  <span className="feed-ico"><Icon name={a.kind === "pay" ? "money" : a.kind === "enrol" ? "enrol" : "students"} size={16} /></span>
                  <span className="feed-t">{a.text}<small>{ago(a.at)}</small></span>
                </li>
              ))}
            </ol>
          )}
        </section>

        {/* upcoming + notices */}
        <section className="card ad-up rise" style={css({ "--i": 10 })}>
          <SectionHead title="Coming up" />
          {data.upcoming.length === 0 ? <div className="stu-empty"><b>Nothing scheduled</b>Dates for the next fortnight show here.</div> : (
            <div className="rows">
              {data.upcoming.map((u, i) => {
                const dt = new Date(u.at);
                return (
                  <div className="rowc" key={i} style={css({ "--i": i })}>
                    <span className="date-tile"><small>{dt.toLocaleDateString("en-GB", { month: "short" })}</small><b>{dt.getDate()}</b></span>
                    <div className="t"><b>{u.text}</b><small>{[u.sub, relDays(u.at)].filter(Boolean).join(", ")}</small></div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="card ad-notes rise" style={css({ "--i": 11 })}>
          <SectionHead title="Notice board" to="/notices" link="Manage" />
          <NoticeList notices={data.notices} limit={3} />
        </section>
      </div>
    </div>
  );
}
