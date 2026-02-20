const mongoose = require("mongoose");

const certificationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Certification name is required"],
      trim: true,
      unique: true,
    },
    description: {
      type: String,
      trim: true,
    },
    issuingOrganization: {
      type: String,
      required: [true, "Issuing organization is required"],
      trim: true,
    },
    certificateNumber: {
      type: String,
      trim: true,
    },
    issueDate: {
      type: Date,
      required: [true, "Issue date is required"],
    },
    expiryDate: {
      type: Date,
    },
    status: {
      type: String,
      enum: ["Active", "Expired", "Suspended", "Revoked"],
      default: "Active",
    },
    category: {
      type: String,
      enum: [
        "Food Safety",
        "Quality Management",
        "Environmental",
        "Sustainability",
        "Organic",
        "Halal",
        "Kosher",
        "Other",
      ],
      default: "Food Safety",
    },
    image: {
      url: {
        type: String,
        required: true,
      },
      publicId: {
        type: String,
        required: true,
      },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
certificationSchema.index({ status: 1, isActive: 1 });
certificationSchema.index({ category: 1 });

module.exports = mongoose.model("Certification", certificationSchema);