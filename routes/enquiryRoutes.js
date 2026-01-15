const express = require("express");
const {
  getEnquiries,
  getEnquiry,
  createEnquiry,
  updateEnquiry,
  deleteEnquiry,
} = require("../controllers/enquiryController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.route("/").get(protect, getEnquiries).post(createEnquiry);

router
  .route("/:id")
  .get(protect, getEnquiry)
  .put(protect, authorize("admin", "manager", "staff"), updateEnquiry)
  .delete(protect, authorize("admin"), deleteEnquiry);

module.exports = router;
