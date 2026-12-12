import type React from "react";
const paths: Record<string, React.ReactNode> = {
  home: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />,
  students: [<circle key="a" cx="9" cy="8" r="3.5" />, <path key="b" d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2 .6 3.2 2.4 3.5 5.5" />],
  teacher: [<rect key="a" x="3" y="4" width="18" height="12" rx="1.5" />, <path key="b" d="M8 20h8M12 16v4" />],
  book: <path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5zM4 19.5A1.5 1.5 0 0 0 5.5 21H20" />,
  enrol: [<rect key="a" x="5" y="3" width="14" height="18" rx="1.5" />, <path key="b" d="M9 8h6M9 12h6M9 16h3" />],
  money: [<rect key="a" x="2.5" y="6" width="19" height="12" rx="1.5" />, <circle key="b" cx="12" cy="12" r="2.5" />],
  structure: <path d="M12 3v5M5 13V8h14v5M5 13v0M3 13h4v5H3zM10 13h4v5h-4zM17 13h4v5h-4z" />,
  shield: <path d="M12 21s7.5-3.6 7.5-10V5.5L12 3 4.5 5.5V11c0 6.4 7.5 10 7.5 10z" />,
  logout: <path d="M9 20H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h4M15 16l4-4-4-4M19 12H9" />,
  plus: <path d="M12 5v14M5 12h14" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  chevron: <path d="M5 12h14M13 6l6 6-6 6" />,
  search: [<circle key="a" cx="11" cy="11" r="6.5" />, <path key="b" d="m16 16 4.5 4.5" />],
  bell: <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0" />,
  calendar: [<rect key="a" x="3.5" y="5" width="17" height="15" rx="2" />, <path key="b" d="M8 3v4M16 3v4M3.5 10h17" />],
  award: [<circle key="a" cx="12" cy="9" r="5.5" />, <path key="b" d="m8.5 13.5-1.5 7 5-2.5 5 2.5-1.5-7" />],
  clock: [<circle key="a" cx="12" cy="12" r="8.5" />, <path key="b" d="M12 7.5V12l3 2" />],
  pin: <path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />,
  trash: <path d="M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13" />,
  eye: [<path key="a" d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />, <circle key="b" cx="12" cy="12" r="2.8" />],
  eyeoff: <path d="M4 4l16 16M10 6c.6-.1 1.3-.2 2-.2 6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-3 3.6M6.6 7.7A16 16 0 0 0 2.5 12s3.5 6.5 9.5 6.5c1.6 0 3-.4 4.2-1" />,
  bolt: <path d="M13 3 5 13.5h6L10 21l8-10.5h-6z" />,
  login: <path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 16l4-4-4-4M14 12H4" />,
};

export default function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
