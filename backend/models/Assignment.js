import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema(
  {
    issueId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Issue",
      required: true
    },

    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    departmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department"
    },

    deadline: Date,

    assignmentStatus: {
      type: String,
      enum: ["Assigned", "Accepted", "In Progress", "Completed"],
      default: "Assigned"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Assignment", assignmentSchema);