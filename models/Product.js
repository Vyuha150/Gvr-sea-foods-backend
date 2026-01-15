const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Product description is required"],
    },
    category: {
      type: String,
      required: [true, "Product category is required"],
      enum: [
        "Fish",
        "Shrimp",
        "Crab",
        "Lobster",
        "Squid",
        "Cephalopods",
        "Other",
      ],
    },
    scientificName: {
      type: String,
      trim: true,
    },
    sizes: [String],
    packing: [String],
    images: [
      {
        url: String,
        publicId: String,
      },
    ],
    specifications: {
      form: String,
      treatment: String,
      glazing: String,
      packaging: String,
      size: String,
      weight: String,
      origin: String,
    },
    certifications: [String],
    featured: {
      type: Boolean,
      default: false,
    },
    isFeatured: {
      type: Boolean,
      default: false,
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

module.exports = mongoose.model("Product", productSchema);
