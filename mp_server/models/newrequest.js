import mongoose from "mongoose";

const newrequestschema = new mongoose.Schema(
  {
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    phonemodel: {
      type: String,
      required: true,
      trim: true,
    },
    issue: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
    },
    image: {
      type: String,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    cost: {
      type: Number,
      default: null,
    },
    status: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "rejected",
        "repair_in_progress",
        "quality_check",
        "ready_for_pickup",
        "diagnosis_completed",
      ],
      default: "pending",
    },
  },
  { timestamps: true }
);

const Request = mongoose.model("Request", newrequestschema);
export default Request;