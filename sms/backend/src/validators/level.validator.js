import Joi from "joi";

const levelSchema = Joi.object({
	name: Joi.string().trim().required().messages({ "any.required": "name is required" }),
});

export default levelSchema;
