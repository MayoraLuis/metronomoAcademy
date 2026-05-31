const pool = require("../config/db");

const getMateriales = async (req, res) => {
  try {
    const [materiales] = await pool.query(`
      SELECT 
        m.id,
        m.titulo,
        m.descripcion,
        m.tipo,
        m.enlace,
        m.archivo,
        m.estado,
        m.fecha_subida,
        c.nombre AS clase,
        u.nombre AS profesor
      FROM materiales m
      INNER JOIN clases c ON m.clase_id = c.id
      LEFT JOIN usuarios u ON m.profesor_id = u.id
      WHERE m.estado = 'activo'
      ORDER BY m.fecha_subida DESC
    `);

    res.json({ ok: true, data: materiales });
  } catch (error) {
    console.error("Error al obtener materiales:", error);
    res.status(500).json({ ok: false, message: "Error al obtener materiales" });
  }
};

const createMaterial = async (req, res) => {
  try {
    const { clase_id, titulo, descripcion, tipo, profesor_id } = req.body;

    let archivo = null;
    let enlace = null;

    if (req.file) {
      archivo = req.file.filename;
    } else {
      enlace = req.body.enlace;
    }

    await pool.query(
      `INSERT INTO materiales 
      (clase_id, titulo, descripcion, tipo, enlace, archivo, profesor_id)
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        clase_id,
        titulo,
        descripcion,
        tipo,
        enlace,
        archivo,
        profesor_id
      ]
    );

    res.json({
      ok: true,
      message: "Material agregado correctamente"
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al crear material" });
  }
};

const deleteMaterial = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "UPDATE materiales SET estado = 'inactivo' WHERE id = ?",
      [id]
    );

    res.json({
      ok: true,
      message: "Material eliminado correctamente"
    });
  } catch (error) {
    console.error("Error al eliminar material:", error);
    res.status(500).json({ ok: false, message: "Error al eliminar material" });
  }
};

const getMaterialesAlumno = async (req, res) => {
  try {
    const { alumnoId } = req.params;

    const [materiales] = await pool.query(`
      SELECT DISTINCT
        m.id,
        m.titulo,
        m.descripcion,
        m.tipo,
        m.enlace,
        m.archivo,
        m.estado,
        m.fecha_subida,
        c.nombre AS clase,
        p.nombre AS profesor
      FROM materiales m
      INNER JOIN clases c ON m.clase_id = c.id
      INNER JOIN reservas r ON r.clase_id = c.id
      LEFT JOIN usuarios p ON m.profesor_id = p.id
      WHERE r.usuario_id = ?
        AND r.estado = 'confirmada'
        AND m.estado = 'activo'
      ORDER BY m.fecha_subida DESC
    `, [alumnoId]);

    res.json({
      ok: true,
      data: materiales
    });
  } catch (error) {
    console.error("Error al obtener materiales del alumno:", error);
    res.status(500).json({
      ok: false,
      message: "Error al obtener materiales del alumno"
    });
  }
};

const getMaterialesProfesor = async (req, res) => {
  try {
    const { profesorId } = req.params;

    const [materiales] = await pool.query(`
      SELECT 
        m.id,
        m.titulo,
        m.descripcion,
        m.tipo,
        m.enlace,
        m.archivo,
        m.fecha_subida,
        c.nombre AS clase
      FROM materiales m
      INNER JOIN clases c ON m.clase_id = c.id
      WHERE m.profesor_id = ? AND m.estado = 'activo'
      ORDER BY m.fecha_subida DESC
    `, [profesorId]);

    res.json({ ok: true, data: materiales });
  } catch (error) {
    console.error("Error al obtener materiales del profesor:", error);
    res.status(500).json({ ok: false, message: "Error al obtener materiales" });
  }
};

module.exports = {
  getMateriales,
  createMaterial,
  deleteMaterial,
  getMaterialesProfesor,
  getMaterialesAlumno
};