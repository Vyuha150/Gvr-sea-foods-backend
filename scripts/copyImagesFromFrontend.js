const fs = require("fs");
const path = require("path");

const frontendAssetsPath = path.join(__dirname, "../../frontend/src/assets");
const backendUploadsPath = path.join(__dirname, "../uploads");

// Ensure uploads directories exist
const productDir = path.join(backendUploadsPath, "products");
const galleryDir = path.join(backendUploadsPath, "gallery");

[productDir, galleryDir].forEach((dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Product images mapping
const productImages = [
  "pd-shrimp.jpg",
  "hoso-shrimp.jpg",
  "cooked-shrimp.jpg",
  "featured-shrimp.jpg",
  "butterfly-shrimp.jpg",
  "shrimp-skewers.jpg",
];

// Gallery images mapping
const galleryImages = [
  "facility-exterior.jpg",
  "cold-storage.jpg",
  "processing-line.jpg",
  "quality-lab.jpg",
  "pd-shrimp.jpg",
  "hoso-shrimp.jpg",
  "cooked-shrimp.jpg",
  "featured-shrimp.jpg",
  "packaging-line.jpg",
  "iqf-freezer.jpg",
  "export-port.jpg",
  "global-reach.jpg",
  "quality-lab.jpg",
  "processing-line.jpg",
  "about-facility.jpg",
  "heritage-1965.jpg",
];

// Copy product images
console.log("📦 Copying product images...");
productImages.forEach((img) => {
  const sourcePath = path.join(frontendAssetsPath, img);
  const destPath = path.join(productDir, img);

  if (fs.existsSync(sourcePath)) {
    fs.copyFileSync(sourcePath, destPath);
    console.log(`✓ Copied ${img} -> products/${img}`);
  } else {
    console.log(`✗ Source not found: ${img}`);
  }
});

// Copy gallery images
console.log("\n🖼️  Copying gallery images...");
galleryImages.forEach((img, index) => {
  const sourcePath = path.join(frontendAssetsPath, img);
  const destPath = path.join(galleryDir, `gallery-${index + 1}.jpg`);

  if (fs.existsSync(sourcePath)) {
    fs.copyFileSync(sourcePath, destPath);
    console.log(`✓ Copied ${img} -> gallery/gallery-${index + 1}.jpg`);
  } else {
    console.log(`✗ Source not found: ${img}`);
  }
});

console.log("\n✅ All images copied successfully!");
console.log("\n💡 Tip: Restart your backend server to see the images.");
