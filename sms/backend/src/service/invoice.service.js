import {
	createInvoiceModel,
	findInvoice,
	findInvoiceById,
	getInvoices,
	upsertPayment,
} from "../models/invoice.model.js";
import { findStudentById } from "../models/student.model.js";
import { findSemesterById } from "../models/semester.model.js";
import { fail } from "../utils/helper.js";

export async function createInvoice({
	studentId,
	semesterId,
	amount,
	dueDate,
}) {
	if (!(await findStudentById({ id: studentId })))
		fail("student does not exist", 404);
	if (!(await findSemesterById({ id: semesterId })))
		fail("semester does not exist", 404);
	if (await findInvoice({ studentId, semesterId }))
		fail("this student already has an invoice for this semester", 409);
	return createInvoiceModel({ studentId, semesterId, amount, dueDate });
}

export async function listInvoices({ semesterId }) {
	return getInvoices(semesterId ? { semester_id: semesterId } : {});
}

export async function recordPayment(invoiceId, { amountPaid, status }) {
	const invoice = await findInvoiceById({ id: invoiceId });
	if (!invoice) fail("invoice not found", 404);
	if (amountPaid > invoice.amount)
		fail("payment is more than the invoice amount", 400);
	return upsertPayment({ invoiceId, amountPaid, status });
}
