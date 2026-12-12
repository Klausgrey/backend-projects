import { createLevel as createLevelRecord, findLevelByName, getLevels as getLevelRecords } from "../models/level.model.js";
import { fail } from "../utils/helper.js";
import { normaliseLevel } from "../utils/names.js";

export async function createLevel({ name }) {
	if (!name) fail("there was no level name provided", 400);
	const clean = normaliseLevel(name);
	if (await findLevelByName({ name: clean })) fail(`${clean} already exists`, 409);
	return createLevelRecord({ name: clean });
}

export async function getLevels() {
	return getLevelRecords();
}
