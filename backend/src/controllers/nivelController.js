const pool = require("../config/db");

const getNiveles = async (req, res) => {
  try {
    const [niveles] = await pool.query(
      "SELECT * FROM niveles ORDER BY id ASC"
    );

    res.json({
      ok: true,
      data: niveles
    });
  } catch (error) {
    console.error("Error al obtener niveles:", error);
    res.status(500).json({
      ok: false,
      message: "Error interno del servidor"
    });
  }
};

module.exports = {
  getNiveles
};