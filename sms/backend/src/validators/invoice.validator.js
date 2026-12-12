import Joi from "joi";

export const invoiceSchema = Joi.object({
	studentId: Joi.string().required(),
	semesterId: Joi.string().required(),
	amount: Joi.number().integer().min(1).required(),
	dueDate: Joi.date().allow(null, ""),
});

export const paymentSchema = Joi.object({
	amountPaid: Joi.number().integer().min(0).required(),
	status: Joi.string().valid("PENDING", "PAID", "DENIED").required(),
});
