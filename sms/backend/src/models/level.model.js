import prisma from "../config/prisma.js";

export async function createLevel({ name }) {
	return prisma.level.create({ data: { name } });
}

export async function findLevelByName({ name }) {
	return prisma.level.findFirst({ where: { name: { equals: name, mode: "insensitive" } } });
}

export async function findLevelById({ id }) {
	return prisma.level.findUnique({ where: { id } });
}

export async function getLevels() {
	return prisma.level.findMany({
		orderBy: { name: "asc" },
		include: { _count: { select: { student: true, courses: true } } },
	});
}
