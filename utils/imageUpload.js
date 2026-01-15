const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, "../uploads");
const productsDir = path.join(uploadsDir, "products");
const certificationsDir = path.join(uploadsDir, "certifications");
const galleryDir = path.join(uploadsDir, "gallery");

[uploadsDir, productsDir, certificationsDir, galleryDir].forEach((dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Upload image to local storage
exports.uploadImage = async (fileBuffer, folder = "products") => {
  try {
    const fileExt = ".jpg"; // Default to jpg, can be enhanced to detect from buffer
    const fileName = `${crypto.randomUUID()}${fileExt}`;
    const folderPath = path.join(uploadsDir, folder);
    const filePath = path.join(folderPath, fileName);

    // Ensure folder exists
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }

    // Write file to disk
    await fs.promises.writeFile(filePath, fileBuffer);

    // Return URL path (relative to server)
    return {
      url: `/uploads/${folder}/${fileName}`,
      publicId: fileName,
    };
  } catch (error) {
    console.error("Error uploading image:", error);
    throw error;
  }
};

// Delete image from local storage
exports.deleteImage = async (publicId, folder = "products") => {
  try {
    const filePath = path.join(uploadsDir, folder, publicId);
    if (fs.existsSync(filePath)) {
      await fs.promises.unlink(filePath);
      return true;
    }
    return false;
  } catch (error) {
    console.error("Error deleting image:", error);
    return false;
  }
};
