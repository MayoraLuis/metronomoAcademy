const pool = require("../config/db");

const getAvisos = async (req, res) => {
  try {
    const [avisos] = await pool.query(
      "SELECT * FROM avisos WHERE estado = 'activo' ORDER BY fecha_creacion DESC"
    );

    res.json({
      ok: true,
      data: avisos
    });
  } catch (error) {
    console.error("Error al obtener avisos:", error);
    res.status(500).json({
      ok: false,
      message: "Error al obtener avisos"
    });
  }
};

const createAviso = async (req, res) => {
  try {
    const { titulo, descripcion } = req.body;

    if (!titulo || !descripcion) {
      return res.status(400).json({
        ok: false,
        message: "Título y descripción son obligatorios"
      });
    }

    const [result] = await pool.query(
      "INSERT INTO avisos (titulo, descripcion, estado) VALUES (?, ?, 'activo')",
      [titulo, descripcion]
    );

    res.status(201).json({
      ok: true,
      message: "Aviso publicado correctamente",
      avisoId: result.insertId
    });
  } catch (error) {
    console.error("Error al crear aviso:", error);
    res.status(500).json({
      ok: false,
      message: "Error al crear aviso"
    });
  }
};

const deleteAviso = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "UPDATE avisos SET estado = 'inactivo' WHERE id = ?",
      [id]
    );

    res.json({
      ok: true,
      message: "Aviso eliminado correctamente"
    });
  } catch (error) {
    console.error("Error al eliminar aviso:", error);
    res.status(500).json({
      ok: false,
      message: "Error al eliminar aviso"
    });
  }
};

module.exports = {
  getAvisos,
  createAviso,
  deleteAviso
};