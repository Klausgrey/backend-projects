import { useState } from "react";
import { Link } from "react-router-dom";
import { api, currentSemester, fullName } from "../api";
import { useAuth } from "../auth";
import Drawer from "../components/Drawer";
import { Field, FormShell, Select } from "../components/Form";
import Icon from "../components/Icon";
import { useToast } from "../components/Toast";
import { DAYS, fmt12, greeting, nextClass, todayIndex, toMin } from "../lib/time";
import { css, DayClasses, DueList, NoticeList, SectionHead, WeekStrip } from "../shared/Widgets";
import { initials, tintOf } from "../shared/tint";
import { BookArt, CapArt } from "../student/Art";
import { CountUp } from "../student/useCountUp";
import type { Assignment, ClassSlot, Course, Notice, Semester } from "../types";
import { useData } from "../useData";

export default function TeacherDashboard() {
  const { user } = useAuth();
  const toast = useToast();
  const courses = useData<Course[]>("/me/courses");
  const slots = useData<ClassSlot[]>("/me/timetable");
  const work = useData<Assignment[]>("/me/assignments");
  const notices = useData<Notice[]>("/announcements");
  const semesters = useData<Semester[]>("/semester");
  const [day, setDay] = useState(todayIndex() || 1);
  const [setting, setSetting] = useState(false);
  const [grading, setGrading] = useState<Course | null>(null);

  if (courses.error) return <div className="card stu-empty"><b>Couldn’t load your classes</b>{courses.error}</div>;
  if (!courses.data) return <div className="stu-grid">{[0, 1, 2].map((i) => <div key={i} className="skeleton" style={{ minHeight: 300 }} />)}</div>;

  const sems = [...(semesters.data ?? [])].sort((a, b) => +new Date(a.resumption_date) - +new Date(b.resumption_date));
  const cur = currentSemester(sems)?.id;
  // Counts on this page are for the current semester only.
  const list = courses.data.map((c) => ({ ...c, enrollment: (c.enrollment ?? []).filter((e) => !cur || e.semester_id === cur) }));
  const students = list.reduce((n, c) => n + (c.enrollment?.length ?? 0), 0);
  const hours = (slots.data ?? []).reduce((n, s) => n + (toMin(s.end) - toMin(s.start)) / 60, 0);
  const nxt = nextClass(slots.data ?? []);
  const ungraded = list.reduce((n, c) => n + (c.enrollment ?? []).filter((e) => e.score == null).length, 0);

  async function removeWork(a: Assignment) {
    if (!confirm(`Remove “${a.title}”?`)) return;
    try {
      await api(`/assignments/${a.id}`, { method: "DELETE" });
      toast("Coursework removed");
      work.reload();
    } catch (e) {
      toast((e as Error).message, true);
    }
  }

  return (
    <div className="stu-grid">
      <div className="stu-col">
        <section className="card hero rise lift" style={css({ "--i": 0 })}>
          <CapArt className="hero-art" />
          <div>
            <p className="hero-kick">{greeting()}, {user?.firstName}</p>
            {nxt ? (
              <>
                <h1>{nxt.live ? "Teaching now" : nxt.today ? "Next class today" : `Next class ${DAYS[nxt.slot.day]}`}</h1>
                <p><mark>{nxt.slot.course?.name}</mark> at {fmt12(nxt.slot.start)} in {nxt.slot.room}.</p>
              </>
            ) : (
              <>
                <h1>No classes timetabled</h1>
                <p>The school office adds your classes to the <mark>timetable</mark>.</p>
              </>
            )}
          </div>
          <Link className="go" to="/timetable" aria-label="Open your timetable"><Icon name="chevron" size={22} /></Link>
        </section>
        <div className="stats2">
          <div className="stat o rise lift" style={css({ "--i": 1 })}>
            <div className="top"><span className="badge"><Icon name="students" size={18} /></span>Students</div>
            <div className="big"><CountUp to={students} /></div>
          </div>
          <div className="stat p rise lift" style={css({ "--i": 2 })}>
            <div className="top"><span className="badge"><Icon name="clock" size={18} /></span>Hours a week</div>
            <div className="big"><CountUp to={Math.round(hours)} /></div>
          </div>
        </div>
        <section className="card rise lift" style={css({ "--i": 3 })}>
          <SectionHead title="Notices" />
          {!notices.data ? <div className="skeleton" style={{ minHeight: 120 }} /> : <NoticeList notices={notices.data} />}
        </section>
      </div>

      <div className="stu-col mid rise" style={css({ "--i": 1 })}>
        <div className="mid-head">
          <div>
            <h2>{day === todayIndex() ? "Today" : DAYS[day]}</h2>
            <p className="muted-p">{new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</p>
          </div>
        </div>
        <WeekStrip slots={slots.data ?? []} day={day} onDay={setDay} />
        {!slots.data ? <div className="skeleton" style={{ minHeight: 120 }} /> : <DayClasses slots={slots.data} day={day} showTeacher={false} />}
        <div className="chart due-card">
          <div className="chart-top">
            <span className="chart-ico"><Icon name="enrol" size={20} /></span>
            <button className="btn-enrol" onClick={() => setSetting(true)} disabled={!list.length}>Set coursework</button>
          </div>
          <h3 className="sub-h" style={{ margin: "14px 0 10px", color: "var(--orange-deep)" }}>Coursework you’ve set</h3>
          {!work.data ? <div className="skeleton" style={{ minHeight: 100 }} /> : <DueList items={work.data} empty="Set coursework and your students see it on their dashboard." onDelete={removeWork} />}
        </div>
      </div>

      <div className="stu-col right">
        {ungraded > 0 && (
          <section className="card promo rise lift" style={css({ "--i": 2 })}>
            <BookArt />
            <b>{ungraded} score{ungraded === 1 ? "" : "s"} to enter</b>
            <small>Open a class below to record scores</small>
          </section>
        )}
        <section className="card rise lift" style={css({ "--i": 3 })}>
          <SectionHead title="Your classes" />
          {list.length === 0 ? <div className="stu-empty"><b>No courses assigned yet</b>An administrator assigns teachers to courses.</div> : (
            <div className="rows">
              {list.map((c, i) => {
                const n = c.enrollment?.length ?? 0;
                const graded = (c.enrollment ?? []).filter((e) => e.score != null).length;
                return (
                  <button key={c.id} className="rowc as-btn" style={css({ "--i": i })} onClick={() => setGrading(c)}>
                    <span className="dot" style={tintOf(c.id)}>{initials(c.name)}</span>
                    <span className="t"><b>{c.name}</b><small>{n} of {c.capacity} places, {graded} of {n} scored</small></span>
                    <Icon name="chevron" size={16} />
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {setting && (
        <Drawer title="Set coursework" onClose={() => setSetting(false)}>
          <FormShell submitLabel="Set coursework" busyLabel="Saving…" onCancel={() => setSetting(false)}
            onSubmit={async (d) => {
              await api("/assignments", { method: "POST", body: { courseId: d.courseId, title: d.title, details: d.details, dueAt: new Date(`${d.dueDate}T${d.dueTime || "17:00"}`).toISOString() } });
              toast("Coursework set");
              setSetting(false);
              work.reload();
            }}>
            <Select label="Course" name="courseId" required options={list.map((c) => ({ value: c.id, label: c.name }))} />
            <Field label="Title" name="title" required maxLength={120} placeholder="e.g. Problem set 6" />
            <div className="field">
              <label htmlFor="cw-details">Details (optional)</label>
              <textarea id="cw-details" name="details" rows={4} maxLength={2000} />
            </div>
            <div className="form-row">
              <Field label="Due date" name="dueDate" type="date" required />
              <Field label="Time" name="dueTime" type="time" defaultValue="17:00" />
            </div>
          </FormShell>
        </Drawer>
      )}
      {grading && <ScoreDrawer course={courses.data.find((c) => c.id === grading.id) ?? grading} semesters={sems} initial={cur ?? ""} onClose={() => setGrading(null)} onSaved={courses.reload} />}
    </div>
  );
}

function ScoreDrawer({ course, semesters, initial, onClose, onSaved }: { course: Course; semesters: Semester[]; initial: string; onClose: () => void; onSaved: () => void }) {
  const toast = useToast();
  const [sem, setSem] = useState(initial);
  const roster = [...(course.enrollment ?? [])].filter((e) => !sem || e.semester_id === sem).sort((a, b) => a.student.user.lastName.localeCompare(b.student.user.lastName));
  const [scores, setScores] = useState<Record<string, string>>(() => Object.fromEntries((course.enrollment ?? []).map((e) => [e.id, e.score == null ? "" : String(e.score)])));
  const used = semesters.filter((s) => (course.enrollment ?? []).some((e) => e.semester_id === s.id));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function save() {
    const changed = roster.filter((e) => (e.score == null ? "" : String(e.score)) !== scores[e.id]);
    const bad = changed.find((e) => scores[e.id] !== "" && !(Number.isInteger(Number(scores[e.id])) && +scores[e.id] >= 0 && +scores[e.id] <= 100));
    if (bad) return setError(`${fullName(bad.student.user)}: enter a whole number from 0 to 100, or leave it blank.`);
    setBusy(true);
    setError("");
    try {
      for (const e of changed) await api(`/enrollments/${e.id}/score`, { method: "PUT", body: { score: scores[e.id] === "" ? null : Number(scores[e.id]) } });
      toast(changed.length ? `${changed.length} score${changed.length === 1 ? "" : "s"} saved` : "No changes to save");
      onSaved();
      onClose();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Drawer title={`Scores for ${course.name}`} onClose={onClose}>
      {used.length > 1 && (
        <Select label="Semester" value={sem} onChange={(e) => setSem(e.target.value)}
          options={used.map((s) => ({ value: s.id, label: `${s.session?.name}, from ${new Date(s.resumption_date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}` }))} />
      )}
      {roster.length === 0 ? <p className="muted">No students enrolled yet.</p> : (
        <>
          <p className="muted" style={{ marginBottom: 12 }}>Scores out of 100. Grades follow the 5-point scale: 70 and above is an A, below 40 is an F.</p>
          <ul className="score-list">
            {roster.map((e) => (
              <li key={e.id}>
                <label htmlFor={`sc-${e.id}`}>{fullName(e.student.user)}</label>
                <input id={`sc-${e.id}`} className="input" type="number" inputMode="numeric" min={0} max={100} value={scores[e.id]} onChange={(ev) => setScores({ ...scores, [e.id]: ev.target.value })} />
              </li>
            ))}
          </ul>
          {error && <div className="form-error" role="alert">{error}</div>}
          <div className="form-actions">
            <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" onClick={save} disabled={busy}>{busy ? "Saving…" : "Save scores"}</button>
          </div>
        </>
      )}
    </Drawer>
  );
}
