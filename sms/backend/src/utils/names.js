import { fail } from "./helper.js";

const LEVEL = /^(\d{3})\s*(l|lv|lvl|level)?\.?$/i;
const SMALL = new Set(["of", "and", "in", "the", "for", "with"]);

/** "100", "100l", "100lv", "100 LEVEL" all become "100 Level". Anything else is refused. */
export function normaliseLevel(raw) {
	const m = String(raw).trim().match(LEVEL);
	if (!m)
		fail(
			"write the level as a number of three digits, for example 100 Level or 200 Level",
			400,
		);
	return `${m[1]} Level`;
}

/** Trim, collapse spaces and use title case: "computer   science" becomes "Computer Science". */
export function normaliseDepartment(raw) {
	const name = String(raw).trim().replace(/\s+/g, " ");
	if (name.length < 3) fail("department names need at least 3 letters", 400);
	if (LEVEL.test(name) || /^\d/.test(name))
		fail("that looks like a level, not a department; add it under Levels", 400);
	return name
		.split(" ")
		.map((w, i) =>
			i > 0 && SMALL.has(w.toLowerCase())
				? w.toLowerCase()
				: w[0].toUpperCase() + w.slice(1).toLowerCase(),
		)
		.join(" ");
}

const key = (s) => s.toLowerCase().replace(/[^a-z]/g, "");

/**
 * Finds an existing name that is the same once spacing and punctuation are ignored,
 * or that the new name shortens ("Maths" for "Mathematics", "Bio" for "Biology").
 */
export function findSimilar(name, existing) {
	const k = key(name);
	for (const e of existing) {
		const ek = key(e.name);
		if (ek === k) return e;
		const [short, long] = k.length < ek.length ? [k, ek] : [ek, k];
		const stem = short.replace(/s$/, "");
		if (stem.length >= 3 && long.startsWith(stem)) return e;
	}
	return null;
}
