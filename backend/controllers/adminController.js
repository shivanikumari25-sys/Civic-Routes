import User from "../models/User.js";
import Issue from "../models/Issue.js";

export const getAdminDashboard = async (req, res, next) => {
  try {
    const [
      totalUsers,
      totalIssues,
      pendingIssues,
      resolvedIssues,
      inProgressIssues
    ] = await Promise.all([
      User.countDocuments(),
      Issue.countDocuments(),
      Issue.countDocuments({ status: "Pending" }),
      Issue.countDocuments({ status: "Resolved" }),
      Issue.countDocuments({ status: "In Progress" })
    ]);

    res.json({
      success: true,
      totalUsers,
      totalIssues,
      pendingIssues,
      resolvedIssues,
      inProgressIssues
    });
  } catch (error) {
    next(error);
  }
};

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password");

    res.json({
      success: true,
      users
    });
  } catch (error) {
    next(error);
  }
};

export const updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;

    if (!["citizen", "admin", "staff"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ success: true, user });
  } catch (error) {
    next(error);
  }
};