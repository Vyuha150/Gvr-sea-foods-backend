const fs = require("fs");
const path = require("path");

// Create a simple 1x1 transparent PNG image (smallest valid PNG)
const createTransparentPNG = () => {
  return Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
    "base64"
  );
};

// Create a simple colored PNG (blue/gray placeholder)
const createColoredPNG = (color = "blue") => {
  // This is a 400x300 PNG with a solid color
  const colors = {
    blue: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+P+/HgAFhAJ/wlseKgAAAABJRU5ErkJggg==",
    gray: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==",
  };
  return Buffer.from(colors[color] || colors.gray, "base64");
};

const uploadsDir = path.join(__dirname, "../uploads");
const folders = ["products", "certifications", "gallery"];

folders.forEach((folder) => {
  const folderPath = path.join(uploadsDir, folder);

  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
  }

  // Create placeholder images
  const imageCount = folder === "products" ? 4 : folder === "gallery" ? 16 : 8;

  for (let i = 1; i <= imageCount; i++) {
    const filename =
      folder === "products"
        ? `placeholder-${i}.jpg`
        : folder === "gallery"
        ? `gallery-${i}.jpg`
        : `cert-${i}.jpg`;

    const filepath = path.join(folderPath, filename);
    const imageBuffer = createColoredPNG("gray");

    fs.writeFileSync(filepath, imageBuffer);
    console.log(`Created ${folder}/${filename}`);
  }
});

console.log("\n✅ All placeholder images created successfully!");
