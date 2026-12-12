import express from "express";
import { authenticate } from "../middleware/authenticate.js";
import { requireRole } from "../middleware/requireRoles.js";
import validate from "../middleware/validate.js";
import { handle } from "../utils/handler.js";
import { announcementSchema, sessionSchema, assignmentSchema, scoreSchema } from "../validators/extra.validator.js";
import { listAnnouncements, createAnnouncement, deleteAnnouncement, publicHome } from "../service/announcement.service.js";
import { listSchedule, addSession, removeSession, mySchedule } from "../service/timetable.service.js";
import { myAssignments, createAssignment, deleteAssignment } from "../service/assignment.service.js";
import { myResults, setScore } from "../service/results.service.js";
import { adminDashboard } from "../service/dashboard.service.js";

const router = express.Router();
const admin = [authenticate, requireRole("ADMIN")];

// public
router.get("/public/home", handle(() => publicHome(), 200, "school home"));

// notices
router.get("/announcements", authenticate, handle((req) => listAnnouncements(req.user), 200, "notices"));
router.post("/announcements", ...admin, validate(announcementSchema), handle((req) => createAnnouncement(req.user, req.body), 201, "notice posted"));
router.delete("/announcements/:id", ...admin, handle((req) => deleteAnnouncement(req.params.id), 200, "notice removed"));

// timetable
router.get("/timetable", authenticate, handle((req) => listSchedule(req.query), 200, "timetable"));
router.post("/timetable", ...admin, validate(sessionSchema), handle((req) => addSession(req.body), 201, "class added to timetable"));
router.delete("/timetable/:id", ...admin, handle((req) => removeSession(req.params.id), 200, "class removed"));
router.get("/me/timetable", authenticate, requireRole("STUDENT", "TEACHER"), handle((req) => mySchedule(req.user, req.query), 200, "your timetable"));

// coursework
router.get("/me/assignments", authenticate, requireRole("STUDENT", "TEACHER"), handle((req) => myAssignments(req.user, req.query), 200, "your coursework"));
router.post("/assignments", authenticate, requireRole("TEACHER", "ADMIN"), validate(assignmentSchema), handle((req) => createAssignment(req.user, req.body), 201, "coursework set"));
router.delete("/assignments/:id", authenticate, requireRole("TEACHER", "ADMIN"), handle((req) => deleteAssignment(req.user, req.params.id), 200, "coursework removed"));

// results
router.get("/me/results", authenticate, requireRole("STUDENT"), handle((req) => myResults(req.user.id), 200, "your results"));
router.put("/enrollments/:id/score", authenticate, requireRole("TEACHER", "ADMIN"), validate(scoreSchema), handle((req) => setScore(req.user, req.params.id, req.body.score), 200, "score saved"));

// admin dashboard
router.get("/dashboard", ...admin, handle((req) => adminDashboard(req.query), 200, "dashboard"));

export default router;
