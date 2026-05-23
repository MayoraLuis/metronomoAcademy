const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  try {
    const { nombre, email, telefono, password, rol } = req.body;

    if (!nombre || !email || !password || !rol) {
      return res.status(400).json({
        ok: false,
        message: "Todos los campos obligatorios deben completarse"
      });
    }

    const [existingUser] = await pool.query(
      "SELECT id FROM usuarios WHERE email = ?",
      [email]
    );

    if (existingUser.length > 0) {
      return res.status(409).json({
        ok: false,
        message: "El correo ya está registrado"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await pool.query(
      `INSERT INTO usuarios (nombre, email, telefono, password, rol, estado)
       VALUES (?, ?, ?, ?, ?, 'activo')`,
      [nombre, email, telefono || null, hashedPassword, rol]
    );

    res.status(201).json({
      ok: true,
      message: "Usuario registrado correctamente",
      userId: result.insertId
    });
  } catch (error) {
    console.error("Error en register:", error);
    res.status(500).json({
      ok: false,
      message: "Error interno del servidor"
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [users] = await pool.query(
      "SELECT * FROM usuarios WHERE email = ? AND estado = 'activo'",
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({
        ok: false,
        message: "Credenciales inválidas"
      });
    }

    const user = users[0];

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({
        ok: false,
        message: "Credenciales inválidas"
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        rol: user.rol
      },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    res.json({
      ok: true,
      message: "Inicio de sesión exitoso",
      token,
      user: {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        rol: user.rol
      }
    });
  } catch (error) {
    console.error("Error en login:", error);
    res.status(500).json({
      ok: false,
      message: "Error interno del servidor"
    });
  }
};

module.exports = {
  register,
  login
};