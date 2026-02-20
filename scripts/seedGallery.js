const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, "../.env") });

const mongoose = require("mongoose");
const fs = require("fs");
const { uploadImage } = require("../utils/imageUpload");
const GalleryImage = require("../models/GalleryImage");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected for seeding");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

// Upload image to Cloudinary
const uploadGalleryImage = async (sourceImage, filename) => {
  try {
    const sourcePath = path.join(__dirname, "../assets", sourceImage);
    if (!fs.existsSync(sourcePath)) {
      throw new Error(`Image ${sourceImage} not found in assets`);
    }

    const imageBuffer = fs.readFileSync(sourcePath);
    const result = await uploadImage(imageBuffer, "gvr-seafoods/gallery");

    return result;
  } catch (error) {
    console.error(`Error uploading ${sourceImage}:`, error);
    throw error;
  }
};

const galleryImages = [
  {
    title: "State-of-the-art Processing Facility",
    description:
      "Our modern processing facility equipped with advanced technology for quality seafood processing.",
    category: "Facility",
    tags: ["facility", "processing", "technology"],
    isActive: true,
    order: 1,
    imageFile: "processing-line.jpg",
  },
  {
    title: "Cold Storage Units",
    description:
      "Temperature-controlled cold storage maintaining optimal conditions for seafood preservation.",
    category: "Facility",
    tags: ["cold storage", "facility", "preservation"],
    isActive: true,
    order: 2,
    imageFile: "cold-storage.jpg",
  },
  {
    title: "Quality Control Laboratory",
    description:
      "Dedicated QC lab ensuring every product meets international quality standards.",
    category: "Facility",
    tags: ["quality control", "laboratory", "testing"],
    isActive: true,
    order: 3,
    imageFile: "quality-lab.jpg",
  },
  {
    title: "Hygiene Processing Area",
    description:
      "Ultra-hygienic processing zones with strict sanitation protocols.",
    category: "Facility",
    tags: ["hygiene", "processing", "sanitation"],
    isActive: true,
    order: 4,
    imageFile: "facility-exterior.jpg",
  },
  {
    title: "Premium Black Tiger Shrimp",
    description: "Fresh Black Tiger Shrimp ready for processing and export.",
    category: "Products",
    tags: ["shrimp", "black tiger", "products"],
    isActive: true,
    order: 5,
    imageFile: "featured-shrimp.jpg",
  },
  {
    title: "Vannamei Shrimp Harvest",
    description: "High-quality Vannamei shrimp from sustainable aquaculture.",
    category: "Products",
    tags: ["shrimp", "vannamei", "harvest"],
    isActive: true,
    order: 6,
    imageFile: "butterfly-shrimp.jpg",
  },
  {
    title: "Cephalopods Collection",
    description:
      "Assorted cephalopods including squid, cuttlefish, and octopus.",
    category: "Products",
    tags: ["cephalopods", "squid", "octopus"],
    isActive: true,
    order: 7,
    imageFile: "pd-shrimp.jpg",
  },
  {
    title: "Fresh Fish Selection",
    description:
      "Variety of fresh fish including mackerel, pomfret, and ribbon fish.",
    category: "Products",
    tags: ["fish", "fresh", "variety"],
    isActive: true,
    order: 8,
    imageFile: "shrimp-skewers.jpg",
  },
  {
    title: "Processing Line in Action",
    description: "Skilled workers processing seafood with precision and care.",
    category: "Processing",
    tags: ["processing", "workers", "production"],
    isActive: true,
    order: 9,
    imageFile: "processing-line.jpg",
  },
  {
    title: "Grading and Sorting",
    description:
      "Careful grading and sorting ensuring uniform product quality.",
    category: "Processing",
    tags: ["grading", "sorting", "quality"],
    isActive: true,
    order: 10,
    imageFile: "packaging-line.jpg",
  },
  {
    title: "Packaging Department",
    description:
      "Modern packaging facility with vacuum sealing and IQF technology.",
    category: "Processing",
    tags: ["packaging", "iqf", "sealing"],
    isActive: true,
    order: 11,
    imageFile: "packaging-line.jpg",
  },
  {
    title: "Loading for Export",
    description:
      "Container loading for international shipment with proper temperature control.",
    category: "Processing",
    tags: ["export", "shipping", "loading"],
    isActive: true,
    order: 12,
    imageFile: "export-port.jpg",
  },
  {
    title: "Quality Inspection",
    description: "Thorough quality inspection at every stage of processing.",
    category: "Quality",
    tags: ["quality", "inspection", "standards"],
    isActive: true,
    order: 13,
    imageFile: "quality-lab.jpg",
  },
  {
    title: "HACCP Compliance",
    description: "Following strict HACCP guidelines for food safety.",
    category: "Quality",
    tags: ["haccp", "compliance", "safety"],
    isActive: true,
    order: 14,
    imageFile: "quality-lab.jpg",
  },
  {
    title: "Team Excellence",
    description:
      "Our dedicated team committed to delivering the best quality seafood.",
    category: "Team",
    tags: ["team", "people", "excellence"],
    isActive: true,
    order: 15,
    imageFile: "founder-portrait.jpg",
  },
  {
    title: "Innovation and Technology",
    description:
      "Embracing latest technology for better efficiency and quality.",
    category: "Team",
    tags: ["innovation", "technology", "modern"],
    isActive: true,
    order: 16,
    imageFile: "iqf-freezer.jpg",
  },
];

const seedGallery = async () => {
  try {
    await connectDB();

    // Clear existing gallery images
    await GalleryImage.deleteMany({});
    console.log("Existing gallery images cleared");

    // Add image URL to each gallery item
    const galleryWithImages = [];
    for (const item of galleryImages) {
      try {
        const imageData = await uploadGalleryImage(item.imageFile, item.imageFile);
        const { imageFile, ...itemWithoutImageFile } = item;
        galleryWithImages.push({
          ...itemWithoutImageFile,
          image: imageData,
        });
        console.log(`Uploaded ${item.imageFile}`);
        // Add delay to avoid rate limits
        await new Promise(resolve => setTimeout(resolve, 1000));
      } catch (error) {
        console.error(`Failed to upload ${item.imageFile}, skipping...`);
        // Skip this item if upload fails
      }
    }

    // Insert gallery images
    if (galleryWithImages.length > 0) {
      await GalleryImage.insertMany(galleryWithImages);
      console.log(`${galleryWithImages.length} gallery images seeded successfully`);
    } else {
      console.log("No gallery images were uploaded successfully");
    }

    mongoose.connection.close();
    console.log("Database connection closed");
  } catch (error) {
    console.error("Error seeding gallery:", error);
    process.exit(1);
  }
};

seedGallery();
