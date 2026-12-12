const tints: [string, string, string][] = [
  ["#fdf0e4", "#a8501a", "#f6a066"],
  ["#e7e6fc", "#3f3cb0", "#8f8cf0"],
  ["#dcf1e6", "#1f7a4d", "#5cc28e"],
  ["#fde4ec", "#a12a5a", "#ef7fa6"],
  ["#e3eefc", "#1f5a9a", "#6aa6ea"],
  ["#f3e8fd", "#6b2fa3", "#b585ea"],
];
function hash(s: string) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}
/** Stable soft background + text colour for a course or name. */
export const tintOf = (key: string) => {
  const t = tints[hash(key) % tints.length];
  return { background: t[0], color: t[1] };
};
export const strongOf = (key: string) => tints[hash(key) % tints.length][2];
export const initials = (s: string) =>
  s.split(/\s+/).filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join("") || s.slice(0, 2).toUpperCase();
