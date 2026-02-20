const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, "../.env") });

const mongoose = require("mongoose");
const fs = require("fs");
const { uploadImage } = require("../utils/imageUpload");
const Certification = require("../models/Certification");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected for seeding");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

// Upload certification image to Cloudinary
const uploadCertificationImage = async (sourceImage, filename) => {
  try {
    const sourcePath = path.join(__dirname, "../assets", sourceImage);
    if (!fs.existsSync(sourcePath)) {
      throw new Error(`Image ${sourceImage} not found in assets`);
    }

    const imageBuffer = fs.readFileSync(sourcePath);
    const result = await uploadImage(imageBuffer, "gvr-seafoods/certifications");

    return result;
  } catch (error) {
    console.error(`Error uploading ${sourceImage}:`, error);
    throw error;
  }
};

const certifications = [
  {
    name: "HACCP Certification",
    description: "Hazard Analysis and Critical Control Points certification for food safety management",
    issuingOrganization: "Bureau Veritas",
    certificateNumber: "HACCP-2024-001",
    issueDate: new Date("2024-01-15"),
    expiryDate: new Date("2027-01-14"),
    status: "Active",
    category: "Food Safety",
    order: 1,
  },
  {
    name: "ISO 22000:2018",
    description: "Food Safety Management Systems certification",
    issuingOrganization: "ISO International",
    certificateNumber: "ISO22000-2024-002",
    issueDate: new Date("2024-02-01"),
    expiryDate: new Date("2027-01-31"),
    status: "Active",
    category: "Quality Management",
    order: 2,
  },
  {
    name: "BRC Global Standard for Food Safety",
    description: "Grade A certification for food safety and quality management",
    issuingOrganization: "BRCGS",
    certificateNumber: "BRC-2024-003",
    issueDate: new Date("2024-03-01"),
    expiryDate: new Date("2026-02-28"),
    status: "Active",
    category: "Food Safety",
    order: 3,
  },
  {
    name: "EU Approved Establishment",
    description: "European Union approval for seafood exports",
    issuingOrganization: "European Commission",
    certificateNumber: "EU-2024-004",
    issueDate: new Date("2024-01-20"),
    expiryDate: new Date("2026-01-19"),
    status: "Active",
    category: "Food Safety",
    order: 4,
  },
  {
    name: "FSSC 22000 Certification",
    description: "Food Safety System Certification 22000",
    issuingOrganization: "FSSC 22000",
    certificateNumber: "FSSC-2024-005",
    issueDate: new Date("2024-04-01"),
    expiryDate: new Date("2027-03-31"),
    status: "Active",
    category: "Quality Management",
    order: 5,
  },
  {
    name: "ASC Certified",
    description: "Aquaculture Stewardship Council certification for sustainable aquaculture",
    issuingOrganization: "Aquaculture Stewardship Council",
    certificateNumber: "ASC-2024-006",
    issueDate: new Date("2024-05-01"),
    expiryDate: new Date("2026-04-30"),
    status: "Active",
    category: "Sustainability",
    order: 6,
  },
  {
    name: "GlobalGAP Certification",
    description: "Good Agricultural Practice certification for sustainable farming",
    issuingOrganization: "GlobalGAP",
    certificateNumber: "GGAP-2024-007",
    issueDate: new Date("2024-06-01"),
    expiryDate: new Date("2026-05-31"),
    status: "Active",
    category: "Sustainability",
    order: 7,
  },
  {
    name: "Halal Certification",
    description: "Halal certification for Muslim market compliance",
    issuingOrganization: "Islamic Society of North America",
    certificateNumber: "HALAL-2024-008",
    issueDate: new Date("2024-07-01"),
    expiryDate: new Date("2026-06-30"),
    status: "Active",
    category: "Halal",
    order: 8,
  },
];

const seedCertifications = async () => {
  try {
    await connectDB();

    // Clear existing certifications
    await Certification.deleteMany({});
    console.log("Existing certifications cleared");

    // Add image URL to each certification
    const certificationsWithImages = [];
    for (const cert of certifications) {
      try {
        // Use a generic certificate image or create one
        // For now, we'll use one of the existing images as placeholder
        const imageData = await uploadCertificationImage("quality-lab.jpg", "quality-lab.jpg");
        certificationsWithImages.push({
          ...cert,
          image: imageData,
        });
        console.log(`Uploaded image for ${cert.name}`);
        // Add delay to avoid rate limits
        await new Promise(resolve => setTimeout(resolve, 1000));
      } catch (error) {
        console.error(`Failed to upload image for ${cert.name}, skipping...`);
        // Skip this certification if upload fails
      }
    }

    // Insert certifications
    if (certificationsWithImages.length > 0) {
      await Certification.insertMany(certificationsWithImages);
      console.log(`${certificationsWithImages.length} certifications seeded successfully`);
    } else {
      console.log("No certifications were uploaded successfully");
    }

    mongoose.connection.close();
    console.log("Database connection closed");
  } catch (error) {
    console.error("Error seeding certifications:", error);
    process.exit(1);
  }
};

seedCertifications();