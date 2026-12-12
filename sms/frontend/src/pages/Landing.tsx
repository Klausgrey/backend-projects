import { useEffect, useRef, useState, type FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../auth";
import Icon from "../components/Icon";
import { Logo } from "../components/Logo";
import "./landing.css";

/** Sign-in only. The left panel's three cards take turns coming to the front. */
export default function Landing({ focusSignIn = false }: { focusSignIn?: boolean }) {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);
  const email = useRef<HTMLInputElement>(null);
  const next = params.get("next");

  useEffect(() => {
    if (focusSignIn || next) email.current?.focus();
  }, [focusSignIn, next]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      await login(String(f.get("email")), String(f.get("password")));
      navigate(next && next.startsWith("/") ? next : "/", { replace: true });
    } catch (err) {
      setError((err as Error).message || "Couldn’t sign in. Check your email and password.");
      setBusy(false);
    }
  }

  return (
    <div className="stu land">
      <main className="land-box">
        <section className="land-art-panel" aria-hidden="true">
          <div className="land-brand"><Logo size={48} /></div>
          <div className="deck">
            <div className="dk dk-a">
              <span className="dk-ico"><Icon name="calendar" size={18} /></span>
              <small>Next class</small>
              <b>Intro to Programming</b>
              <span className="dk-meta">Monday, 9:00am, LT1</span>
            </div>
            <div className="dk dk-b">
              <span className="dk-ico"><Icon name="award" size={18} /></span>
              <small>CGPA</small>
              <b className="dk-big">4.52</b>
              <span className="dk-bar"><i /></span>
            </div>
            <div className="dk dk-c">
              <span className="dk-ico"><Icon name="enrol" size={18} /></span>
              <small>Due Thursday</small>
              <b>Lab 4: loops and lists</b>
              <span className="dk-meta">CSC101</span>
            </div>
          </div>
          <p className="land-line">Classes, coursework, results and fees, all in <mark>one place</mark>.</p>
        </section>

        <form className="land-form" onSubmit={submit} aria-labelledby="signin-h">
          <h1 id="signin-h">Sign in</h1>
          <p className="land-note">Use the email the school office gave you.</p>
          <div className="field">
            <label htmlFor="lg-email">Email</label>
            <input ref={email} id="lg-email" className="input" name="email" type="email" autoComplete="username" inputMode="email" required />
          </div>
          <div className="field">
            <label htmlFor="lg-pass">Password</label>
            <div className="pass-wrap">
              <input id="lg-pass" className="input" name="password" type={show ? "text" : "password"} autoComplete="current-password" required />
              <button type="button" className="pass-eye" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show}>
                <Icon name={show ? "eyeoff" : "eye"} size={18} />
              </button>
            </div>
          </div>
          {error && <div className="form-error" role="alert">{error}</div>}
          <button className="land-go" disabled={busy}>
            <span>{busy ? "Signing in…" : "Sign in"}</span>
            <span className="land-go-ico"><Icon name="chevron" size={20} /></span>
          </button>
          <p className="land-note">Forgot your password? The school office can reset it.</p>
        </form>
      </main>
    </div>
  );
}
