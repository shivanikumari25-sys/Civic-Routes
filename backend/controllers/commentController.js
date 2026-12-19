import Comment from "../models/Comment.js";

export const addComment = async (req, res, next) => {
  try {
    const { issueId, comment, parentComment } = req.body;

    if (!comment?.trim()) {
      return res.status(400).json({ message: "Comment is required" });
    }

    const newComment = await Comment.create({
      issueId,
      userId: req.user._id,
      comment,
      parentComment: parentComment || null
    });

    res.status(201).json({
      success: true,
      comment: newComment
    });
  } catch (error) {
    next(error);
  }
};

export const getComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({
      issueId: req.params.issueId
    })
      .populate("userId", "name profileImage")
      .sort({ createdAt: -1 });

    res.json({ success: true, comments });
  } catch (error) {
    next(error);
  }
};

export const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    if (
      comment.userId.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await comment.deleteOne();

    res.json({ success: true, message: "Comment deleted" });
  } catch (error) {
    next(error);
  }
};