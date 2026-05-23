const pool = require("../config/db");
const ExcelJS = require("exceljs");
const bcrypt = require("bcrypt");

const getDashboard = async (req, res) => {
  try {
    const [[usuarios]] = await pool.query("SELECT COUNT(*) AS total FROM usuarios");
    const [[profesores]] = await pool.query("SELECT COUNT(*) AS total FROM usuarios WHERE rol = 'profesor'");
    const [[alumnos]] = await pool.query("SELECT COUNT(*) AS total FROM usuarios WHERE rol = 'alumno'");
    const [[admins]] = await pool.query("SELECT COUNT(*) AS total FROM usuarios WHERE rol = 'admin'");
    const [[clases]] = await pool.query("SELECT COUNT(*) AS total FROM clases");
    const [[reservas]] = await pool.query("SELECT COUNT(*) AS total FROM reservas");
    const [[pagos]] = await pool.query("SELECT COALESCE(SUM(monto), 0) AS total FROM pagos WHERE estado = 'pagado'");

    const [reservasPorEstado] = await pool.query(`
      SELECT estado, COUNT(*) AS total
      FROM reservas
      GROUP BY estado
    `);

    const [usuariosPorRol] = await pool.query(`
      SELECT rol, COUNT(*) AS total
      FROM usuarios
      GROUP BY rol
    `);

    const [pagosPorMetodo] = await pool.query(`
      SELECT metodo_pago, COUNT(*) AS total
      FROM pagos
      GROUP BY metodo_pago
    `);

    res.json({
      ok: true,
      data: {
        totalUsuarios: usuarios.total,
        totalProfesores: profesores.total,
        totalAlumnos: alumnos.total,
        totalAdmins: admins.total,
        totalClases: clases.total,
        totalReservas: reservas.total,
        totalIngresos: pagos.total,
        reservasPorEstado,
        usuariosPorRol,
        pagosPorMetodo
      }
    });
  } catch (error) {
    console.error("Error dashboard:", error);
    res.status(500).json({
      ok: false,
      message: "Error interno del servidor"
    });
  }
};


const cambiarEstadoUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado } = req.body;

    if (!estado || !["activo", "inactivo"].includes(estado)) {
      return res.status(400).json({
        ok: false,
        message: "Estado inválido"
      });
    }

    const [usuarios] = await pool.query(
      "SELECT id, rol FROM usuarios WHERE id = ? AND rol IN ('alumno', 'profesor')",
      [id]
    );

    if (usuarios.length === 0) {
      return res.status(404).json({
        ok: false,
        message: "Usuario no encontrado o no permitido"
      });
    }

    await pool.query(
      "UPDATE usuarios SET estado = ? WHERE id = ?",
      [estado, id]
    );

    res.json({
      ok: true,
      message: `Usuario actualizado a estado ${estado}`
    });
  } catch (error) {
    console.error("Error al cambiar estado:", error);
    res.status(500).json({
      ok: false,
      message: "Error al cambiar estado del usuario"
    });
  }
};

const getUsuariosGestion = async (req, res) => {
  try {
    const [usuarios] = await pool.query(`
      SELECT id, nombre, email, telefono, rol, estado, fecha_creacion
      FROM usuarios
      WHERE rol IN ('alumno', 'profesor')
      ORDER BY rol ASC, nombre ASC
    `);

    res.json({
      ok: true,
      data: usuarios
    });
  } catch (error) {
    console.error("Error al obtener usuarios:", error);
    res.status(500).json({
      ok: false,
      message: "Error al obtener usuarios"
    });
  }
};

const resetUserPassword = async (req, res) => {
  try {
    const { id } = req.params;
    const { nuevaPassword } = req.body;

    if (!nuevaPassword) {
      return res.status(400).json({
        ok: false,
        message: "La nueva contraseña es obligatoria"
      });
    }

    const [usuarios] = await pool.query(
      "SELECT id, rol FROM usuarios WHERE id = ? AND rol IN ('alumno', 'profesor')",
      [id]
    );

    if (usuarios.length === 0) {
      return res.status(404).json({
        ok: false,
        message: "Usuario no encontrado o no permitido"
      });
    }

    const hashedPassword = await bcrypt.hash(nuevaPassword, 10);

    await pool.query(
      "UPDATE usuarios SET password = ? WHERE id = ?",
      [hashedPassword, id]
    );

    res.json({
      ok: true,
      message: "Contraseña actualizada correctamente"
    });
  } catch (error) {
    console.error("Error al resetear contraseña:", error);
    res.status(500).json({
      ok: false,
      message: "Error al resetear contraseña"
    });
  }
};

const exportKpisExcel = async (req, res) => {
  try {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("KPIs");

    sheet.columns = [
      { header: "Indicador", key: "indicador", width: 35 },
      { header: "Valor", key: "valor", width: 20 }
    ];

    const [[usuarios]] = await pool.query("SELECT COUNT(*) AS total FROM usuarios");
    const [[alumnos]] = await pool.query("SELECT COUNT(*) AS total FROM usuarios WHERE rol = 'alumno'");
    const [[profesores]] = await pool.query("SELECT COUNT(*) AS total FROM usuarios WHERE rol = 'profesor'");
    const [[admins]] = await pool.query("SELECT COUNT(*) AS total FROM usuarios WHERE rol = 'admin'");
    const [[clases]] = await pool.query("SELECT COUNT(*) AS total FROM clases");
    const [[reservas]] = await pool.query("SELECT COUNT(*) AS total FROM reservas");
    const [[reservasConfirmadas]] = await pool.query("SELECT COUNT(*) AS total FROM reservas WHERE estado = 'confirmada'");
    const [[pagos]] = await pool.query("SELECT COALESCE(SUM(monto), 0) AS total FROM pagos WHERE estado = 'pagado'");

    sheet.addRows([
      { indicador: "Total de usuarios", valor: usuarios.total },
      { indicador: "Total de alumnos", valor: alumnos.total },
      { indicador: "Total de profesores", valor: profesores.total },
      { indicador: "Total de administradores", valor: admins.total },
      { indicador: "Total de clases", valor: clases.total },
      { indicador: "Total de reservas", valor: reservas.total },
      { indicador: "Reservas confirmadas", valor: reservasConfirmadas.total },
      { indicador: "Ingresos totales", valor: Number(pagos.total) }
    ]);

    sheet.getRow(1).font = { bold: true };

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    res.setHeader(
      "Content-Disposition",
      'attachment; filename="kpis_metronomo_academy.xlsx"'
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error("Error al exportar KPIs:", error);
    res.status(500).json({
      ok: false,
      message: "Error al generar el archivo Excel"
    });
  }
};

module.exports = {
  getDashboard,
  getUsuariosGestion,
  resetUserPassword,
  exportKpisExcel,
  cambiarEstadoUsuario
};