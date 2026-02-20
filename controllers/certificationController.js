const Certification = require("../models/Certification");
const { uploadImage, deleteImage } = require("../utils/imageUpload");

// @desc    Get all certifications
// @route   GET /api/certifications
// @access  Public
exports.getCertifications = async (req, res, next) => {
  try {
    const { category, status, isActive } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (status) filter.status = status;
    if (isActive !== undefined) filter.isActive = isActive === "true";

    const certifications = await Certification.find(filter)
      .sort({ order: 1, createdAt: -1 })
      .populate();

    res.status(200).json({
      status: "success",
      results: certifications.length,
      data: { certifications },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single certification
// @route   GET /api/certifications/:id
// @access  Public
exports.getCertification = async (req, res, next) => {
  try {
    const certification = await Certification.findById(req.params.id);

    if (!certification) {
      return res.status(404).json({
        status: "error",
        message: "Certification not found",
      });
    }

    res.status(200).json({
      status: "success",
      data: { certification },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create certification
// @route   POST /api/certifications
// @access  Private (Admin/Manager)
exports.createCertification = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        status: "error",
        message: "Please upload a certificate image",
      });
    }

    const imageData = await uploadImage(
      req.file.buffer,
      "gvr-seafoods/certifications"
    );

    const certification = await Certification.create({
      ...req.body,
      image: imageData,
    });

    res.status(201).json({
      status: "success",
      data: { certification },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update certification
// @route   PUT /api/certifications/:id
// @access  Private (Admin/Manager)
exports.updateCertification = async (req, res, next) => {
  try {
    let certification = await Certification.findById(req.params.id);

    if (!certification) {
      return res.status(404).json({
        status: "error",
        message: "Certification not found",
      });
    }

    const updateData = req.body;

    // Handle new image upload
    if (req.file) {
      // Delete old image
      await deleteImage(certification.image.publicId);

      // Upload new image
      const newImageData = await uploadImage(
        req.file.buffer,
        "gvr-seafoods/certifications"
      );
      updateData.image = newImageData;
    }

    certification = await Certification.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      status: "success",
      data: { certification },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete certification
// @route   DELETE /api/certifications/:id
// @access  Private (Admin/Manager)
exports.deleteCertification = async (req, res, next) => {
  try {
    const certification = await Certification.findById(req.params.id);

    if (!certification) {
      return res.status(404).json({
        status: "error",
        message: "Certification not found",
      });
    }

    // Delete image from cloudinary
    await deleteImage(certification.image.publicId);

    await Certification.findByIdAndDelete(req.params.id);

    res.status(204).json({
      status: "success",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};