const express = require("express");
const router = express.Router();
const {
  getClases,
  getClasesByNivel,
  getClaseById
} = require("../controllers/claseController");

router.get("/", getClases);
router.get("/nivel/:nivelId", getClasesByNivel);
router.get("/:id", getClaseById);

module.exports = router;