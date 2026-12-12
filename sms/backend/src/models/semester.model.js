import prisma from "../config/prisma.js";

export async function createSemesterModel({ sessionId, resumptionDate }) {
	return prisma.semester.create({
		data: { session_id: sessionId, resumption_date: resumptionDate },
		include: { session: true },
	});
}

export async function findSemesterById({ id }) {
	return prisma.semester.findUnique({ where: { id } });
}

export async function getSemesters() {
	return prisma.semester.findMany({
		orderBy: { resumption_date: "desc" },
		include: { session: true },
	});
}
