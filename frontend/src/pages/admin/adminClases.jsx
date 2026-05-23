import { useEffect, useState } from "react";
import api from "../../services/api";

function AdminClases() {
  const [clases, setClases] = useState([]);
  const [niveles, setNiveles] = useState([]);
  const [profesores, setProfesores] = useState([]);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    nivel_id: "",
    profesor_id: "",
    duracion_minutos: 45,
    cupo_maximo: 10,
    imagen: null
  });

  const cargarDatos = async () => {
    try {
      const resClases = await api.get("/admin/clases");
      const resNiveles = await api.get("/niveles");
      const resUsuarios = await api.get("/admin/usuarios");

      setClases(resClases.data.data);
      setNiveles(resNiveles.data.data);
      setProfesores(resUsuarios.data.data.filter((u) => u.rol === "profesor"));
    } catch (error) {
      console.error("Error al cargar datos:", error);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "imagen") {
      setForm({ ...form, imagen: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const crearClase = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      Object.keys(form).forEach((key) => {
        if (form[key]) {
          formData.append(key, form[key]);
        }
      });

      const res = await api.post("/admin/clases", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      setMessage(res.data.message);

      setForm({
        nombre: "",
        descripcion: "",
        nivel_id: "",
        profesor_id: "",
        duracion_minutos: 45,
        cupo_maximo: 10,
        imagen: null
      });

      e.target.reset();
      cargarDatos();
    } catch (error) {
      setMessage(error.response?.data?.message || "Error al crear clase");
    }
  };

  const eliminarClase = async (id) => {
    if (!window.confirm("¿Deseas desactivar esta clase?")) return;

    try {
      await api.delete(`/admin/clases/${id}`);
      setMessage("Clase desactivada correctamente");
      cargarDatos();
    } catch {
      setMessage("Error al desactivar clase");
    }
  };

  const getImagenClase = (imagen) => {
    if (!imagen) {
      return "https://images.unsplash.com/photo-1511379938547-c1f69419868d";
    }
    return imagen.startsWith("http")
      ? imagen
      : `http://localhost:4000/uploads/clases/${imagen}`;
  };

  return (
    <div className="page">
      <div className="container">
        <h1>Gestión de Clases</h1>

        <p style={{ marginBottom: "25px", color: "var(--muted)" }}>
          Administra las clases disponibles.
        </p>

        {message && (
          <p style={{ color: "#38bdf8", fontWeight: "bold" }}>{message}</p>
        )}

        {/* FORMULARIO */}
        <div className="card">
          <h3>Crear nueva clase</h3>

          <form onSubmit={crearClase}>
            <div className="grid-cards">
              <input
                name="nombre"
                placeholder="Nombre"
                value={form.nombre}
                onChange={handleChange}
                required
              />

              <select
                name="nivel_id"
                value={form.nivel_id}
                onChange={handleChange}
                required
              >
                <option value="">Nivel</option>
                {niveles.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.nombre}
                  </option>
                ))}
              </select>

              <select
                name="profesor_id"
                value={form.profesor_id}
                onChange={handleChange}
                required
              >
                <option value="">Profesor</option>
                {profesores.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nombre}
                  </option>
                ))}
              </select>

              <input
                type="number"
                name="duracion_minutos"
                value={form.duracion_minutos}
                onChange={handleChange}
              />

              <input
                type="number"
                name="cupo_maximo"
                value={form.cupo_maximo}
                onChange={handleChange}
              />

              <input type="file" name="imagen" onChange={handleChange} />
            </div>

            <textarea
              name="descripcion"
              value={form.descripcion}
              onChange={handleChange}
            />

            <button className="btn-success">Crear</button>
          </form>
        </div>

        {/* TARJETAS */}
        <div className="grid-cards" style={{ marginTop: "30px" }}>
          {clases.map((c) => (
            <div
              key={c.id}
              className="class-card"
              style={{
                background: "var(--secondary)",
                border: "1px solid var(--border)",
                borderRadius: "16px",
                overflow: "hidden",
                color: "var(--text)"
              }}
            >
              <img
                src={getImagenClase(c.imagen)}
                alt={c.nombre}
                style={{ width: "100%", height: "170px", objectFit: "cover" }}
              />

              <div style={{ padding: "18px" }}>
                <h3>{c.nombre}</h3>

                <p style={{ color: "var(--muted)" }}>
                  {c.descripcion || "Sin descripción"}
                </p>

                <p><strong>Nivel:</strong> {c.nivel}</p>
                <p><strong>Profesor:</strong> {c.profesor}</p>
                <p><strong>Duración:</strong> {c.duracion_minutos} min</p>
                <p><strong>Cupo:</strong> {c.cupo_maximo}</p>

                <p>
                  <strong>Estado:</strong>{" "}
                  <span
                    style={{
                      color: c.estado === "activa" ? "#22c55e" : "#ef4444"
                    }}
                  >
                    {c.estado}
                  </span>
                </p>

                <button
                  className="btn-danger"
                  onClick={() => eliminarClase(c.id)}
                >
                  Desactivar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminClases;