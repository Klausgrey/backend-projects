import { sendError } from "../utils/response.js";

function validate(schema) {
	return (req, res, next) => {
		const { error, value } = schema.validate(req.body ?? {}, {
			abortEarly: false,
			stripUnknown: true,
		});
		if (error) {
			const message = error.details.map((d) => d.message.replace(/"/g, "")).join("; ");
			return sendError(res, 400, message);
		}
		req.body = value;
		next();
	};
}

export default validate;
