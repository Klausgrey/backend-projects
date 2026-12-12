import prisma from "../config/prisma.js";

const invoiceInclude = {
	payment: true,
	semester: { include: { session: true } },
	student: { include: { user: { select: { firstName: true, lastName: true, email: true } } } },
};

export async function createInvoiceModel({ studentId, semesterId, amount, dueDate }) {
	return prisma.invoice.create({
		data: { student_id: studentId, semester_id: semesterId, amount, dueDate: dueDate ? new Date(dueDate) : null },
		include: invoiceInclude,
	});
}

export async function findInvoice({ studentId, semesterId }) {
	return prisma.invoice.findFirst({ where: { student_id: studentId, semester_id: semesterId } });
}

export async function findInvoiceById({ id }) {
	return prisma.invoice.findUnique({ where: { id } });
}

export async function getInvoices(where = {}) {
	return prisma.invoice.findMany({ where, include: invoiceInclude });
}

export async function upsertPayment({ invoiceId, amountPaid, status }) {
	await prisma.payment.upsert({
		where: { invoice_id: invoiceId },
		create: { invoice_id: invoiceId, amount_paid: amountPaid, status, paidAt: new Date() },
		update: { amount_paid: amountPaid, status, paidAt: new Date() },
	});
	return prisma.invoice.findUnique({ where: { id: invoiceId }, include: invoiceInclude });
}
