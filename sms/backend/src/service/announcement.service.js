import prisma from "../config/prisma.js";
import { fail } from "../utils/helper.js";

const AUDIENCES = ["ALL", "STUDENTS", "TEACHERS", "PUBLIC"];
const author = { select: { firstName: true, lastName: true } };

export function audiencesFor(role) {
	if (role === "STUDENT") return ["ALL", "STUDENTS", "PUBLIC"];
	if (role === "TEACHER") return ["ALL", "TEACHERS", "PUBLIC"];
	return AUDIENCES;
}

export async function listAnnouncements(user) {
	return prisma.announcement.findMany({
		where: { audience: { in: audiencesFor(user.role) } },
		orderBy: [{ pinned: "desc" }, { createdAt: "desc" }],
		include: { author },
		take: 50,
	});
}

export async function createAnnouncement(
	user,
	{ title, body, audience = "ALL", pinned = false },
) {
	if (!AUDIENCES.includes(audience))
		fail("audience must be ALL, STUDENTS, TEACHERS or PUBLIC", 400);
	return prisma.announcement.create({
		data: { title, body, audience, pinned, author_id: user.id },
		include: { author },
	});
}

export async function deleteAnnouncement(id) {
	return prisma.announcement.delete({ where: { id } });
}

export async function publicHome() {
	const [notices, semesters, students, teachers, courses] = await Promise.all([
		prisma.announcement.findMany({
			where: { audience: "PUBLIC" },
			orderBy: [{ pinned: "desc" }, { createdAt: "desc" }],
			take: 4,
			select: {
				id: true,
				title: true,
				body: true,
				createdAt: true,
				pinned: true,
			},
		}),
		prisma.semester.findMany({
			include: { session: true },
			orderBy: { resumption_date: "asc" },
		}),
		prisma.student.count(),
		prisma.teacher.count(),
		prisma.courses.count(),
	]);
	return {
		school: process.env.SCHOOL_NAME || "Ìwé",
		notices,
		semesters: semesters.map((s) => ({
			id: s.id,
			session: s.session.name,
			resumption_date: s.resumption_date,
		})),
		counts: { students, teachers, courses },
	};
}
