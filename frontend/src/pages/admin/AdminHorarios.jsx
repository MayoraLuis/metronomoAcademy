import { useEffect, useState } from "react";
import api from "../../services/api";

function AdminHorarios() {
  const [horarios, setHorarios] = useState([]);
  const [clases, setClases] = useState([]);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    clase_id: "",
    fecha: "",
    hora: "",
    cupos_disponibles: 10
  });

  const cargarDatos = async () => {
    try {
      const resHorarios = await api.get("/admin/horarios");
      const resClases = await api.get("/admin/clases");

      setHorarios(resHorarios.data.data);
      setClases(resClases.data.data.filter((c) => c.estado === "activa" || c.estado === "activo"));
    } catch (error) {
      console.error("Error al cargar datos:", error);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const crearHorario = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/admin/horarios", form);
      setMessage(res.data.message);

      setForm({
        clase_id: "",
        fecha: "",
        hora: "",
        cupos_disponibles: 10
      });

      cargarDatos();
    } catch (error) {
      setMessage(error.response?.data?.message || "Error al crear horario");
    }
  };

  const eliminarHorario = async (id) => {
    const confirmacion = window.confirm("¿Deseas desactivar este horario?");
    if (!confirmacion) return;

    try {
      await api.delete(`/admin/horarios/${id}`);
      setMessage("Horario desactivado correctamente");
      cargarDatos();
    } catch (error) {
      setMessage("Error al desactivar horario");
    }
  };

  return (
    <div className="page">
      <div className="container">
        <h1 style={{ marginBottom: "8px" }}>Gestión de Horarios</h1>

        <p style={{ marginBottom: "25px", color: "#cbd5e1" }}>
          Administra fechas, horas y cupos disponibles para cada clase.
        </p>

        {message && (
          <p
            style={{
              marginBottom: "20px",
              color: "#38bdf8",
              fontWeight: "bold"
            }}
          >
            {message}
          </p>
        )}

        <div className="card" style={{ marginBottom: "25px" }}>
          <h3>Crear nuevo horario</h3>

          <form onSubmit={crearHorario}>
            <div className="grid-cards" style={{ marginTop: "10px" }}>
              <select
                name="clase_id"
                value={form.clase_id}
                onChange={handleChange}
                required
              >
                <option value="">Seleccione clase</option>
                {clases.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nombre} - {c.nivel}
                  </option>
                ))}
              </select>

              <input
                type="date"
                name="fecha"
                value={form.fecha}
                onChange={handleChange}
                required
              />

              <input
                type="time"
                name="hora"
                value={form.hora}
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="cupos_disponibles"
                placeholder="Cupos disponibles"
                value={form.cupos_disponibles}
                onChange={handleChange}
                min="1"
                required
              />
            </div>

            <button type="submit" className="btn-success">
              Crear horario
            </button>
          </form>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: "15px" }}>Horarios registrados</h3>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Clase</th>
                  <th>Fecha</th>
                  <th>Hora</th>
                  <th>Cupos</th>
                  <th>Estado</th>
                  <th>Acción</th>
                </tr>
              </thead>

              <tbody>
                {horarios.map((h) => (
                  <tr key={h.id}>
                    <td>
                      <strong>{h.clase}</strong>
                    </td>

                    <td>{h.fecha?.split("T")[0]}</td>

                    <td>{h.hora}</td>

                    <td>{h.cupos_disponibles}</td>

                    <td>
                      <span
                        style={{
                          color:
                            h.estado === "disponible"
                              ? "#22c55e"
                              : "#ef4444",
                          fontWeight: "bold"
                        }}
                      >
                        {h.estado}
                      </span>
                    </td>

                    <td>
                      <button
                        className="btn-danger"
                        onClick={() => eliminarHorario(h.id)}
                      >
                        Desactivar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {horarios.length === 0 && (
              <p style={{ marginTop: "20px" }}>
                No hay horarios registrados.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminHorarios;