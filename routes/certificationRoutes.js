const express = require("express");
const {
  getCertifications,
  getCertification,
  createCertification,
  updateCertification,
  deleteCertification,
} = require("../controllers/certificationController");

const { protect, authorize } = require("../middleware/auth");
const upload = require("../middleware/upload");

const router = express.Router();

// Public routes
router.get("/", getCertifications);
router.get("/:id", getCertification);

// Protected routes (Admin/Manager only)
router.use(protect);
router.use(authorize("admin", "manager"));

router.post("/", upload.single("image"), createCertification);
router.put("/:id", upload.single("image"), updateCertification);
router.delete("/:id", deleteCertification);

module.exports = router;