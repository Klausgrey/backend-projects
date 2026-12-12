import {
	createDepartment as createDepartmentName,
	findDepartmentByName,
	getDepartments as getDepartmentRecords,
} from "../models/department.model.js";
import { fail } from "../utils/helper.js";

export async function createDepartment({ name }) {
	if (!name) fail("there was no name provided", 400);
	if (await findDepartmentByName({ name })) fail("this department already exists", 409);
	return createDepartmentName({ name });
}

export async function getDepartments() {
	return getDepartmentRecords();
}
