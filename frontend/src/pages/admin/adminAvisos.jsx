import { useEffect, useState } from "react";
import api from "../../services/api";

function AdminAvisos() {
  const [avisos, setAvisos] = useState([]);
  const [form, setForm] = useState({
    titulo: "",
    descripcion: ""
  });
  const [message, setMessage] = useState("");

  const cargarAvisos = async () => {
    try {
      const res = await api.get("/avisos");
      setAvisos(res.data.data);
    } catch (error) {
      console.error("Error al cargar avisos:", error);
      setMessage("Error al cargar avisos");
    }
  };

  useEffect(() => {
    cargarAvisos();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const crearAviso = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/avisos", form);
      setMessage(res.data.message);

      setForm({
        titulo: "",
        descripcion: ""
      });

      cargarAvisos();
    } catch (error) {
      setMessage(error.response?.data?.message || "Error al publicar aviso");
    }
  };

  const eliminarAviso = async (id) => {
    const confirmacion = window.confirm("¿Deseas eliminar este aviso?");
    if (!confirmacion) return;

    try {
      await api.delete(`/avisos/${id}`);
      setMessage("Aviso eliminado correctamente");
      cargarAvisos();
    } catch (error) {
      console.error("Error al eliminar aviso:", error);
      setMessage("Error al eliminar aviso");
    }
  };

  return (
    <div className="page">
      <div className="container">
        <h1 style={{ marginBottom: "8px" }}>Gestión de Avisos</h1>

        <p style={{ marginBottom: "25px", color: "#cbd5e1" }}>
          Publica comunicados importantes para estudiantes, padres y profesores.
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

        <div className="grid-cards" style={{ marginBottom: "25px" }}>
          <div className="card">
            <h3>Avisos activos</h3>
            <p style={{ fontSize: "30px", marginTop: "10px" }}>
              {avisos.length}
            </p>
          </div>

          <div className="card">
            <h3>Última publicación</h3>
            <p style={{ marginTop: "10px", color: "#cbd5e1" }}>
              {avisos.length > 0
                ? avisos[0].fecha_creacion?.split("T")[0]
                : "Sin avisos"}
            </p>
          </div>
        </div>

        <div className="card" style={{ marginBottom: "25px" }}>
          <h3>Publicar nuevo aviso</h3>

          <form onSubmit={crearAviso}>
            <input
              type="text"
              name="titulo"
              placeholder="Título del aviso"
              value={form.titulo}
              onChange={handleChange}
              required
            />

            <textarea
              name="descripcion"
              placeholder="Descripción del aviso"
              value={form.descripcion}
              onChange={handleChange}
              required
              style={{ minHeight: "120px" }}
            />

            <button type="submit" className="btn-success">
              Publicar aviso
            </button>
          </form>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: "15px" }}>Avisos publicados</h3>

          {avisos.length === 0 ? (
            <p>No hay avisos activos.</p>
          ) : (
            <div className="grid-cards">
              {avisos.map((aviso) => (
                <div
                  key={aviso.id}
                  style={{
                    background: "#0f172a",
                    padding: "18px",
                    borderRadius: "14px",
                    border: "1px solid #334155"
                  }}
                >
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#38bdf8",
                      marginBottom: "8px"
                    }}
                  >
                    {aviso.fecha_creacion?.split("T")[0]}
                  </p>

                  <h4 style={{ marginBottom: "10px" }}>{aviso.titulo}</h4>

                  <p style={{ color: "#cbd5e1", marginBottom: "15px" }}>
                    {aviso.descripcion}
                  </p>

                  <button
                    className="btn-danger"
                    onClick={() => eliminarAviso(aviso.id)}
                  >
                    Eliminar
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminAvisos;