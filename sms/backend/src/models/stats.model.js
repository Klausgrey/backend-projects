import prisma from "../config/prisma.js";

export async function getStats() {
	const [students, teachers, courses, departments, enrollments, invoices, payments] = await Promise.all([
		prisma.student.count(),
		prisma.teacher.count(),
		prisma.courses.count(),
		prisma.department.count(),
		prisma.enrollment.count({ where: { status: "ENROLLED" } }),
		prisma.invoice.aggregate({ _sum: { amount: true }, _count: true }),
		prisma.payment.aggregate({ where: { status: { not: "DENIED" } }, _sum: { amount_paid: true } }),
	]);
	return {
		students,
		teachers,
		courses,
		departments,
		enrollments,
		invoiceCount: invoices._count,
		billed: invoices._sum.amount ?? 0,
		collected: payments._sum.amount_paid ?? 0,
	};
}
