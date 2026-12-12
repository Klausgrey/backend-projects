import { findAcademicSessionById } from "../models/academicSession.model.js";
import { createSemesterModel, getSemesters as getSemesterRecords } from "../models/semester.model.js";
import { fail } from "../utils/helper.js";

export async function createSemesterService({ sessionId, resumptionDate }) {
	if (!(await findAcademicSessionById({ id: sessionId }))) fail("academic session not found", 404);
	return createSemesterModel({ sessionId, resumptionDate: new Date(resumptionDate) });
}

export async function getSemesters() {
	return getSemesterRecords();
}
