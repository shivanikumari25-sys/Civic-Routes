import express from "express";
import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

import {
  createIssue,
  getAllIssues,
  getMyIssues,
  getIssueById,
  updateIssue,
  deleteIssue,
  updateIssueStatus
} from "../controllers/issueController.js";

const router = express.Router();

router.get("/", protect, getAllIssues);
router.get("/my-issues", protect, getMyIssues);

router.post("/", protect, upload.array("images", 5), createIssue);

router.get("/:id", protect, getIssueById);

router.put("/:id", protect, updateIssue);
router.delete("/:id", protect, deleteIssue);

router.patch(
  "/:id/status",
  protect,
  authorizeRoles("admin"),
  updateIssueStatus
);

export default router;