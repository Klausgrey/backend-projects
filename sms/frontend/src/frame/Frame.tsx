import { useLayoutEffect, useRef, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../auth";
import Icon from "../components/Icon";
import { Logo } from "../components/Logo";

export type NavItem = { to: string; label: string; icon: string; end?: boolean; badge?: boolean };

const roleLabel = { SUPER_ADMIN: "Super admin", ADMIN: "Administrator", TEACHER: "Teacher", STUDENT: "Student" };

export default function Frame({ links }: { links: NavItem[] }) {
  const { user, logout } = useAuth();
  const nav = useRef<HTMLElement>(null);
  const loc = useLocation();
  const [glider, setGlider] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const place = () => {
      const a = nav.current?.querySelector<HTMLElement>('a[aria-current="page"]');
      if (a) {
        setGlider({ left: a.offsetLeft, width: a.offsetWidth });
        a.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
      }
    };
    place();
    const t = setTimeout(place, 340); // after the label finishes opening
    window.addEventListener("resize", place);
    window.scrollTo({ top: 0 });
    return () => { clearTimeout(t); window.removeEventListener("resize", place); };
  }, [loc.pathname]);

  if (!user) return null;
  const initials = (user.firstName[0] + user.lastName[0]).toUpperCase();

  return (
    <div className="stu">
      <header className="stu-top">
        <NavLink to="/" className="stu-brand" aria-label="Ìwé home">
          <Logo />
        </NavLink>
        <nav className="stu-nav" ref={nav} aria-label="Main">
          <span className="glider" style={{ left: glider.left, width: glider.width }} aria-hidden="true" />
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} aria-label={l.label} title={l.label}>
              <span className="ico"><Icon name={l.icon} size={16} />{l.badge && <i className="nav-dot" aria-label="needs attention" />}</span>
              <span className="lbl">{l.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="stu-me">
          <div className="stu-hello">
            <strong>{user.firstName} {user.lastName}</strong>
            <span>{roleLabel[user.role]}</span>
          </div>
          <span className="stu-avatar" aria-hidden="true">{initials}</span>
          <button className="stu-round" onClick={logout} aria-label="Sign out" title="Sign out">
            <Icon name="logout" size={20} />
          </button>
        </div>
      </header>
      <main className="stu-panel" id="main">
        <div className="page-in" key={loc.pathname}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
