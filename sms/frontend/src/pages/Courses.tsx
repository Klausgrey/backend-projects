import { useState } from "react";
import { api, fullName } from "../api";
import { Empty, ErrorLine, Loading, PageHead } from "../components/Bits";
import Drawer from "../components/Drawer";
import { Field, FormShell, Select } from "../components/Form";
import Icon from "../components/Icon";
import { useToast } from "../components/Toast";
import { DAYS, DAYS_SHORT, fmt12 } from "../lib/time";
import type { ClassSlot, Course, Department, Level } from "../types";
import { useData } from "../useData";

export default function Courses() {
  const courses = useData<Course[]>("/courses");
  const depts = useData<Department[]>("/department");
  const levels = useData<Level[]>("/level");
  const toast = useToast();
  const [adding, setAdding] = useState(() => new URLSearchParams(location.search).get("new") === "1");
  const [dept, setDept] = useState("");
  const [timing, setTiming] = useState<Course | null>(null);

  const rows = (courses.data ?? []).filter((c) => !dept || c.department_id === dept);
  const deptOpts = (depts.data ?? []).map((d) => ({ value: d.id, label: d.name }));
  const noSetup = depts.data?.length === 0 || levels.data?.length === 0;

  return (
    <>
      <PageHead
        title="Courses"
        intro="Each course belongs to one department and level, and has a fixed number of places per semester."
        action={<button className="btn btn-primary" disabled={noSetup} onClick={() => setAdding(true)}><Icon name="plus" size={18} />Add course</button>}
      />
      {noSetup && <p className="muted" style={{ marginBottom: 16 }}>Add at least one department and one level in School setup before creating courses.</p>}
      <div className="toolbar">
        <Select label="Department" options={deptOpts} placeholder="All departments" value={dept} onChange={(e) => setDept(e.target.value)} />
        <span className="count num">{rows.length} courses</span>
      </div>
      {courses.error && <ErrorLine message={courses.error} retry={courses.reload} />}
      {courses.loading && !courses.data ? <Loading /> : (
        <div className="table-wrap">
          {rows.length === 0 ? <Empty title="No courses here yet">Add a course to start enrolling students.</Empty> : (
            <table>
              <thead><tr><th>Course</th><th>Level</th><th>Taught by</th><th>Times</th><th className="num">Places taken</th></tr></thead>
              <tbody>
                {rows.map((c) => {
                  const taken = c._count?.enrollment ?? 0;
                  return (
                    <tr key={c.id}>
                      <td>{c.name}<span className="sub">{[c.code, c.department?.name, c.units ? `${c.units} units` : null].filter(Boolean).join(", ")}</span></td>
                      <td>{c.level?.name}</td>
                      <td>{c.course_teacher?.length ? c.course_teacher.map((ct) => fullName(ct.teacher.user)).join(", ") : <span className="muted">Unassigned</span>}</td>
                      <td>
                        <button className="link-btn" onClick={() => setTiming(c)}>
                          {c.schedule?.length ? c.schedule.map((s) => `${DAYS_SHORT[s.day]} ${fmt12(s.start)}`).join(", ") : "Add times"}
                        </button>
                      </td>
                      <td className="num">
                        {taken} / {c.capacity}
                        {taken >= c.capacity && <span className="sub">Full</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}
      {adding && (
        <Drawer title="Add a course" onClose={() => setAdding(false)}>
          <FormShell submitLabel="Add course" busyLabel="Adding…" onCancel={() => setAdding(false)}
            onSubmit={async (d) => {
              await api("/courses", { method: "POST", body: { ...d, capacity: Number(d.capacity), units: Number(d.units) } });
              toast(`${d.name} added`);
              setAdding(false);
              courses.reload();
            }}>
            <Field label="Course name" name="name" required placeholder="e.g. Introduction to Programming" />
            <div className="form-row">
              <Field label="Code" name="code" placeholder="e.g. CSC101" maxLength={12} />
              <Field label="Units" name="units" type="number" inputMode="numeric" min={1} max={6} required defaultValue={3} />
            </div>
            <Select label="Department" name="departmentId" required options={deptOpts} placeholder="Choose a department" />
            <Select label="Level" name="levelId" required options={(levels.data ?? []).map((l) => ({ value: l.id, label: l.name }))} placeholder="Choose a level" />
            <Field label="Places per semester" name="capacity" type="number" inputMode="numeric" min={1} required defaultValue={40} />
          </FormShell>
        </Drawer>
      )}
      {timing && <TimesDrawer course={timing} onClose={() => setTiming(null)} onChange={courses.reload} />}
    </>
  );
}

function TimesDrawer({ course, onClose, onChange }: { course: Course; onClose: () => void; onChange: () => void }) {
  const toast = useToast();
  const slots = useData<ClassSlot[]>(`/timetable?courseId=${course.id}`);
  async function remove(s: ClassSlot) {
    try {
      await api(`/timetable/${s.id}`, { method: "DELETE" });
      toast("Class removed from the timetable");
      slots.reload();
      onChange();
    } catch (e) {
      toast((e as Error).message, true);
    }
  }
  return (
    <Drawer title={`Times for ${course.name}`} onClose={onClose}>
      {!slots.data ? <Loading /> : slots.data.length === 0 ? <p className="muted">No classes on the timetable yet.</p> : (
        <ul className="slot-list">
          {slots.data.map((s) => (
            <li key={s.id}>
              <span><b>{DAYS[s.day]}</b> {fmt12(s.start)} to {fmt12(s.end)}, {s.room}</span>
              <button className="icon-btn" aria-label={`Remove ${DAYS[s.day]} ${fmt12(s.start)}`} onClick={() => remove(s)}><Icon name="trash" size={18} /></button>
            </li>
          ))}
        </ul>
      )}
      <h3 className="drawer-sub">Add a class</h3>
      <FormShell submitLabel="Add to timetable" busyLabel="Adding…"
        onSubmit={async (d) => {
          await api("/timetable", { method: "POST", body: { courseId: course.id, day: Number(d.day), start: d.start, end: d.end, room: d.room } });
          toast("Class added");
          slots.reload();
          onChange();
        }}>
        <Select label="Day" name="day" required options={[1, 2, 3, 4, 5].map((n) => ({ value: String(n), label: DAYS[n] }))} />
        <div className="form-row">
          <Field label="Starts" name="start" type="time" required defaultValue="09:00" step={900} />
          <Field label="Ends" name="end" type="time" required defaultValue="10:00" step={900} />
        </div>
        <Field label="Room" name="room" required placeholder="e.g. LT1" />
      </FormShell>
    </Drawer>
  );
}
