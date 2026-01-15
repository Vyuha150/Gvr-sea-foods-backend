const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const fs = require("fs");
const GalleryImage = require("../models/GalleryImage");

dotenv.config({ path: path.join(__dirname, "../.env") });

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected for seeding");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

// Create placeholder images
const createPlaceholderImage = (folder, filename) => {
  const uploadsDir = path.join(__dirname, "../uploads", folder);
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  const filepath = path.join(uploadsDir, filename);

  if (!fs.existsSync(filepath)) {
    fs.writeFileSync(filepath, "placeholder gallery image");
  }

  return `/uploads/${folder}/${filename}`;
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
  },
  {
    title: "Cold Storage Units",
    description:
      "Temperature-controlled cold storage maintaining optimal conditions for seafood preservation.",
    category: "Facility",
    tags: ["cold storage", "facility", "preservation"],
    isActive: true,
    order: 2,
  },
  {
    title: "Quality Control Laboratory",
    description:
      "Dedicated QC lab ensuring every product meets international quality standards.",
    category: "Facility",
    tags: ["quality control", "laboratory", "testing"],
    isActive: true,
    order: 3,
  },
  {
    title: "Hygiene Processing Area",
    description:
      "Ultra-hygienic processing zones with strict sanitation protocols.",
    category: "Facility",
    tags: ["hygiene", "processing", "sanitation"],
    isActive: true,
    order: 4,
  },
  {
    title: "Premium Black Tiger Shrimp",
    description: "Fresh Black Tiger Shrimp ready for processing and export.",
    category: "Products",
    tags: ["shrimp", "black tiger", "products"],
    isActive: true,
    order: 5,
  },
  {
    title: "Vannamei Shrimp Harvest",
    description: "High-quality Vannamei shrimp from sustainable aquaculture.",
    category: "Products",
    tags: ["shrimp", "vannamei", "harvest"],
    isActive: true,
    order: 6,
  },
  {
    title: "Cephalopods Collection",
    description:
      "Assorted cephalopods including squid, cuttlefish, and octopus.",
    category: "Products",
    tags: ["cephalopods", "squid", "octopus"],
    isActive: true,
    order: 7,
  },
  {
    title: "Fresh Fish Selection",
    description:
      "Variety of fresh fish including mackerel, pomfret, and ribbon fish.",
    category: "Products",
    tags: ["fish", "fresh", "variety"],
    isActive: true,
    order: 8,
  },
  {
    title: "Processing Line in Action",
    description: "Skilled workers processing seafood with precision and care.",
    category: "Processing",
    tags: ["processing", "workers", "production"],
    isActive: true,
    order: 9,
  },
  {
    title: "Grading and Sorting",
    description:
      "Careful grading and sorting ensuring uniform product quality.",
    category: "Processing",
    tags: ["grading", "sorting", "quality"],
    isActive: true,
    order: 10,
  },
  {
    title: "Packaging Department",
    description:
      "Modern packaging facility with vacuum sealing and IQF technology.",
    category: "Processing",
    tags: ["packaging", "iqf", "sealing"],
    isActive: true,
    order: 11,
  },
  {
    title: "Loading for Export",
    description:
      "Container loading for international shipment with proper temperature control.",
    category: "Processing",
    tags: ["export", "shipping", "loading"],
    isActive: true,
    order: 12,
  },
  {
    title: "Quality Inspection",
    description: "Thorough quality inspection at every stage of processing.",
    category: "Quality",
    tags: ["quality", "inspection", "standards"],
    isActive: true,
    order: 13,
  },
  {
    title: "HACCP Compliance",
    description: "Following strict HACCP guidelines for food safety.",
    category: "Quality",
    tags: ["haccp", "compliance", "safety"],
    isActive: true,
    order: 14,
  },
  {
    title: "Team Excellence",
    description:
      "Our dedicated team committed to delivering the best quality seafood.",
    category: "Team",
    tags: ["team", "people", "excellence"],
    isActive: true,
    order: 15,
  },
  {
    title: "Innovation and Technology",
    description:
      "Embracing latest technology for better efficiency and quality.",
    category: "Team",
    tags: ["innovation", "technology", "modern"],
    isActive: true,
    order: 16,
  },
];

const seedGallery = async () => {
  try {
    await connectDB();

    // Clear existing gallery images
    await GalleryImage.deleteMany({});
    console.log("Existing gallery images cleared");

    // Add image URL to each gallery item
    const galleryWithImages = galleryImages.map((item, index) => {
      const filename = `gallery-${index + 1}.jpg`;
      return {
        ...item,
        image: {
          url: createPlaceholderImage("gallery", filename),
          publicId: filename,
        },
      };
    });

    // Insert gallery images
    await GalleryImage.insertMany(galleryWithImages);
    console.log(`${galleryImages.length} gallery images seeded successfully`);

    mongoose.connection.close();
    console.log("Database connection closed");
  } catch (error) {
    console.error("Error seeding gallery:", error);
    process.exit(1);
  }
};

seedGallery();
