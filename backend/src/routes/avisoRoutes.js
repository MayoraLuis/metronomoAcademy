const express = require("express");
const router = express.Router();

const {
  getAvisos,
  createAviso,
  deleteAviso
} = require("../controllers/avisoController");

router.get("/", getAvisos);
router.post("/", createAviso);
router.delete("/:id", deleteAviso);

module.exports = router;