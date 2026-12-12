import { Loading } from "../components/Bits";
import { css } from "../shared/Widgets";
import type { Results } from "../types";
import { useData } from "../useData";
import { CountUp } from "./useCountUp";

const gradeTone: Record<string, string> = { A: "ok", B: "ok", C: "part", D: "part", E: "part", F: "no" };

export default function StudentResults() {
  const r = useData<Results>("/me/results");
  if (r.error) return <div className="stu-empty"><b>Couldn’t load results</b>{r.error}</div>;
  if (!r.data) return <Loading />;
  const graded = r.data.semesters.filter((s) => s.gpa != null);
  return (
    <div className="wide-page">
      <div className="fee-hero">
        <section className="card owe rise" style={css({ "--i": 0 })}>
          <small>Cumulative GPA</small>
          <div className="amt">{r.data.cgpa != null ? <CountUp to={Math.round(r.data.cgpa * 100)} format={(n) => (n / 100).toFixed(2)} /> : "—"}<span className="of"> / 5.00</span></div>
          <div className="bar-o" role="img" aria-label={`CGPA ${r.data.cgpa ?? 0} of 5`}><span style={{ width: `${((r.data.cgpa ?? 0) / 5) * 100}%` }} /></div>
          <p style={{ color: "var(--frame-muted)", margin: "12px 0 0" }}>{r.data.unitsPassed} units passed across {graded.length} graded semester{graded.length === 1 ? "" : "s"}</p>
        </section>
        <section className="card rise gpa-trend" style={css({ "--i": 1 })}>
          <h2>GPA by semester</h2>
          {graded.length === 0 ? <p className="muted-p">Your GPA appears once a semester’s scores are in.</p> : (
            <div className="trend">
              {graded.map((s, i) => (
                <div key={s.semester.id} className="trend-bar">
                  <span className="fill" style={css({ height: `${(s.gpa! / 5) * 100}%`, "--i": i })}><b>{s.gpa!.toFixed(2)}</b></span>
                  <small>{s.semester.session?.name}</small>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
      {[...r.data.semesters].reverse().map((s, i) => (
        <section key={s.semester.id} className="card rise" style={css({ "--i": i + 2 })}>
          <div className="card-head">
            <h2>{s.semester.session?.name}, from {new Date(s.semester.resumption_date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</h2>
            <span className="state-pill part">{s.gpa != null ? `GPA ${s.gpa.toFixed(2)}` : "Scores pending"}</span>
          </div>
          <div className="table-wrap" style={{ animation: "none" }}>
            <table>
              <thead><tr><th>Code</th><th>Course</th><th className="num">Units</th><th className="num">Score</th><th>Grade</th></tr></thead>
              <tbody>
                {s.courses.map((c) => (
                  <tr key={c.id}>
                    <td>{c.code ?? "—"}</td>
                    <td>{c.name}</td>
                    <td className="num">{c.units}</td>
                    <td className="num">{c.score ?? "—"}</td>
                    <td>{c.grade ? <span className={`state-pill ${gradeTone[c.grade]}`}>{c.grade}</span> : <span className="muted">Pending</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
}
