import { sendSuccess } from "./response.js";

// Wraps a service call (req) => data in the usual try/catch + success response.
export function handle(fn, statusCode, message) {
	return async (req, res, next) => {
		try {
			const data = await fn(req);
			return sendSuccess(res, statusCode, data, message);
		} catch (err) {
			next(err);
		}
	};
}
