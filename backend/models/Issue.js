import mongoose from "mongoose";

const issueSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Potholes",
        "Garbage Overflow",
        "Water Leakage",
        "Broken Streetlights",
        "Road Damage",
        "Drainage Problems",
        "Public Toilet Problems",
        "Electricity Problems",
        "Public Park Maintenance",
        "Other Civic Issues"
      ]
    },

    images: [{ type: String }],

    location: {
      latitude: Number,
      longitude: Number,
      address: String
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Urgent"],
      default: "Medium"
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Verified",
        "Assigned",
        "In Progress",
        "Resolved",
        "Rejected"
      ],
      default: "Pending"
    },

    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      default: null
    },

    adminRemarks: {
      type: String,
      default: ""
    },

    resolutionDate: Date
  },
  { timestamps: true }
);

export default mongoose.model("Issue", issueSchema);