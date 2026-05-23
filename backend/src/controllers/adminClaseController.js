const pool = require("../config/db");

const getAdminClases = async (req, res) => {
  try {
    const [clases] = await pool.query(`
      SELECT 
        c.id,
        c.nombre,
        c.descripcion,
        c.imagen,
        c.nivel_id,
        c.profesor_id,
        c.duracion_minutos,
        c.cupo_maximo,
        c.estado,
        n.nombre AS nivel,
        u.nombre AS profesor
      FROM clases c
      INNER JOIN niveles n ON c.nivel_id = n.id
      INNER JOIN usuarios u ON c.profesor_id = u.id
      ORDER BY c.id DESC
    `);

    res.json({ ok: true, data: clases });
  } catch (error) {
    console.error("Error al obtener clases admin:", error);
    res.status(500).json({ ok: false, message: "Error al obtener clases" });
  }
};

const createAdminClase = async (req, res) => {
  try {
    const {
      nombre,
      descripcion,
      nivel_id,
      profesor_id,
      duracion_minutos,
      cupo_maximo
    } = req.body;

    if (!nombre || !nivel_id || !profesor_id) {
      return res.status(400).json({
        ok: false,
        message: "Nombre, nivel y profesor son obligatorios"
      });
    }

    const imagen = req.file ? req.file.filename : "";

    const [result] = await pool.query(
      `INSERT INTO clases 
       (nombre, descripcion, imagen, nivel_id, profesor_id, duracion_minutos, cupo_maximo, estado)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'activa')`,
      [
        nombre,
        descripcion || "",
        imagen,
        nivel_id,
        profesor_id,
        duracion_minutos || 45,
        cupo_maximo || 10
      ]
    );

    res.status(201).json({
      ok: true,
      message: "Clase creada correctamente",
      claseId: result.insertId
    });
  } catch (error) {
    console.error("Error al crear clase:", error);
    res.status(500).json({ ok: false, message: "Error al crear clase" });
  }
};

const updateAdminClase = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      nombre,
      descripcion,
      nivel_id,
      profesor_id,
      duracion_minutos,
      cupo_maximo,
      estado
    } = req.body;

    const [claseActual] = await pool.query(
      "SELECT imagen FROM clases WHERE id = ?",
      [id]
    );

    if (claseActual.length === 0) {
      return res.status(404).json({
        ok: false,
        message: "Clase no encontrada"
      });
    }

    const imagen = req.file ? req.file.filename : claseActual[0].imagen;

    await pool.query(
      `UPDATE clases
       SET nombre = ?, descripcion = ?, imagen = ?, nivel_id = ?, profesor_id = ?,
           duracion_minutos = ?, cupo_maximo = ?, estado = ?
       WHERE id = ?`,
      [
        nombre,
        descripcion || "",
        imagen,
        nivel_id,
        profesor_id,
        duracion_minutos || 45,
        cupo_maximo || 10,
        estado || "activa",
        id
      ]
    );

    res.json({
      ok: true,
      message: "Clase actualizada correctamente"
    });
  } catch (error) {
    console.error("Error al actualizar clase:", error);
    res.status(500).json({ ok: false, message: "Error al actualizar clase" });
  }
};

const deleteAdminClase = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "UPDATE clases SET estado = 'inactiva' WHERE id = ?",
      [id]
    );

    res.json({
      ok: true,
      message: "Clase desactivada correctamente"
    });
  } catch (error) {
    console.error("Error al eliminar clase:", error);
    res.status(500).json({ ok: false, message: "Error al eliminar clase" });
  }
};

module.exports = {
  getAdminClases,
  createAdminClase,
  updateAdminClase,
  deleteAdminClase
};