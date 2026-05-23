const bcrypt = require("bcrypt");
const pool = require("./src/config/db");

async function seed() {
  try {
    const password = await bcrypt.hash("123456", 10);

    // Usuarios
    await pool.query(`
      INSERT INTO usuarios (nombre, email, password, rol, telefono, estado)
      VALUES 
      ('Admin Principal', 'admin@metronomo.com', ?, 'admin', '70000001', 'activo'),
      ('Maria Lopez', 'mlopez@gmail.com', ?, 'profesor', '70000002', 'activo'),
      ('Carlos Ramirez', 'cramirez@gmail.com', ?, 'profesor', '70000003', 'activo'),
      ('Luis Alumno', 'alumno@metronomo.com', ?, 'alumno', '70000004', 'activo'),
      ('Ana Martinez', 'ana@gmail.com', ?, 'alumno', '70000005', 'activo')
    `, [password, password, password, password, password]);

    // Clases
    await pool.query(`
      INSERT INTO clases 
      (nombre, descripcion, nivel_id, profesor_id, duracion_minutos, cupo_maximo, imagen, estado)
      VALUES
      ('Guitarra Básica', 'Aprende acordes, ritmo y canciones sencillas.', 1, 2, 45, 10, '', 'activa'),
      ('Piano Inicial', 'Introducción al teclado, lectura y técnica básica.', 1, 3, 45, 8, '', 'activa'),
      ('Bajo Eléctrico', 'Fundamentos de ritmo, groove y acompañamiento.', 1, 2, 45, 8, '', 'activa'),
      ('Canto Intermedio', 'Técnica vocal, respiración y afinación.', 2, 3, 60, 10, '', 'activa')
    `);

    // Horarios
    await pool.query(`
      INSERT INTO horarios (clase_id, fecha, hora, cupos_disponibles, estado)
      VALUES
      (1, '2026-06-10', '15:00:00', 10, 'disponible'),
      (1, '2026-06-12', '16:00:00', 10, 'disponible'),
      (2, '2026-06-11', '14:00:00', 8, 'disponible'),
      (3, '2026-06-13', '10:00:00', 8, 'disponible'),
      (4, '2026-06-14', '09:00:00', 10, 'disponible')
    `);

    // Avisos
    await pool.query(`
      INSERT INTO avisos (titulo, descripcion, estado)
      VALUES
      ('Bienvenidos a Metronomo Academy', 'Ya puedes reservar tus clases desde la plataforma.', 'activo'),
      ('Recital mensual', 'El recital de estudiantes se realizará el próximo sábado.', 'activo')
    `);

    console.log("Data insertada correctamente ✅");
    console.log("Usuarios de prueba:");
    console.log("Admin: admin@metronomo.com / 123456");
    console.log("Profesor: mlopez@gmail.com / 123456");
    console.log("Alumno: alumno@metronomo.com / 123456");

    process.exit();
  } catch (error) {
    console.error("Error insertando data:", error);
    process.exit(1);
  }
}

seed();