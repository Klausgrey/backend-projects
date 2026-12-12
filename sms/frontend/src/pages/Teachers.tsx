import { useState } from "react";
import { api, fullName } from "../api";
import { InactiveNote, Empty, ErrorLine, Loading, PageHead } from "../components/Bits";
import Drawer from "../components/Drawer";
import { Field, FormShell, Select } from "../components/Form";
import Icon from "../components/Icon";
import { useToast } from "../components/Toast";
import type { Course, Teacher } from "../types";
import { useData } from "../useData";

export default function Teachers() {
  const teachers = useData<Teacher[]>("/teachers");
  const courses = useData<Course[]>("/courses");
  const toast = useToast();
  const [adding, setAdding] = useState(() => new URLSearchParams(location.search).get("new") === "1");
  const [assigning, setAssigning] = useState<Teacher | null>(null);

  async function toggle(t: Teacher) {
    try {
      await api(`/users/${t.user.id}/status`, { method: "PATCH", body: { isActive: !t.user.isActive } });
      toast(`${fullName(t.user)} ${t.user.isActive ? "deactivated" : "reactivated"}`);
      teachers.reload();
    } catch (e) {
      toast((e as Error).message, true);
    }
  }

  async function unassign(linkId: string, course: string) {
    try {
      await api(`/course-teacher/${linkId}`, { method: "DELETE" });
      toast(`Removed from ${course}`);
      teachers.reload();
    } catch (e) {
      toast((e as Error).message, true);
    }
  }

  return (
    <>
      <PageHead
        title="Teachers"
        intro="Staff who can sign in and see their class lists. Assign each teacher to the courses they take."
        action={<button className="btn btn-primary" onClick={() => setAdding(true)}><Icon name="plus" size={18} />Add teacher</button>}
      />
      {teachers.error && <ErrorLine message={teachers.error} retry={teachers.reload} />}
      {teachers.loading && !teachers.data ? <Loading /> : (
        <div className="table-wrap">
          {!teachers.data?.length ? (
            <Empty title="No teachers yet">Add a teacher, then assign them to courses.</Empty>
          ) : (
            <table>
              <thead><tr><th>Name</th><th>Courses</th><th><span className="sr-only">Actions</span></th></tr></thead>
              <tbody>
                {teachers.data.map((t) => (
                  <tr key={t.id}>
                    <td>{fullName(t.user)}<InactiveNote active={t.user.isActive} /><span className="sub">{t.user.email}</span></td>
                    <td>
                      {t.courseteacher.length === 0 ? <span className="muted">None yet</span> : (
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                          {t.courseteacher.map((ct) => (
                            <span key={ct.id} className="chip">
                              {ct.course.name}
                              <button
                                className="icon-btn"
                                style={{ width: 28, height: 28 }}
                                aria-label={`Remove ${fullName(t.user)} from ${ct.course.name}`}
                                onClick={() => unassign(ct.id, ct.course.name)}
                              ><Icon name="x" size={14} /></button>
                            </span>
                          ))}
                        </div>
                      )}
                    </td>
                    <td className="row-actions">
                      <button className="btn btn-secondary btn-sm" onClick={() => setAssigning(t)}>Assign course</button>
                      <button className="btn btn-ghost btn-sm" onClick={() => toggle(t)}>{t.user.isActive ? "Deactivate" : "Reactivate"}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {adding && (
        <Drawer title="Add a teacher" onClose={() => setAdding(false)}>
          <FormShell submitLabel="Add teacher" busyLabel="Adding…" onCancel={() => setAdding(false)}
            onSubmit={async (d) => {
              await api("/teacher", { method: "POST", body: d });
              toast(`${d.firstName} ${d.lastName} added`);
              setAdding(false);
              teachers.reload();
            }}>
            <div className="form-row">
              <Field label="First name" name="firstName" required autoComplete="off" />
              <Field label="Last name" name="lastName" required autoComplete="off" />
            </div>
            <Field label="Email" name="email" type="email" required autoComplete="off" />
            <Field label="Starting password" name="password" type="text" required minLength={8} hint="At least 8 characters." autoComplete="new-password" />
            <Field label="Short bio" name="bio" hint="Optional. What they teach." />
          </FormShell>
        </Drawer>
      )}

      {assigning && (
        <Drawer title={`Assign ${assigning.user.firstName} to a course`} onClose={() => setAssigning(null)}>
          <FormShell submitLabel="Assign" busyLabel="Assigning…" onCancel={() => setAssigning(null)}
            onSubmit={async (d) => {
              await api("/course-teacher", { method: "POST", body: { teacherId: assigning.id, courseId: d.courseId } });
              toast(`${assigning.user.firstName} now teaches this course`);
              setAssigning(null);
              teachers.reload();
            }}>
            <Select label="Course" name="courseId" required placeholder="Choose a course"
              options={(courses.data ?? [])
                .filter((c) => !assigning.courseteacher.some((ct) => ct.course.id === c.id))
                .map((c) => ({ value: c.id, label: `${c.name} (${c.level?.name})` }))} />
          </FormShell>
        </Drawer>
      )}
    </>
  );
}
