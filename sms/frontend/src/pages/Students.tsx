import { useMemo, useState } from "react";
import { api, fullName } from "../api";
import { InactiveNote, Empty, ErrorLine, Loading, PageHead } from "../components/Bits";
import Drawer from "../components/Drawer";
import { Field, FormShell, Select } from "../components/Form";
import Icon from "../components/Icon";
import { useToast } from "../components/Toast";
import type { Department, Level, Student } from "../types";
import { useData } from "../useData";

export default function Students() {
  const students = useData<Student[]>("/students");
  const depts = useData<Department[]>("/department");
  const levels = useData<Level[]>("/level");
  const toast = useToast();
  const [adding, setAdding] = useState(() => new URLSearchParams(location.search).get("new") === "1");
  const [q, setQ] = useState(() => new URLSearchParams(location.search).get("q") ?? "");
  const [dept, setDept] = useState("");
  const [level, setLevel] = useState("");

  const rows = useMemo(() => {
    const term = q.trim().toLowerCase();
    return (students.data ?? []).filter(
      (s) =>
        (!dept || s.department_id === dept) &&
        (!level || s.level_id === level) &&
        (!term || `${s.user.firstName} ${s.user.lastName} ${s.user.email}`.toLowerCase().includes(term)),
    );
  }, [students.data, q, dept, level]);

  const deptOpts = (depts.data ?? []).map((d) => ({ value: d.id, label: d.name }));
  const levelOpts = (levels.data ?? []).map((l) => ({ value: l.id, label: l.name }));

  async function toggle(s: Student) {
    try {
      await api(`/users/${s.user.id}/status`, { method: "PATCH", body: { isActive: !s.user.isActive } });
      toast(`${fullName(s.user)} ${s.user.isActive ? "can no longer sign in" : "can sign in again"}`);
      students.reload();
    } catch (e) {
      toast((e as Error).message, true);
    }
  }

  return (
    <>
      <PageHead
        title="Students"
        intro="Everyone on the register. A student’s department and level decide which courses they can take."
        action={<button className="btn btn-primary" onClick={() => setAdding(true)}><Icon name="plus" size={18} />Add student</button>}
      />
      <div className="toolbar">
        <Field label="Search" type="search" placeholder="Name or email" value={q} onChange={(e) => setQ(e.target.value)} />
        <Select label="Department" options={deptOpts} placeholder="All departments" value={dept} onChange={(e) => setDept(e.target.value)} />
        <Select label="Level" options={levelOpts} placeholder="All levels" value={level} onChange={(e) => setLevel(e.target.value)} />
        <span className="count num">{rows.length} of {students.data?.length ?? 0}</span>
      </div>
      {students.error && <ErrorLine message={students.error} retry={students.reload} />}
      {students.loading && !students.data ? <Loading /> : (
        <div className="table-wrap">
          {rows.length === 0 ? (
            <Empty title={students.data?.length ? "No students match" : "No students yet"}>
              {students.data?.length ? "Try a different name or clear the filters." : "Add the first student to start enrolling."}
            </Empty>
          ) : (
            <table>
              <thead>
                <tr><th>Name</th><th>Department</th><th>Level</th><th className="num">Courses</th><th><span className="sr-only">Actions</span></th></tr>
              </thead>
              <tbody>
                {rows.map((s) => (
                  <tr key={s.id}>
                    <td>{fullName(s.user)}<InactiveNote active={s.user.isActive} /><span className="sub">{s.user.email}</span></td>
                    <td>{s.department.name}</td>
                    <td>{s.level.name}</td>
                    <td className="num">{s._count?.enrollment ?? 0}</td>
                    <td className="row-actions">
                      <button className="btn btn-ghost btn-sm" onClick={() => toggle(s)}>
                        {s.user.isActive ? "Deactivate" : "Reactivate"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {adding && (
        <Drawer title="Add a student" onClose={() => setAdding(false)}>
          <FormShell
            submitLabel="Add student"
            busyLabel="Adding…"
            onCancel={() => setAdding(false)}
            onSubmit={async (d) => {
              await api("/students", { method: "POST", body: d });
              toast(`${d.firstName} ${d.lastName} added`);
              setAdding(false);
              students.reload();
            }}
          >
            <div className="form-row">
              <Field label="First name" name="firstName" required autoComplete="off" />
              <Field label="Last name" name="lastName" required autoComplete="off" />
            </div>
            <Field label="Email" name="email" type="email" required autoComplete="off" />
            <Field label="Starting password" name="password" type="text" required minLength={8} hint="At least 8 characters. Share it with the student privately." autoComplete="new-password" />
            <Select label="Department" name="department_id" required options={deptOpts} placeholder="Choose a department" />
            <Select label="Level" name="level_id" required options={levelOpts} placeholder="Choose a level" />
          </FormShell>
        </Drawer>
      )}
    </>
  );
}
