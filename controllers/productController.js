const Product = require("../models/Product");
const { uploadImage, deleteImage } = require("../utils/imageUpload");

// @desc    Get all products
// @route   GET /api/products
// @access  Public
exports.getProducts = async (req, res, next) => {
  try {
    const { category, isFeatured, isActive } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (isFeatured) filter.isFeatured = isFeatured === "true";
    if (isActive !== undefined) filter.isActive = isActive === "true";

    const products = await Product.find(filter).sort({
      order: 1,
      createdAt: -1,
    });

    res.status(200).json({
      status: "success",
      results: products.length,
      data: { products },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
exports.getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        status: "error",
        message: "Product not found",
      });
    }

    res.status(200).json({
      status: "success",
      data: { product },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create product
// @route   POST /api/products
// @access  Private (Admin/Manager)
exports.createProduct = async (req, res, next) => {
  try {
    const productData = req.body;

    // Handle image uploads if files are present
    if (req.files && req.files.length > 0) {
      const imagePromises = req.files.map((file) =>
        uploadImage(file.buffer, "gvr-seafoods/products")
      );
      productData.images = await Promise.all(imagePromises);
    }

    const product = await Product.create(productData);

    res.status(201).json({
      status: "success",
      data: { product },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private (Admin/Manager)
exports.updateProduct = async (req, res, next) => {
  try {
    let product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        status: "error",
        message: "Product not found",
      });
    }

    const updateData = req.body;

    // Handle new image uploads
    if (req.files && req.files.length > 0) {
      const imagePromises = req.files.map((file) =>
        uploadImage(file.buffer, "gvr-seafoods/products")
      );
      const newImages = await Promise.all(imagePromises);
      updateData.images = [...(product.images || []), ...newImages];
    }

    product = await Product.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      status: "success",
      data: { product },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private (Admin)
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        status: "error",
        message: "Product not found",
      });
    }

    // Delete images from cloudinary
    if (product.images && product.images.length > 0) {
      await Promise.all(product.images.map((img) => deleteImage(img.publicId)));
    }

    await product.deleteOne();

    res.status(200).json({
      status: "success",
      message: "Product deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
