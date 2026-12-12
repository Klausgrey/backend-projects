import prisma from "../config/prisma.js";

export async function findUserbyEmail({ email }) {
	return prisma.user.findUnique({ where: { email } });
}

export async function findUserById(id) {
	return prisma.user.findUnique({ where: { id } });
}

export async function setUserActive({ id, isActive }) {
	return prisma.user.update({
		where: { id },
		data: { isActive },
		select: { id: true, email: true, firstName: true, lastName: true, role: true, isActive: true },
	});
}

export async function getAdmins() {
	return prisma.user.findMany({
		where: { role: { in: ["ADMIN", "SUPER_ADMIN"] } },
		select: { id: true, email: true, firstName: true, lastName: true, role: true, isActive: true, createdAt: true },
		orderBy: { createdAt: "asc" },
	});
}
