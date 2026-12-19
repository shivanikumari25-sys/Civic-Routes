import Issue from "../models/Issue.js";
import StatusHistory from "../models/StatusHistory.js";
import Notification from "../models/Notification.js";
import cloudinary from "../config/cloudinary.js";
import { Readable } from "stream";

const uploadToCloudinary = (file) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "civic-routes/issues" },
      (error, result) => {
        if (error) reject(error);
        else resolve(result.secure_url);
      }
    );

    Readable.from(file.buffer).pipe(stream);
  });
};

export const createIssue = async (req, res, next) => {
  try {
    const { title, description, category, priority, location } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({
        success: false,
        message: "Title, description and category are required"
      });
    }

    let parsedLocation = {};

    try {
      parsedLocation = typeof location === "string"
        ? JSON.parse(location)
        : location || {};
    } catch {
      return res.status(400).json({
        success: false,
        message: "Invalid location data"
      });
    }

    const images = req.files?.length
      ? await Promise.all(req.files.map(uploadToCloudinary))
      : [];

    const issue = await Issue.create({
      title,
      description,
      category,
      priority,
      location: parsedLocation,
      images,
      reportedBy: req.user._id
    });

    await StatusHistory.create({
      issueId: issue._id,
      status: "Pending",
      changedBy: req.user._id,
      remarks: "Complaint submitted"
    });

    res.status(201).json({
      success: true,
      message: "Complaint submitted successfully",
      issue
    });
  } catch (error) {
    next(error);
  }
};

export const getAllIssues = async (req, res, next) => {
  try {
    const filter = {};

    if (req.query.category) filter.category = req.query.category;
    if (req.query.status) filter.status = req.query.status;

    const issues = await Issue.find(filter)
      .populate("reportedBy", "name email")
      .populate("assignedTo", "name email")
      .populate("department", "name")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: issues.length,
      issues
    });
  } catch (error) {
    next(error);
  }
};

export const getMyIssues = async (req, res, next) => {
  try {
    const issues = await Issue.find({
      reportedBy: req.user._id
    }).sort({ createdAt: -1 });

    res.json({ success: true, issues });
  } catch (error) {
    next(error);
  }
};

export const getIssueById = async (req, res, next) => {
  try {
    const issue = await Issue.findById(req.params.id)
      .populate("reportedBy", "name email phone")
      .populate("assignedTo", "name email")
      .populate("department", "name");

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: "Issue not found"
      });
    }

    if (
      req.user.role === "citizen" &&
      issue.reportedBy._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "You cannot view this complaint"
      });
    }

    res.json({ success: true, issue });
  } catch (error) {
    next(error);
  }
};

export const updateIssue = async (req, res, next) => {
  try {
    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({ message: "Issue not found" });
    }

    if (
      req.user.role === "citizen" &&
      issue.reportedBy.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (req.user.role === "citizen" && issue.status !== "Pending") {
      return res.status(400).json({
        message: "Only pending complaints can be edited"
      });
    }

    const allowedFields = ["title", "description", "category", "priority"];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        issue[field] = req.body[field];
      }
    });

    await issue.save();

    res.json({
      success: true,
      message: "Issue updated",
      issue
    });
  } catch (error) {
    next(error);
  }
};

export const deleteIssue = async (req, res, next) => {
  try {
    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({ message: "Issue not found" });
    }

    if (
      req.user.role !== "admin" &&
      (
        issue.reportedBy.toString() !== req.user._id.toString() ||
        issue.status !== "Pending"
      )
    ) {
      return res.status(403).json({
        message: "You cannot delete this complaint"
      });
    }

    await issue.deleteOne();

    res.json({
      success: true,
      message: "Issue deleted"
    });
  } catch (error) {
    next(error);
  }
};

export const updateIssueStatus = async (req, res, next) => {
  try {
    const { status, remarks } = req.body;

    const validStatuses = [
      "Pending", "Verified", "Assigned",
      "In Progress", "Resolved", "Rejected"
    ];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({ message: "Issue not found" });
    }

    issue.status = status;
    issue.adminRemarks = remarks || issue.adminRemarks;

    if (status === "Resolved") {
      issue.resolutionDate = new Date();
    }

    await issue.save();

    await StatusHistory.create({
      issueId: issue._id,
      status,
      changedBy: req.user._id,
      remarks
    });

    await Notification.create({
      userId: issue.reportedBy,
      title: "Complaint Status Updated",
      message: `Your complaint "${issue.title}" is now ${status}`,
      type: "issue_update",
      relatedIssue: issue._id
    });

    res.json({
      success: true,
      message: "Issue status updated",
      issue
    });
  } catch (error) {
    next(error);
  }
};