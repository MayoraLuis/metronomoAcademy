const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

const {
  getAdminClases,
  createAdminClase,
  updateAdminClase,
  deleteAdminClase
} = require("../controllers/adminClaseController");

router.get("/", getAdminClases);
router.post("/", upload.single("imagen"), createAdminClase);
router.put("/:id", upload.single("imagen"), updateAdminClase);
router.delete("/:id", deleteAdminClase);

module.exports = router;