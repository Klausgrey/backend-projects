import { findUserById, setUserActive, getAdmins } from "../models/user.model.js";
import { findStudentByUserId } from "../models/student.model.js";
import { findTeacherByUserId } from "../models/teacher.model.js";
import { fail } from "../utils/helper.js";

export async function getMe(user) {
	const profile =
		user.role === "STUDENT"
			? await findStudentByUserId({ userId: user.id })
			: user.role === "TEACHER"
				? await findTeacherByUserId({ userId: user.id })
				: null;
	return { user, profile };
}

export async function changeUserStatus(actor, id, isActive) {
	const target = await findUserById(id);
	if (!target) fail("user not found", 404);
	if (target.id === actor.id) fail("you cannot deactivate your own account", 400);
	if (target.role === "SUPER_ADMIN") fail("the super admin cannot be deactivated", 403);
	if (["ADMIN"].includes(target.role) && actor.role !== "SUPER_ADMIN")
		fail("only the super admin can change admin accounts", 403);
	return setUserActive({ id, isActive });
}

export { getAdmins };
