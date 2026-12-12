export function errorHandler(err, _req, res, _next) {
	let statusCode = err.statusCode || 500;
	let message = err.message || "there was a server error";

	// Prisma known errors
	if (err.code === "P2002") {
		statusCode = 409;
		message = "a record with these details already exists";
	} else if (err.code === "P2025") {
		statusCode = 404;
		message = "record not found";
	} else if (err.code === "P2003") {
		statusCode = 409;
		message = "this record is still in use by other records";
	} else if (err.type === "entity.parse.failed") {
		statusCode = 400;
		message = "request body is not valid JSON";
	}

	if (statusCode >= 500) {
		console.error(err.stack);
		message = "there was a server error";
	}

	res.status(statusCode).json({ status: false, error: message });
}
