import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { currentSemester, fullName } from "../api";
import { useAuth } from "../auth";
import Icon from "../components/Icon";
import { DAYS, fmt12, greeting, nextClass, todayIndex } from "../lib/time";
import { css, DayClasses, DueList, NoticeList, SectionHead, WeekStrip } from "../shared/Widgets";
import { initials, tintOf } from "../shared/tint";
import type { Assignment, ClassSlot, Course, Enrollment, Notice, Results, Semester } from "../types";
import { useData } from "../useData";
import { BookArt, CapArt, Swirl } from "./Art";
import { CountUp } from "./useCountUp";

export default function StudentDashboard() {
  const { user } = useAuth();
  const me = useData<{ profile: { department: { name: string }; level: { name: string } } | null }>("/me");
  const mine = useData<Enrollment[]>("/me/enrollments");
  const offered = useData<Course[]>("/me/available-courses");
  const semesters = useData<Semester[]>("/semester");
  const results = useData<Results>("/me/results");
  const notices = useData<Notice[]>("/announcements");
  const [semester, setSemester] = useState("");
  const [day, setDay] = useState(todayIndex() || 1);
  const [showGpa, setShowGpa] = useState(() => localStorage.getItem("rollbook.hideGpa") !== "1");

  useEffect(() => {
    if (!semester && semesters.data?.length) setSemester(currentSemester(semesters.data)!.id);
  }, [semesters.data, semester]);
  const slots = useData<ClassSlot[]>(semester ? `/me/timetable?semesterId=${semester}` : null);
  const work = useData<Assignment[]>(semester ? `/me/assignments?semesterId=${semester}` : null);

  const sems = useMemo(() => [...(semesters.data ?? [])].sort((a, b) => +new Date(a.resumption_date) - +new Date(b.resumption_date)), [semesters.data]);
  const thisTerm = (mine.data ?? []).filter((e) => e.semester_id === semester && e.status !== "DROPPED");
  const takenIds = new Set(thisTerm.map((e) => e.course_id));
  const courses = offered.data ?? [];
  const open = courses.filter((c) => !takenIds.has(c.id));
  const units = thisTerm.reduce((n, e) => n + (courses.find((c) => c.id === e.course_id)?.units ?? 3), 0);
  const nxt = nextClass(slots.data ?? []);
  const next = sems.find((s) => +new Date(s.resumption_date) > Date.now());
  const dueSoon = (work.data ?? []).filter((a) => { const d = (+new Date(a.due_at) - Date.now()) / 86400000; return d > -2 && d < 7; }).length;
  const teachers = useMemo(() => {
    const m = new Map<string, { name: string; courses: string[] }>();
    courses.filter((c) => takenIds.has(c.id)).forEach((c) => c.course_teacher?.forEach((ct) => {
      const t = m.get(ct.teacher.id) ?? { name: fullName(ct.teacher.user), courses: [] };
      t.courses.push(c.code ?? c.name);
      m.set(ct.teacher.id, t);
    }));
    return [...m.values()];
  }, [courses, takenIds]);
  const cgpa = results.data?.cgpa;
  const lastGpa = [...(results.data?.semesters ?? [])].reverse().find((s) => s.gpa != null)?.gpa;

  const err = mine.error || offered.error || semesters.error;
  if (err) return <div className="stu-empty"><b>Couldn’t load your dashboard</b>{err}</div>;
  if (!mine.data || !offered.data || !semesters.data) {
    return <div className="stu-grid">{[0, 1, 2].map((i) => <div key={i} className="stu-col"><div className="skeleton" /><div className="skeleton" style={{ minHeight: 260 }} /></div>)}</div>;
  }

  return (
    <div className="stu-grid">
      {/* ---------- left ---------- */}
      <div className="stu-col">
        <section className="card hero rise lift" style={css({ "--i": 0 })}>
          <CapArt className="hero-art" />
          <div>
            <p className="hero-kick">{greeting()}, {user?.firstName}</p>
            {nxt ? (
              <>
                <h1>{nxt.live ? "In class now" : nxt.today ? "Next class today" : `Next class ${DAYS[nxt.slot.day]}`}</h1>
                <p><mark>{nxt.slot.course?.name}</mark> at {fmt12(nxt.slot.start)} in {nxt.slot.room}.</p>
              </>
            ) : (
              <>
                <h1>No classes yet</h1>
                <p>Register for courses to fill your <mark>timetable</mark>.</p>
              </>
            )}
          </div>
          <Link className="go" to="/timetable" aria-label="Open your timetable"><Icon name="chevron" size={22} /></Link>
        </section>

        <div className="stats2">
          <div className="stat o rise lift" style={css({ "--i": 1 })}>
            <div className="top"><span className="badge"><Icon name="book" size={18} /></span>Courses</div>
            <div className="big"><CountUp to={thisTerm.length} /></div>
          </div>
          <div className="stat p rise lift" style={css({ "--i": 2 })}>
            <div className="top"><span className="badge"><Icon name="clock" size={18} /></span>Units</div>
            <div className="big"><CountUp to={units} /></div>
          </div>
        </div>

        {thisTerm.length > 0 && (
          <div className="chips rise" style={css({ "--i": 3 })}>
            {thisTerm.map((e) => (
              <span className="chip-s" key={e.id}><i style={tintOf(e.course_id)}>{initials(e.course.name)}</i>{e.course.code ?? e.course.name}</span>
            ))}
          </div>
        )}

        <section className="card feature rise lift" style={css({ "--i": 4 })}>
          <Swirl className="swirl" />
          <div className="row" style={{ marginTop: 0, alignItems: "flex-start" }}>
            <div>
              <div className="kicker">Your CGPA</div>
              <div className="gpa-big">{showGpa ? (cgpa != null ? <CountUp to={Math.round(cgpa * 100)} format={(n) => (n / 100).toFixed(2)} /> : "—") : "•.••"}<small>/ 5.00</small></div>
              <div className="who">{showGpa && lastGpa != null ? `Last semester GPA ${lastGpa.toFixed(2)}, ${results.data?.unitsPassed ?? 0} units passed` : showGpa ? "No graded semesters yet" : "Hidden"}</div>
            </div>
            <button className="stu-round small" onClick={() => { localStorage.setItem("rollbook.hideGpa", showGpa ? "1" : "0"); setShowGpa(!showGpa); }}
              aria-label={showGpa ? "Hide CGPA" : "Show CGPA"} aria-pressed={!showGpa}>
              <Icon name={showGpa ? "eye" : "eyeoff"} size={18} />
            </button>
          </div>
          <div className="row">
            <span className="who">Results for every semester</span>
            <span className="ring" style={css({ "--p": cgpa != null && showGpa ? Math.round((cgpa / 5) * 100) : 0 })}>
              <Link className="go light" to="/results" aria-label="See your results"><Icon name="chevron" size={22} /></Link>
            </span>
          </div>
        </section>
      </div>

      {/* ---------- middle ---------- */}
      <div className="stu-col mid rise" style={css({ "--i": 1 })}>
        <div className="mid-head">
          <div>
            <h2>{day === todayIndex() ? "Today" : DAYS[day]}</h2>
            <p className="muted-p">{new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</p>
          </div>
          <select className="select-pill" aria-label="Semester" value={semester} onChange={(e) => setSemester(e.target.value)}>
            {sems.map((s) => <option key={s.id} value={s.id}>{s.session?.name}, from {new Date(s.resumption_date).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</option>)}
          </select>
        </div>
        <WeekStrip slots={slots.data ?? []} day={day} onDay={setDay} />
        {!slots.data ? <div className="skeleton" style={{ minHeight: 120 }} /> : <DayClasses slots={slots.data} day={day} />}

        <div className="chart due-card">
          <div className="chart-top">
            <span className="chart-ico"><Icon name="enrol" size={20} /></span>
            <span className="due-count"><b><CountUp to={dueSoon} /></b> due this week</span>
          </div>
          <h3 className="sub-h" style={{ margin: "14px 0 10px", color: "var(--orange-deep)" }}>Coursework</h3>
          {!work.data ? <div className="skeleton" style={{ minHeight: 100, background: "rgb(255 255 255 / .3)" }} /> : <DueList items={work.data} />}
        </div>
      </div>

      {/* ---------- right ---------- */}
      <div className="stu-col right">
        <section className="card rise lift" style={css({ "--i": 2 })}>
          <SectionHead title="Notices" />
          {!notices.data ? <div className="skeleton" style={{ minHeight: 120 }} /> : <NoticeList notices={notices.data} />}
        </section>

        <section className={`card reg rise lift${open.length ? " has-open" : ""}`} style={css({ "--i": 3 })}>
          <div className="reg-ico"><Icon name="plus" size={20} /></div>
          <div>
            <b>{open.length ? `${open.length} course${open.length === 1 ? "" : "s"} open to you` : "Registration complete"}</b>
            <small>{me.data?.profile ? `${me.data.profile.department.name}, ${me.data.profile.level.name}` : "Your department and level"}</small>
          </div>
          <Link className="btn-enrol" to="/courses">{open.length ? "Register" : "View"}</Link>
        </section>

        {next && (
          <section className="card promo rise lift" style={css({ "--i": 4 })}>
            <BookArt />
            <b>Next semester starts {new Date(next.resumption_date).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</b>
            <small>Registration opens two weeks before</small>
          </section>
        )}

        {teachers.length > 0 && (
          <section className="card rise lift" style={css({ "--i": 5 })}>
            <SectionHead title="Who teaches you" />
            <div className="people">
              {teachers.map((t) => (
                <div className="person" key={t.name}>
                  <span className="face" style={tintOf(t.name)}>{initials(t.name)}</span>
                  <div>{t.name}<small>{t.courses.join(", ")}</small></div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
