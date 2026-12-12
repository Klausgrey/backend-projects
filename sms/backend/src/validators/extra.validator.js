import Joi from "joi";

export const announcementSchema = Joi.object({
	title: Joi.string().trim().max(120).required(),
	body: Joi.string().trim().max(2000).required(),
	audience: Joi.string().valid("ALL", "STUDENTS", "TEACHERS", "PUBLIC").default("ALL"),
	pinned: Joi.boolean().default(false),
});

export const sessionSchema = Joi.object({
	courseId: Joi.string().required(),
	day: Joi.number().integer().min(1).max(5).required(),
	start: Joi.string().required(),
	end: Joi.string().required(),
	room: Joi.string().trim().required(),
});

export const assignmentSchema = Joi.object({
	courseId: Joi.string().required(),
	title: Joi.string().trim().max(120).required(),
	details: Joi.string().allow("").max(2000),
	dueAt: Joi.date().required(),
});

export const scoreSchema = Joi.object({ score: Joi.number().integer().min(0).max(100).allow(null).required() });
