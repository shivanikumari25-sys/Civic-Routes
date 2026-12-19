import Assignment from "../models/Assignment.js";
import Issue from "../models/Issue.js";
import Notification from "../models/Notification.js";

export const createAssignment = async (req, res, next) => {
  try {
    const { issueId, assignedTo, departmentId, deadline } = req.body;

    const issue = await Issue.findById(issueId);

    if (!issue) {
      return res.status(404).json({ message: "Issue not found" });
    }

    const assignment = await Assignment.create({
      issueId,
      assignedTo,
      departmentId,
      deadline,
      assignedBy: req.user._id
    });

    issue.assignedTo = assignedTo;
    issue.department = departmentId;
    issue.status = "Assigned";

    await issue.save();

    await Notification.create({
      userId: assignedTo,
      title: "New Task Assigned",
      message: `You have been assigned: ${issue.title}`,
      relatedIssue: issue._id,
      type: "assignment"
    });

    res.status(201).json({
      success: true,
      assignment
    });
  } catch (error) {
    next(error);
  }
};

export const getMyTasks = async (req, res, next) => {
  try {
    const assignments = await Assignment.find({
      assignedTo: req.user._id
    })
      .populate("issueId")
      .populate("departmentId");

    res.json({
      success: true,
      assignments
    });
  } catch (error) {
    next(error);
  }
};

export const updateAssignment = async (req, res, next) => {
  try {
    const assignment = await Assignment.findById(req.params.id);

    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    if (
      req.user.role === "staff" &&
      assignment.assignedTo.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const { assignmentStatus } = req.body;

    const valid = ["Assigned", "Accepted", "In Progress", "Completed"];

    if (!valid.includes(assignmentStatus)) {
      return res.status(400).json({ message: "Invalid assignment status" });
    }

    assignment.assignmentStatus = assignmentStatus;
    await assignment.save();

    const issue = await Issue.findById(assignment.issueId);

    if (issue) {
      issue.status = assignmentStatus === "Completed"
        ? "Resolved"
        : assignmentStatus;

      if (assignmentStatus === "Completed") {
        issue.resolutionDate = new Date();
      }

      await issue.save();
    }

    res.json({ success: true, assignment });
  } catch (error) {
    next(error);
  }
};