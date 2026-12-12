import { createDepartment as createDepartmentName, getDepartments as getDepartmentRecords } from "../models/department.model.js";
import { fail } from "../utils/helper.js";
import { findSimilar, normaliseDepartment } from "../utils/names.js";

export async function createDepartment({ name }) {
	if (!name) fail("there was no name provided", 400);
	const clean = normaliseDepartment(name);
	const twin = findSimilar(clean, await getDepartmentRecords());
	if (twin) fail(twin.name.toLowerCase() === clean.toLowerCase() ? `${twin.name} already exists` : `${twin.name} already exists. Use it instead of adding ${clean}.`, 409);
	return createDepartmentName({ name: clean });
}

export async function getDepartments() {
	return getDepartmentRecords();
}
