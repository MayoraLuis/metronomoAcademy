const pool = require("../config/db");

const getClases = async (req, res) => {
  try {
    const [clases] = await pool.query(`
      SELECT 
        c.id,
        c.nombre,
        c.descripcion,
        c.imagen,
        c.duracion_minutos,
        c.cupo_maximo,
        c.estado,
        n.nombre AS nivel,
        u.nombre AS profesor
      FROM clases c
      INNER JOIN niveles n ON c.nivel_id = n.id
      INNER JOIN usuarios u ON c.profesor_id = u.id
      ORDER BY c.id ASC
    `);

    res.json({
      ok: true,
      data: clases
    });
  } catch (error) {
    console.error("Error al obtener clases:", error);
    res.status(500).json({
      ok: false,
      message: "Error interno del servidor"
    });
  }
};

const getClasesByNivel = async (req, res) => {
  try {
    const { nivelId } = req.params;

    const [clases] = await pool.query(`
      SELECT 
        c.id,
        c.nombre,
        c.descripcion,
        c.imagen,
        c.duracion_minutos,
        c.cupo_maximo,
        c.estado,
        n.nombre AS nivel,
        u.nombre AS profesor
      FROM clases c
      INNER JOIN niveles n ON c.nivel_id = n.id
      INNER JOIN usuarios u ON c.profesor_id = u.id
      WHERE c.nivel_id = ?
      ORDER BY c.id ASC
    `, [nivelId]);

    res.json({
      ok: true,
      data: clases
    });
  } catch (error) {
    console.error("Error al obtener clases por nivel:", error);
    res.status(500).json({
      ok: false,
      message: "Error interno del servidor"
    });
  }
};

const getClaseById = async (req, res) => {
  try {
    const { id } = req.params;

    const [clases] = await pool.query(`
      SELECT 
        c.id,
        c.nombre,
        c.descripcion,
        c.imagen,
        c.duracion_minutos,
        c.cupo_maximo,
        c.estado,
        n.nombre AS nivel,
        u.nombre AS profesor
      FROM clases c
      INNER JOIN niveles n ON c.nivel_id = n.id
      INNER JOIN usuarios u ON c.profesor_id = u.id
      WHERE c.id = ?
    `, [id]);

    if (clases.length === 0) {
      return res.status(404).json({
        ok: false,
        message: "Clase no encontrada"
      });
    }

    res.json({
      ok: true,
      data: clases[0]
    });
  } catch (error) {
    console.error("Error al obtener clase:", error);
    res.status(500).json({
      ok: false,
      message: "Error interno del servidor"
    });
  }
};

module.exports = {
  getClases,
  getClasesByNivel,
  getClaseById
};