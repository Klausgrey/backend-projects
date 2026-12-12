import { useEffect, useMemo, useState } from "react";
import { api, currentSemester, date, fullName } from "../api";
import { EnrolTag, Empty, ErrorLine, Loading, PageHead } from "../components/Bits";
import Drawer from "../components/Drawer";
import { FormShell, Select } from "../components/Form";
import Icon from "../components/Icon";
import { useToast } from "../components/Toast";
import type { Course, Enrollment, EnrollmentStatus, Semester, Student } from "../types";
import { useData } from "../useData";

export const semesterLabel = (s: Semester) => `${s.session?.name ?? ""}, from ${date(s.resumption_date)}`;

export default function Enrolments() {
  const semesters = useData<Semester[]>("/semester");
  const courses = useData<Course[]>("/courses");
  const students = useData<Student[]>("/students");
  const toast = useToast();
  const [semester, setSemester] = useState("");
  const [course, setCourse] = useState("");
  const [adding, setAdding] = useState(() => new URLSearchParams(location.search).get("new") === "1");

  useEffect(() => {
    if (!semester && semesters.data?.length) {
      setSemester(currentSemester(semesters.data)!.id);
    }
  }, [semesters.data, semester]);

  const qs = new URLSearchParams({ ...(semester && { semesterId: semester }), ...(course && { courseId: course }) }).toString();
  const enrolments = useData<Enrollment[]>(semester ? `/enrollments?${qs}` : null);

  async function setStatus(e: Enrollment, status: EnrollmentStatus) {
    try {
      await api(`/enrollments/${e.id}`, { method: "PATCH", body: { status } });
      toast(`${fullName(e.student.user)} marked ${status.toLowerCase()} in ${e.course.name}`);
      enrolments.reload();
    } catch (err) {
      toast((err as Error).message, true);
    }
  }

  async function remove(e: Enrollment) {
    if (!confirm(`Remove ${fullName(e.student.user)} from ${e.course.name}? This deletes the record.`)) return;
    try {
      await api(`/enrollments/${e.id}`, { method: "DELETE" });
      toast("Enrolment removed");
      enrolments.reload();
    } catch (err) {
      toast((err as Error).message, true);
    }
  }

  const semOpts = (semesters.data ?? []).map((s) => ({ value: s.id, label: semesterLabel(s) }));

  return (
    <>
      <PageHead
        title="Enrolments"
        intro="Who is taking what, by semester. Students can enrol themselves; you can add, drop or complete anyone here."
        action={<button className="btn btn-primary" disabled={!semOpts.length} onClick={() => setAdding(true)}><Icon name="plus" size={18} />Enrol a student</button>}
      />
      {semesters.data?.length === 0 && <p className="muted">Create an academic session and a semester in School setup first.</p>}
      <div className="toolbar">
        <Select label="Semester" options={semOpts} value={semester} onChange={(e) => setSemester(e.target.value)} />
        <Select label="Course" options={(courses.data ?? []).map((c) => ({ value: c.id, label: c.name }))} placeholder="All courses" value={course} onChange={(e) => setCourse(e.target.value)} />
        <span className="count num">{enrolments.data?.length ?? 0} enrolments</span>
      </div>
      {enrolments.error && <ErrorLine message={enrolments.error} retry={enrolments.reload} />}
      {enrolments.loading && !enrolments.data ? (semester ? <Loading /> : null) : (
        <div className="table-wrap">
          {!enrolments.data?.length ? <Empty title="No one enrolled yet">Nobody is enrolled for this selection.</Empty> : (
            <table>
              <thead><tr><th>Student</th><th>Course</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr></thead>
              <tbody>
                {enrolments.data.map((e) => (
                  <tr key={e.id}>
                    <td>{fullName(e.student.user)}<span className="sub">{e.student.department?.name}, {e.student.level?.name}</span></td>
                    <td>{e.course.name}</td>
                    <td><EnrolTag status={e.status} /></td>
                    <td className="row-actions">
                      {e.status === "ENROLLED" ? (
                        <>
                          <button className="btn btn-ghost btn-sm" onClick={() => setStatus(e, "COMPLETED")}>Mark completed</button>
                          <button className="btn btn-ghost btn-sm" onClick={() => setStatus(e, "DROPPED")}>Drop</button>
                        </>
                      ) : (
                        <button className="btn btn-ghost btn-sm" onClick={() => setStatus(e, "ENROLLED")}>Re-enrol</button>
                      )}
                      <button className="btn btn-danger btn-sm" onClick={() => remove(e)}>Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
      {adding && (
        <EnrolForm
          students={students.data ?? []}
          courses={courses.data ?? []}
          semOpts={semOpts}
          defaultSemester={semester}
          onClose={() => setAdding(false)}
          onDone={() => { setAdding(false); enrolments.reload(); courses.reload(); }}
        />
      )}
    </>
  );
}

function EnrolForm({ students, courses, semOpts, defaultSemester, onClose, onDone }: {
  students: Student[]; courses: Course[]; semOpts: { value: string; label: string }[];
  defaultSemester: string; onClose: () => void; onDone: () => void;
}) {
  const toast = useToast();
  const [studentId, setStudentId] = useState("");
  const student = students.find((s) => s.id === studentId);
  const offered = useMemo(
    () => courses.filter((c) => student && c.department_id === student.department_id && c.level_id === student.level_id),
    [courses, student],
  );
  return (
    <Drawer title="Enrol a student" onClose={onClose}>
      <FormShell submitLabel="Enrol" busyLabel="Enrolling…" onCancel={onClose}
        onSubmit={async (d) => {
          await api("/enrollments", { method: "POST", body: d });
          toast(`${student ? fullName(student.user) : "Student"} enrolled`);
          onDone();
        }}>
        <Select label="Student" name="studentId" required placeholder="Choose a student" value={studentId} onChange={(e) => setStudentId(e.target.value)}
          options={students.filter((s) => s.user.isActive).map((s) => ({ value: s.id, label: `${fullName(s.user)} (${s.department.name}, ${s.level.name})` }))} />
        <Select label="Course" name="courseId" required disabled={!student}
          placeholder={!student ? "Choose a student first" : offered.length ? "Choose a course" : "No courses for this department and level"}
          options={offered.map((c) => ({ value: c.id, label: `${c.name} (${c._count?.enrollment ?? 0}/${c.capacity} taken)` }))} />
        <Select label="Semester" name="semesterId" required options={semOpts} defaultValue={defaultSemester} />
      </FormShell>
    </Drawer>
  );
}
