const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/authRoutes");
const nivelRoutes = require("./routes/nivelRoutes");
const claseRoutes = require("./routes/claseRoutes");
const horarioRoutes = require("./routes/horarioRoutes");
const reservaRoutes = require("./routes/reservaRoutes");
const pagoRoutes = require("./routes/pagoRoutes");
const adminRoutes = require("./routes/adminRoutes");
const profesorRoutes = require("./routes/profesorRoutes");
const avisoRoutes = require("./routes/avisoRoutes");
const materialRoutes = require("./routes/materialRoutes");
const adminClaseRoutes = require("./routes/adminClaseRoutes");
const adminHorarioRoutes = require("./routes/adminHorarioRoutes");
const recordatorioRoutes = require("./routes/recordatorioRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Servir archivos subidos: PDFs e imágenes
app.use("/uploads", express.static(path.resolve(__dirname, "../uploads")));

app.get("/", (req, res) => {
  res.json({
    message: "API de Metronomo Academy funcionando correctamente"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/niveles", nivelRoutes);
app.use("/api/clases", claseRoutes);
app.use("/api/horarios", horarioRoutes);
app.use("/api/reservas", reservaRoutes);
app.use("/api/pagos", pagoRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/profesor", profesorRoutes);
app.use("/api/avisos", avisoRoutes);
app.use("/api/materiales", materialRoutes);
app.use("/api/admin/clases", adminClaseRoutes);
app.use("/api/admin/horarios", adminHorarioRoutes);
app.use("/api/recordatorios", recordatorioRoutes);

module.exports = app;