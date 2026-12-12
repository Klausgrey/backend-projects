// Nigerian university 5-point scale.
export function gradeFor(score) {
	if (score == null) return null;
	if (score >= 70) return { letter: "A", points: 5 };
	if (score >= 60) return { letter: "B", points: 4 };
	if (score >= 50) return { letter: "C", points: 3 };
	if (score >= 45) return { letter: "D", points: 2 };
	if (score >= 40) return { letter: "E", points: 1 };
	return { letter: "F", points: 0 };
}

export function gpa(rows) {
	// rows: [{ score, units }]
	const graded = rows.filter((r) => r.score != null);
	const units = graded.reduce((n, r) => n + r.units, 0);
	if (!units) return null;
	const pts = graded.reduce((n, r) => n + gradeFor(r.score).points * r.units, 0);
	return Math.round((pts / units) * 100) / 100;
}
