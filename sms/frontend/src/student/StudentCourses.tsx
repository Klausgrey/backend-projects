import { useEffect, useMemo, useState } from "react";
import { api, currentSemester, fullName } from "../api";
import Icon from "../components/Icon";
import { useToast } from "../components/Toast";
import { DAYS_SHORT, fmt12 } from "../lib/time";
import { css } from "../shared/Widgets";
import { initials, tintOf } from "../shared/tint";
import type { Course, Enrollment, Semester } from "../types";
import { useData } from "../useData";
import { CountUp } from "./useCountUp";

export default function StudentCourses() {
  const toast = useToast();
  const mine = useData<Enrollment[]>("/me/enrollments");
  const offered = useData<Course[]>("/me/available-courses");
  const semesters = useData<Semester[]>("/semester");
  const [semester, setSemester] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  useEffect(() => {
    if (!semester && semesters.data?.length) setSemester(currentSemester(semesters.data)!.id);
  }, [semesters.data, semester]);

  const sems = useMemo(() => [...(semesters.data ?? [])].sort((a, b) => +new Date(a.resumption_date) - +new Date(b.resumption_date)), [semesters.data]);
  const courses = offered.data ?? [];
  const thisTerm = (mine.data ?? []).filter((e) => e.semester_id === semester && e.status !== "DROPPED");
  const taken = new Set(thisTerm.map((e) => e.course_id));
  const units = courses.filter((c) => taken.has(c.id)).reduce((n, c) => n + (c.units ?? 3), 0);

  async function enrol(c: Course) {
    setBusy(c.id);
    try {
      await api("/me/enrollments", { method: "POST", body: { courseId: c.id, semesterId: semester } });
      toast(`You’re registered for ${c.name}`);
      await Promise.all([mine.reload(), offered.reload()]);
    } catch (e) {
      toast((e as Error).message, true);
    } finally {
      setBusy(null);
    }
  }

  if (mine.error || offered.error) return <div className="stu-empty"><b>Couldn’t load courses</b>{mine.error || offered.error}</div>;
  if (!mine.data || !offered.data) return <div className="wide-page"><div className="skeleton" /><div className="skeleton" /></div>;

  return (
    <div className="wide-page">
      <div className="mid-head">
        <div>
          <h2>Course registration</h2>
          <p className="muted-p">Courses offered to your department and level. You’re registered for <b><CountUp to={taken.size} /></b> course{taken.size === 1 ? "" : "s"}, <b><CountUp to={units} /></b> units.</p>
        </div>
        <select className="select-pill" aria-label="Semester" value={semester} onChange={(e) => setSemester(e.target.value)}>
          {sems.map((s) => <option key={s.id} value={s.id}>{s.session?.name}, from {new Date(s.resumption_date).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</option>)}
        </select>
      </div>
      {courses.length === 0 ? <div className="card stu-empty"><b>No courses offered yet</b>The school hasn’t set up courses for your level.</div> : (
        <div className="course-grid">
          {courses.map((c, i) => {
            const n = c._count?.enrollment ?? 0;
            const left = c.capacity - n;
            const isMine = taken.has(c.id);
            return (
              <article key={c.id} className={`card ccard rise lift${isMine ? " mine" : ""}`} style={css({ "--i": i })}>
                <div className="ccard-top">
                  <span className="dot big-dot" style={tintOf(c.id)}>{initials(c.name)}</span>
                  <span className="units">{c.units ?? 3} units</span>
                </div>
                <h3>{c.name}</h3>
                <p className="muted-p">{c.code}{c.course_teacher?.length ? `, ${c.course_teacher.map((ct) => fullName(ct.teacher.user)).join(", ")}` : ""}</p>
                {c.schedule?.length ? (
                  <ul className="slots-mini">
                    {c.schedule.map((s) => <li key={s.id}><b>{DAYS_SHORT[s.day]}</b> {fmt12(s.start)}–{fmt12(s.end)}, {s.room}</li>)}
                  </ul>
                ) : <p className="muted-p">Times to be confirmed</p>}
                <div className="cap"><span style={{ width: `${Math.min(100, (n / c.capacity) * 100)}%` }} /></div>
                <div className="ccard-foot">
                  <small>{left > 0 ? `${left} of ${c.capacity} places left` : "Full"}</small>
                  {isMine ? <span className="state-pill ok"><Icon name="check" size={14} /> Registered</span> : (
                    <button className="btn-enrol" disabled={left <= 0 || busy === c.id || !semester} onClick={() => enrol(c)}>
                      {busy === c.id ? "Registering…" : left <= 0 ? "Full" : "Register"}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
