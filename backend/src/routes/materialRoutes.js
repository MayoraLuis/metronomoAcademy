const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

const {
  getMateriales,
  createMaterial,
  deleteMaterial,
  getMaterialesProfesor,
  getMaterialesAlumno
} = require("../controllers/materialController");

router.get("/", getMateriales);
router.post("/", upload.single("archivo"), createMaterial);
router.delete("/:id", deleteMaterial);
router.get("/profesor/:profesorId", getMaterialesProfesor);
router.get("/alumno/:alumnoId", getMaterialesAlumno);

module.exports = router;