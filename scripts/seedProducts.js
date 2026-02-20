const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, "../.env") });

const mongoose = require("mongoose");
const fs = require("fs");
const Product = require("../models/Product");
const { uploadImage } = require("../utils/imageUpload");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected for seeding");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

// Upload product image to Cloudinary
const uploadProductImage = async (sourceImage, filename) => {
  try {
    const sourcePath = path.join(__dirname, "../assets", sourceImage);
    if (!fs.existsSync(sourcePath)) {
      throw new Error(`Image ${sourceImage} not found in assets`);
    }

    const imageBuffer = fs.readFileSync(sourcePath);
    const result = await uploadImage(imageBuffer, "gvr-seafoods/products");

    return result;
  } catch (error) {
    console.error(`Error uploading ${sourceImage}:`, error);
    throw error;
  }
};

const products = [
  {
    name: "Black Tiger Shrimp (HOSO)",
    category: "Shrimp",
    description:
      "Premium quality Black Tiger Shrimp, Head-On Shell-On, sourced from sustainable farms. Known for its firm texture and sweet flavor.",
    sizes: ["10/20", "13/15", "16/20", "21/25", "26/30", "31/40"],
    packing: ["IQF 1kg", "IQF 2kg", "Block 1.8kg", "Bulk 10kg"],
    featured: true,
    specifications: {
      form: "Head-On Shell-On (HOSO)",
      treatment: "Chemical Free",
      glazing: "10-20%",
      packaging: "Master carton with inner poly bag",
    },
    certifications: ["HACCP", "EU Approved", "BRC"],
    isActive: true,
    order: 1,
  },
  {
    name: "Black Tiger Shrimp (HLSO)",
    category: "Shrimp",
    description:
      "Head-Less Shell-On Black Tiger Shrimp with superior quality and freshness. Perfect for grilling and frying.",
    sizes: ["U10", "10/20", "16/20", "21/25", "26/30", "31/40", "41/50"],
    packing: ["IQF 1kg", "IQF 2kg", "Block 2kg"],
    featured: true,
    specifications: {
      form: "Head-Less Shell-On (HLSO)",
      treatment: "Chemical Free",
      glazing: "10-15%",
      packaging: "Vacuum packed",
    },
    certifications: ["HACCP", "EU Approved"],
    isActive: true,
    order: 2,
  },
  {
    name: "Black Tiger Shrimp (PUD)",
    category: "Shrimp",
    description:
      "Peeled and deveined Black Tiger Shrimp, ready-to-cook convenience. Ideal for quick meal preparations.",
    sizes: ["16/20", "21/25", "26/30", "31/40", "41/50", "51/60", "61/70"],
    packing: ["IQF 1kg", "IQF 500g", "Block 1.8kg"],
    featured: true,
    specifications: {
      form: "Peeled & Deveined (PUD)",
      treatment: "Sodium Tripolyphosphate",
      glazing: "5-10%",
      packaging: "Individual quick frozen",
    },
    certifications: ["HACCP", "BRC", "ISO 22000"],
    isActive: true,
    order: 3,
  },
  {
    name: "Vannamei Shrimp (HOSO)",
    category: "Shrimp",
    description:
      "White Pacific Shrimp with delicate sweet flavor. Head-On Shell-On for maximum freshness.",
    sizes: ["20/30", "30/40", "40/50", "50/60", "60/70", "70/80"],
    packing: ["IQF 1kg", "Block 2kg", "Bulk 5kg"],
    featured: false,
    specifications: {
      form: "Head-On Shell-On (HOSO)",
      treatment: "Chemical Free",
      glazing: "15-20%",
      packaging: "Poly bag in master carton",
    },
    certifications: ["HACCP", "EU Approved"],
    isActive: true,
    order: 4,
  },
  {
    name: "Vannamei Shrimp (PDTO)",
    category: "Shrimp",
    description:
      "Peeled, Deveined, Tail-On Vannamei Shrimp. Perfect presentation for high-end restaurants.",
    sizes: ["21/25", "26/30", "31/40", "41/50", "51/60", "61/70"],
    packing: ["IQF 1kg", "IQF 500g"],
    featured: true,
    specifications: {
      form: "Peeled Deveined Tail-On (PDTO)",
      treatment: "Sodium Tripolyphosphate",
      glazing: "5-10%",
      packaging: "IQF in retail pack",
    },
    certifications: ["HACCP", "BRC", "IFS"],
    isActive: true,
    order: 5,
  },
  {
    name: "Cuttlefish Whole Cleaned",
    category: "Cephalopods",
    description:
      "Fresh cuttlefish, whole cleaned and ready for cooking. Tender meat with rich flavor.",
    sizes: ["100-200g", "200-300g", "300-500g", "500g+"],
    packing: ["IQF 1kg", "Block 2kg", "Bulk 10kg"],
    featured: false,
    specifications: {
      form: "Whole Cleaned",
      treatment: "Chemical Free",
      glazing: "10%",
      packaging: "Vacuum packed",
    },
    certifications: ["HACCP", "EU Approved"],
    isActive: true,
    order: 6,
  },
  {
    name: "Squid Whole Cleaned",
    category: "Cephalopods",
    description:
      "Premium squid, whole cleaned with tentacles. Versatile for various cooking methods.",
    sizes: ["U5", "5/10", "10/20", "20/40", "40+"],
    packing: ["IQF 1kg", "Block 2kg"],
    featured: true,
    specifications: {
      form: "Whole Cleaned",
      treatment: "Chemical Free",
      glazing: "10-15%",
      packaging: "Poly bag",
    },
    certifications: ["HACCP", "EU Approved", "BRC"],
    isActive: true,
    order: 7,
  },
  {
    name: "Squid Rings",
    category: "Cephalopods",
    description:
      "Pre-cut squid rings for convenience. Perfect for calamari dishes.",
    sizes: ["6-8mm", "8-10mm", "10-12mm"],
    packing: ["IQF 500g", "IQF 1kg"],
    featured: false,
    specifications: {
      form: "Rings",
      treatment: "Chemical Free",
      glazing: "5-10%",
      packaging: "IQF retail pack",
    },
    certifications: ["HACCP", "BRC"],
    isActive: true,
    order: 8,
  },
  {
    name: "Octopus Whole",
    category: "Cephalopods",
    description:
      "Large octopus, whole cleaned. Excellent for Mediterranean and Asian cuisines.",
    sizes: ["500-1000g", "1000-2000g", "2000-3000g", "3000g+"],
    packing: ["IQF 1kg", "Block 3kg"],
    featured: false,
    specifications: {
      form: "Whole",
      treatment: "Chemical Free",
      glazing: "10%",
      packaging: "Individual wrapped",
    },
    certifications: ["HACCP", "EU Approved"],
    isActive: true,
    order: 9,
  },
  {
    name: "Ribbon Fish Whole",
    category: "Fish",
    description:
      "Fresh ribbon fish, known for its delicate flavor and tender meat. Popular in Asian markets.",
    sizes: ["200-300g", "300-500g", "500-800g", "800g+"],
    packing: ["Block 2kg", "Bulk 10kg"],
    featured: false,
    specifications: {
      form: "Whole",
      treatment: "Chemical Free",
      glazing: "15%",
      packaging: "Block frozen",
    },
    certifications: ["HACCP"],
    isActive: true,
    order: 10,
  },
  {
    name: "Indian Mackerel",
    category: "Fish",
    description:
      "Fresh Indian Mackerel, rich in omega-3. Perfect for grilling and frying.",
    sizes: ["6-8 pcs/kg", "8-10 pcs/kg", "10-12 pcs/kg"],
    packing: ["Block 1kg", "Bulk 10kg"],
    featured: false,
    specifications: {
      form: "Whole Round",
      treatment: "Chemical Free",
      glazing: "10-15%",
      packaging: "Block frozen",
    },
    certifications: ["HACCP", "EU Approved"],
    isActive: true,
    order: 11,
  },
  {
    name: "Pomfret White",
    category: "Fish",
    description:
      "Premium white pomfret with fine texture and delicate flavor. Highly valued in fine dining.",
    sizes: ["150-200g", "200-300g", "300-400g", "400g+"],
    packing: ["IQF 500g", "IQF 1kg", "Block 2kg"],
    featured: true,
    specifications: {
      form: "Whole Cleaned",
      treatment: "Chemical Free",
      glazing: "10%",
      packaging: "Individual wrapped",
    },
    certifications: ["HACCP", "EU Approved", "BRC"],
    isActive: true,
    order: 12,
  },
];

const seedProducts = async () => {
  try {
    await connectDB();

    // Clear existing products
    await Product.deleteMany({});
    console.log("Existing products cleared");

    // Upload images to Cloudinary and map to products
    const imageMapping = {
      "Black Tiger Shrimp (HOSO)": ["hoso-shrimp.jpg"],
      "Black Tiger Shrimp (HLSO)": ["hoso-shrimp.jpg", "featured-shrimp.jpg"],
      "Black Tiger Shrimp (PUD)": ["pd-shrimp.jpg"],
      "Vannamei Shrimp (HOSO)": ["featured-shrimp.jpg", "hoso-shrimp.jpg"],
      "Vannamei Shrimp (PDTO)": ["pd-shrimp.jpg", "cooked-shrimp.jpg"],
      "Cuttlefish Whole Cleaned": ["featured-shrimp.jpg"],
      "Squid Whole Cleaned": ["featured-shrimp.jpg"],
      "Squid Rings": ["cooked-shrimp.jpg"],
      "Octopus Whole": ["featured-shrimp.jpg"],
      "Ribbon Fish Whole": ["featured-shrimp.jpg"],
      "Indian Mackerel": ["featured-shrimp.jpg"],
      "Pomfret White": ["featured-shrimp.jpg"],
    };

    // Upload all unique images to Cloudinary
    const uploadedImages = {};
    const uniqueImages = [...new Set(Object.values(imageMapping).flat())];

    console.log("Uploading product images to Cloudinary...");
    for (const imageFile of uniqueImages) {
      try {
        const uploadResult = await uploadProductImage(imageFile, imageFile);
        uploadedImages[imageFile] = uploadResult;
        console.log(`Uploaded ${imageFile} to Cloudinary`);
      } catch (error) {
        console.error(`Failed to upload ${imageFile}:`, error.message);
        // Use a placeholder or skip failed uploads
        uploadedImages[imageFile] = {
          url: "https://via.placeholder.com/400x300/cccccc/666666?text=No+Image",
          publicId: "placeholder"
        };
      }
    }

    // Add images to each product
    const productsWithImages = products.map((product) => {
      const imageFiles = imageMapping[product.name] || ["featured-shrimp.jpg"];
      const productImages = imageFiles.map((filename) => uploadedImages[filename]).filter(Boolean);

      return {
        ...product,
        isFeatured: product.featured, // Sync isFeatured with featured
        images: productImages,
      };
    });

    // Insert products
    await Product.insertMany(productsWithImages);
    console.log(`${products.length} products seeded successfully`);

    mongoose.connection.close();
    console.log("Database connection closed");
  } catch (error) {
    console.error("Error seeding products:", error);
    process.exit(1);
  }
};

seedProducts();
