import { useEffect, useMemo, useState } from "react";
import { api, currentSemester, fullName, money } from "../api";
import { Empty, ErrorLine, FeeTag, Loading, PageHead } from "../components/Bits";
import Drawer from "../components/Drawer";
import { Field, FormShell, Select } from "../components/Form";
import Icon from "../components/Icon";
import { useToast } from "../components/Toast";
import type { Invoice, Semester, Student } from "../types";
import { useData } from "../useData";
import { semesterLabel } from "./Enrolments";

export const paidOf = (inv: Invoice) => (inv.payment[0]?.status === "DENIED" ? 0 : inv.payment[0]?.amount_paid ?? 0);

export default function Fees() {
  const semesters = useData<Semester[]>("/semester");
  const students = useData<Student[]>("/students");
  const toast = useToast();
  const [semester, setSemester] = useState("");
  const [show, setShow] = useState<"all" | "open">("all");
  const [billing, setBilling] = useState(() => new URLSearchParams(location.search).get("new") === "1");
  const [paying, setPaying] = useState<Invoice | null>(null);
  const invoices = useData<Invoice[]>(`/invoices${semester ? `?semesterId=${semester}` : ""}`);

  useEffect(() => {
    if (!semester && semesters.data?.length) setSemester(currentSemester(semesters.data)!.id);
  }, [semesters.data, semester]);

  const rows = useMemo(
    () => (invoices.data ?? []).filter((i) => show === "all" || paidOf(i) < i.amount)
      .sort((a, b) => a.student.user.lastName.localeCompare(b.student.user.lastName)),
    [invoices.data, show],
  );
  const billed = rows.reduce((n, i) => n + i.amount, 0);
  const paid = rows.reduce((n, i) => n + paidOf(i), 0);
  const unbilled = (students.data ?? []).filter((s) => !(invoices.data ?? []).some((i) => i.student_id === s.id));
  const semOpts = (semesters.data ?? []).map((s) => ({ value: s.id, label: semesterLabel(s) }));

  return (
    <>
      <PageHead
        title="Fees"
        intro="One invoice per student per semester. Record what has been paid against it; part payments stay open."
        action={<button className="btn btn-primary" disabled={!semOpts.length} onClick={() => setBilling(true)}><Icon name="plus" size={18} />Bill students</button>}
      />
      <div className="toolbar">
        <Select label="Semester" options={semOpts} value={semester} onChange={(e) => setSemester(e.target.value)} />
        <Select label="Show" value={show} onChange={(e) => setShow(e.target.value as "all" | "open")}
          options={[{ value: "all", label: "All invoices" }, { value: "open", label: "Only unpaid or part paid" }]} />
        <span className="count num">{money(paid)} of {money(billed)} received</span>
      </div>
      {invoices.error && <ErrorLine message={invoices.error} retry={invoices.reload} />}
      {invoices.loading && !invoices.data ? <Loading /> : (
        <div className="table-wrap">
          {rows.length === 0 ? <Empty title={show === "open" ? "Nothing outstanding" : "No invoices for this semester"}>
            {show === "open" ? "Every invoice here is paid in full." : "Use Bill students to raise invoices."}
          </Empty> : (
            <table>
              <thead><tr><th>Student</th><th className="num">Billed</th><th className="num">Paid</th><th className="num hide-sm">Balance</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr></thead>
              <tbody>
                {rows.map((i) => (
                  <tr key={i.id}>
                    <td>{fullName(i.student.user)}<span className="sub">{i.student.user.email}</span></td>
                    <td className="num">{money(i.amount)}</td>
                    <td className="num">{money(paidOf(i))}</td>
                    <td className="num hide-sm">{money(i.amount - paidOf(i))}</td>
                    <td><FeeTag status={i.payment[0]?.status ?? "UNPAID"} /></td>
                    <td className="row-actions"><button className="btn btn-secondary btn-sm" onClick={() => setPaying(i)}>Record payment</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {billing && (
        <Drawer title="Bill students" onClose={() => setBilling(false)}>
          <FormShell submitLabel="Create invoices" busyLabel="Creating…" onCancel={() => setBilling(false)}
            onSubmit={async (d) => {
              const amount = Number(d.amount);
              const targets = d.studentId === "__all" ? unbilled.map((s) => s.id) : [d.studentId];
              if (!targets.length || !targets[0]) throw new Error("Choose who to bill");
              let made = 0;
              for (const studentId of targets) {
                await api("/invoices", { method: "POST", body: { studentId, semesterId: d.semesterId, amount, dueDate: d.dueDate || null } });
                made++;
              }
              toast(`${made} invoice${made === 1 ? "" : "s"} created`);
              setBilling(false);
              invoices.reload();
            }}>
            <Select label="Semester" name="semesterId" required options={semOpts} defaultValue={semester} />
            <Select label="Who" name="studentId" required placeholder="Choose a student"
              options={[
                ...(unbilled.length ? [{ value: "__all", label: `Everyone not yet billed this semester (${unbilled.length})` }] : []),
                ...unbilled.map((s) => ({ value: s.id, label: fullName(s.user) })),
              ]} />
            <Field label="Amount in naira" name="amount" type="number" inputMode="numeric" min={1} required placeholder="185000" />
            <Field label="Due by" name="dueDate" type="date" hint="Unpaid invoices show as overdue after this date." />
          </FormShell>
        </Drawer>
      )}

      {paying && (
        <Drawer title={`Payment from ${paying.student.user.firstName}`} onClose={() => setPaying(null)}>
          <p className="muted" style={{ marginBottom: 16 }}>Invoice for {money(paying.amount)}. Enter the total received so far, not just today’s amount.</p>
          <FormShell submitLabel="Save payment" busyLabel="Saving…" onCancel={() => setPaying(null)}
            onSubmit={async (d) => {
              const amountPaid = Number(d.amountPaid);
              const status = d.status || (amountPaid >= paying.amount ? "PAID" : "PENDING");
              await api(`/invoices/${paying.id}/payment`, { method: "PUT", body: { amountPaid, status } });
              toast("Payment saved");
              setPaying(null);
              invoices.reload();
            }}>
            <Field label="Total received" name="amountPaid" type="number" inputMode="numeric" min={0} max={paying.amount} required defaultValue={paidOf(paying) || paying.amount} />
            <Select label="Status" name="status" placeholder="Work it out from the amount"
              options={[{ value: "PAID", label: "Paid in full" }, { value: "PENDING", label: "Part paid" }, { value: "DENIED", label: "Declined or reversed" }]} />
          </FormShell>
        </Drawer>
      )}
    </>
  );
}
