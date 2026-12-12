// SUPER_ADMIN can do anything an ADMIN can.
export function requireRole(...roles) {
	return (req, _res, next) => {
		const role = req.user?.role;
		const allowed =
			roles.includes(role) || (role === "SUPER_ADMIN" && roles.includes("ADMIN"));
		if (!allowed) {
			const error = new Error(`access required to ${roles.join(", ")}`);
			error.statusCode = 403;
			return next(error);
		}
		next();
	};
}
