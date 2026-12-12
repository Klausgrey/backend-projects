import Joi from "joi";

export const courseSchema = Joi.object({
	name: Joi.string().trim().required(),
	departmentId: Joi.string().required(),
	levelId: Joi.string().required(),
	capacity: Joi.number().integer().min(1).required(),
	code: Joi.string().trim().uppercase().max(12).allow(""),
	units: Joi.number().integer().min(1).max(6).default(3),
});

export const enrollmentSchema = Joi.object({
	studentId: Joi.string().required(),
	courseId: Joi.string().required(),
	semesterId: Joi.string().required(),
	status: Joi.string().valid("ENROLLED", "DROPPED", "COMPLETED").default("ENROLLED"),
});

export const selfEnrollmentSchema = Joi.object({
	courseId: Joi.string().required(),
	semesterId: Joi.string().required(),
});
