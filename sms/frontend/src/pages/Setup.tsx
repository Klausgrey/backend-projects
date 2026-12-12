import { api, date } from "../api";
import { Empty, ErrorLine, PageHead } from "../components/Bits";
import { Field, FormShell, Select } from "../components/Form";
import { useToast } from "../components/Toast";
import type { Department, Level, Session } from "../types";
import { useData } from "../useData";

export default function Setup() {
  const depts = useData<Department[]>("/department");
  const levels = useData<Level[]>("/level");
  const sessions = useData<Session[]>("/academicsession");
  const toast = useToast();

  return (
    <>
      <PageHead title="School setup" intro="The building blocks everything else hangs off. Set these up once at the start of a year." />

      <div className="split">
        <section>
          <h2 style={{ fontSize: "var(--t-lg)", marginBottom: 12 }}>Departments</h2>
          {depts.error && <ErrorLine message={depts.error} retry={depts.reload} />}
          <NamedTable rows={depts.data ?? []} empty="No departments yet" />
          <div style={{ marginTop: 16 }}>
            <FormShell submitLabel="Add department" busyLabel="Adding…"
              onSubmit={async (d) => { await api("/department", { method: "POST", body: d }); toast(`${d.name} added`); depts.reload(); }}>
              <Field label="New department" name="name" required placeholder="e.g. Chemistry" hint="Full name, not a short form. Saved in title case." />
            </FormShell>
          </div>
        </section>
        <section>
          <h2 style={{ fontSize: "var(--t-lg)", marginBottom: 12 }}>Levels</h2>
          {levels.error && <ErrorLine message={levels.error} retry={levels.reload} />}
          <NamedTable rows={levels.data ?? []} empty="No levels yet" />
          <div style={{ marginTop: 16 }}>
            <FormShell submitLabel="Add level" busyLabel="Adding…"
              onSubmit={async (d) => { await api("/level", { method: "POST", body: d }); toast(`${d.name} added`); levels.reload(); }}>
              <Field label="New level" name="name" required placeholder="e.g. 400 Level" hint="100, 100l or 100lv are all saved as 100 Level." />
            </FormShell>
          </div>
        </section>
      </div>

      <section className="section">
        <h2>Academic sessions and semesters</h2>
        {sessions.error && <ErrorLine message={sessions.error} retry={sessions.reload} />}
        <div className="table-wrap">
          {!sessions.data?.length ? <Empty title="No sessions yet">Add a session such as 2026/2027, then its semesters.</Empty> : (
            <table>
              <thead><tr><th>Session</th><th>Semesters resume</th></tr></thead>
              <tbody>
                {sessions.data.map((s) => (
                  <tr key={s.id}>
                    <td>{s.name}</td>
                    <td>{s.semester?.length ? s.semester.map((x) => date(x.resumption_date)).join(", then ") : <span className="muted">No semesters yet</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        <div className="split" style={{ marginTop: 24 }}>
          <FormShell submitLabel="Add session" busyLabel="Adding…"
            onSubmit={async (d) => { await api("/academicSession", { method: "POST", body: d }); toast(`Session ${d.name} added`); sessions.reload(); }}>
            <Field label="New session" name="name" required placeholder="2027/2028" pattern="\d{4}/\d{4}" hint="Written as start year / end year." />
          </FormShell>
          <FormShell submitLabel="Add semester" busyLabel="Adding…"
            onSubmit={async (d) => { await api("/semester", { method: "POST", body: d }); toast("Semester added"); sessions.reload(); }}>
            <Select label="Session" name="sessionId" required placeholder="Choose a session" options={(sessions.data ?? []).map((s) => ({ value: s.id, label: s.name }))} />
            <Field label="Resumption date" name="resumptionDate" type="date" required />
          </FormShell>
        </div>
      </section>
    </>
  );
}

function NamedTable({ rows, empty }: { rows: (Department | Level)[]; empty: string }) {
  return (
    <div className="table-wrap">
      {rows.length === 0 ? <Empty title={empty} /> : (
        <table>
          <thead><tr><th>Name</th><th className="num">Students</th><th className="num">Courses</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}><td>{r.name}</td><td className="num">{r._count?.student ?? 0}</td><td className="num">{r._count?.courses ?? 0}</td></tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
