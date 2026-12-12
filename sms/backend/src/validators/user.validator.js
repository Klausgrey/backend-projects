import Joi from "joi";

const base = {
	email: Joi.string().email({ tlds: { allow: false } }).required().messages({
		"string.email": "email must be a valid one",
		"any.required": "email is required",
	}),
	password: Joi.string().min(8).required().messages({
		"string.min": "password must be at least 8 characters",
		"any.required": "password is required",
	}),
	firstName: Joi.string().trim().required(),
	lastName: Joi.string().trim().required(),
};

const userSchema = Joi.object(base);

export const teacherSchema = Joi.object({ ...base, bio: Joi.string().allow("").optional() });

export const studentSchema = Joi.object({
	...base,
	department_id: Joi.string().required().messages({ "any.required": "department is required" }),
	level_id: Joi.string().required().messages({ "any.required": "level is required" }),
});

export const userStatusSchema = Joi.object({ isActive: Joi.boolean().required() });

export default userSchema;
