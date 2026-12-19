import User from "../models/User.js";
import Issue from "../models/Issue.js";

export const getProfile = async (req, res) => {
  res.json({
    success: true,
    user: req.user
  });
};

export const updateProfile = async (req, res, next) => {
  try {
    const { name, phone, address } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone, address },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: "Profile updated",
      user
    });
  } catch (error) {
    next(error);
  }
};

export const getCitizenDashboard = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const [totalIssues, pendingIssues, resolvedIssues, inProgressIssues] =
      await Promise.all([
        Issue.countDocuments({ reportedBy: userId }),
        Issue.countDocuments({ reportedBy: userId, status: "Pending" }),
        Issue.countDocuments({ reportedBy: userId, status: "Resolved" }),
        Issue.countDocuments({ reportedBy: userId, status: "In Progress" })
      ]);

    res.json({
      success: true,
      totalIssues,
      pendingIssues,
      resolvedIssues,
      inProgressIssues
    });
  } catch (error) {
    next(error);
  }
};