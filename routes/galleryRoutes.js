const express = require("express");
const {
  getGalleryImages,
  getGalleryImage,
  createGalleryImage,
  updateGalleryImage,
  deleteGalleryImage,
} = require("../controllers/galleryController");
const { protect, authorize } = require("../middleware/auth");
const upload = require("../middleware/upload");

const router = express.Router();

router
  .route("/")
  .get(getGalleryImages)
  .post(
    protect,
    authorize("admin", "manager"),
    upload.single("image"),
    createGalleryImage
  );

router
  .route("/:id")
  .get(getGalleryImage)
  .put(
    protect,
    authorize("admin", "manager"),
    upload.single("image"),
    updateGalleryImage
  )
  .delete(protect, authorize("admin"), deleteGalleryImage);

module.exports = router;
