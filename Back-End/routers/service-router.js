const express = require("express");
const router = express.Router();

const {
  createService,
  getAllServices,
  getPublicServices,
  deleteService,
  updateService,
} = require("../controllers/service-controller");

// ADMIN ROUTES
router.post("/admin/services", createService);

router.get("/admin/services", getAllServices);

router.put("/admin/services/:id", updateService);

router.delete("/admin/services/:id", deleteService);

// USER ROUTE
router.get("/services", getPublicServices);

module.exports = router;