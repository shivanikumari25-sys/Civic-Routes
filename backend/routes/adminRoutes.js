import express from "express";
import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

import {
  getAdminDashboard,
  getAllUsers,
  updateUserRole
} from "../controllers/adminController.js";

const router = express.Router();

router.use(protect, authorizeRoles("admin"));

router.get("/dashboard", getAdminDashboard);
router.get("/users", getAllUsers);
router.patch("/users/:id/role", updateUserRole);

export default router;