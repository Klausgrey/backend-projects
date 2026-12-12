import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../api";
import { Empty, ErrorLine, Loading, PageHead } from "../components/Bits";
import Drawer from "../components/Drawer";
import { Field, FormShell, Select } from "../components/Form";
import Icon from "../components/Icon";
import { useToast } from "../components/Toast";
import { ago } from "../lib/time";
import { css } from "../shared/Widgets";
import type { Notice } from "../types";
import { useData } from "../useData";

const audienceLabel = { ALL: "Students and staff", STUDENTS: "Students", TEACHERS: "Teachers", PUBLIC: "Everyone, including the public page" };

export default function Notices() {
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const list = useData<Notice[]>("/announcements");
  const [open, setOpen] = useState(params.get("new") === "1");
  const close = () => { setOpen(false); if (params.get("new")) setParams({}, { replace: true }); };

  async function submit(f: Record<string, string>) {
    await api("/announcements", { method: "POST", body: { title: f.title, body: f.body, audience: f.audience, pinned: f.pinned === "on" } });
    toast("Notice posted");
    close();
    list.reload();
  }

  async function remove(n: Notice) {
    if (!confirm(`Remove “${n.title}”? This can’t be undone.`)) return;
    try {
      await api(`/announcements/${n.id}`, { method: "DELETE" });
      toast("Notice removed");
      list.reload();
    } catch (err) {
      toast((err as Error).message, true);
    }
  }

  return (
    <>
      <PageHead title="Notices" intro="Announcements for students, teachers and the public page." action={<button className="btn btn-primary" onClick={() => setOpen(true)}><Icon name="plus" size={18} /> Post a notice</button>} />
      {list.error && <ErrorLine message={list.error} retry={list.reload} />}
      {!list.data ? !list.error && <Loading /> : list.data.length === 0 ? (
        <Empty title="No notices yet">Post one to reach students, teachers or visitors to the public page.</Empty>
      ) : (
        <div className="notice-cards">
          {list.data.map((n, i) => (
            <article key={n.id} className={`card rise lift ncard${n.pinned ? " pinned" : ""}`} style={css({ "--i": i })}>
              <div className="ncard-top">
                <span className="units">{audienceLabel[n.audience]}</span>
                {n.pinned && <span className="pin-flag"><Icon name="pin" size={14} /> Pinned</span>}
              </div>
              <h3>{n.title}</h3>
              <p>{n.body}</p>
              <div className="ncard-foot">
                <small>{n.author ? `${n.author.firstName} ${n.author.lastName}, ` : ""}{ago(n.createdAt)}</small>
                <button className="icon-btn" aria-label={`Remove ${n.title}`} onClick={() => remove(n)}><Icon name="trash" size={18} /></button>
              </div>
            </article>
          ))}
        </div>
      )}
      {open && (
        <Drawer title="Post a notice" onClose={close}>
          <FormShell onSubmit={submit} submitLabel="Post notice" busyLabel="Posting…" onCancel={close}>
            <Field label="Title" name="title" required maxLength={120} />
            <div className="field">
              <label htmlFor="n-body">Message</label>
              <textarea id="n-body" name="body" required rows={6} maxLength={2000} />
            </div>
            <Select label="Who should see it" name="audience" defaultValue="ALL" options={Object.entries(audienceLabel).map(([value, label]) => ({ value, label }))} />
            <label className="check"><input type="checkbox" name="pinned" /> Pin to the top</label>
          </FormShell>
        </Drawer>
      )}
    </>
  );
}
