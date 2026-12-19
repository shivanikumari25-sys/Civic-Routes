import express from "express";
import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

import {
  createAssignment,
  getMyTasks,
  updateAssignment
} from "../controllers/assignmentController.js";

const router = express.Router();

router.get("/my-tasks", protect, authorizeRoles("staff"), getMyTasks);

router.post("/", protect, authorizeRoles("admin"), createAssignment);

router.patch(
  "/:id",
  protect,
  authorizeRoles("admin", "staff"),
  updateAssignment
);

export default router;