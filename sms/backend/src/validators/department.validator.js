import Joi from "joi";

const departmentSchema = Joi.object({
	name: Joi.string().trim().required().messages({ "any.required": "name is required" }),
});

export default departmentSchema;
