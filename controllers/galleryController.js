const GalleryImage = require("../models/GalleryImage");
const { uploadImage, deleteImage } = require("../utils/imageUpload");

// @desc    Get all gallery images
// @route   GET /api/gallery
// @access  Public
exports.getGalleryImages = async (req, res, next) => {
  try {
    const { category, isActive } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (isActive !== undefined) filter.isActive = isActive === "true";

    const images = await GalleryImage.find(filter).sort({
      order: 1,
      createdAt: -1,
    });

    res.status(200).json({
      status: "success",
      results: images.length,
      data: { images },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single gallery image
// @route   GET /api/gallery/:id
// @access  Public
exports.getGalleryImage = async (req, res, next) => {
  try {
    const image = await GalleryImage.findById(req.params.id);

    if (!image) {
      return res.status(404).json({
        status: "error",
        message: "Image not found",
      });
    }

    res.status(200).json({
      status: "success",
      data: { image },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create gallery image
// @route   POST /api/gallery
// @access  Private (Admin/Manager)
exports.createGalleryImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        status: "error",
        message: "Please upload an image",
      });
    }

    const imageData = await uploadImage(
      req.file.buffer,
      "gvr-seafoods/gallery"
    );

    const galleryImage = await GalleryImage.create({
      ...req.body,
      image: imageData,
    });

    res.status(201).json({
      status: "success",
      data: { image: galleryImage },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update gallery image
// @route   PUT /api/gallery/:id
// @access  Private (Admin/Manager)
exports.updateGalleryImage = async (req, res, next) => {
  try {
    let image = await GalleryImage.findById(req.params.id);

    if (!image) {
      return res.status(404).json({
        status: "error",
        message: "Image not found",
      });
    }

    const updateData = req.body;

    // Handle new image upload
    if (req.file) {
      // Delete old image
      await deleteImage(image.image.publicId);

      // Upload new image
      const newImageData = await uploadImage(
        req.file.buffer,
        "gvr-seafoods/gallery"
      );
      updateData.image = newImageData;
    }

    image = await GalleryImage.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      status: "success",
      data: { image },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete gallery image
// @route   DELETE /api/gallery/:id
// @access  Private (Admin)
exports.deleteGalleryImage = async (req, res, next) => {
  try {
    const image = await GalleryImage.findById(req.params.id);

    if (!image) {
      return res.status(404).json({
        status: "error",
        message: "Image not found",
      });
    }

    // Delete image from cloudinary
    await deleteImage(image.image.publicId);

    await image.deleteOne();

    res.status(200).json({
      status: "success",
      message: "Image deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
