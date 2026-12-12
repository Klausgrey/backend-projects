import { useState } from "react";
import { api, date, fullName } from "../api";
import { InactiveNote, ErrorLine, Loading, PageHead } from "../components/Bits";
import Drawer from "../components/Drawer";
import { Field, FormShell } from "../components/Form";
import Icon from "../components/Icon";
import { useToast } from "../components/Toast";
import type { User } from "../types";
import { useData } from "../useData";

export default function Admins() {
  const admins = useData<User[]>("/admins");
  const toast = useToast();
  const [adding, setAdding] = useState(false);

  async function toggle(u: User) {
    try {
      await api(`/users/${u.id}/status`, { method: "PATCH", body: { isActive: !u.isActive } });
      toast(`${fullName(u)} ${u.isActive ? "deactivated" : "reactivated"}`);
      admins.reload();
    } catch (e) {
      toast((e as Error).message, true);
    }
  }

  return (
    <>
      <PageHead title="Administrators" intro="People who can run the school: add staff, courses, enrolments and fees. Only you can add or remove them."
        action={<button className="btn btn-primary" onClick={() => setAdding(true)}><Icon name="plus" size={18} />Add administrator</button>} />
      {admins.error && <ErrorLine message={admins.error} retry={admins.reload} />}
      {!admins.data ? <Loading /> : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Role</th><th className="hide-sm">Added</th><th><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {admins.data.map((u) => (
                <tr key={u.id}>
                  <td>{fullName(u)}<InactiveNote active={u.isActive} /><span className="sub">{u.email}</span></td>
                  <td>{u.role === "SUPER_ADMIN" ? "Super admin" : "Administrator"}</td>
                  <td className="hide-sm">{u.createdAt && date(u.createdAt)}</td>
                  <td className="row-actions">
                    {u.role === "ADMIN" && <button className="btn btn-ghost btn-sm" onClick={() => toggle(u)}>{u.isActive ? "Deactivate" : "Reactivate"}</button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {adding && (
        <Drawer title="Add an administrator" onClose={() => setAdding(false)}>
          <FormShell submitLabel="Add administrator" busyLabel="Adding…" onCancel={() => setAdding(false)}
            onSubmit={async (d) => { await api("/admins", { method: "POST", body: d }); toast(`${d.firstName} added`); setAdding(false); admins.reload(); }}>
            <div className="form-row">
              <Field label="First name" name="firstName" required />
              <Field label="Last name" name="lastName" required />
            </div>
            <Field label="Email" name="email" type="email" required autoComplete="off" />
            <Field label="Starting password" name="password" type="text" required minLength={8} hint="At least 8 characters." autoComplete="new-password" />
          </FormShell>
        </Drawer>
      )}
    </>
  );
}
