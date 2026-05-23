import { useEffect, useState } from "react";
import api from "../../services/api";

function AdminMateriales() {
  const [materiales, setMateriales] = useState([]);
  const [clases, setClases] = useState([]);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    clase_id: "",
    titulo: "",
    descripcion: "",
    tipo: "Enlace",
    enlace: "",
    archivo: null
  });

  const cargarDatos = async () => {
    try {
      const resMateriales = await api.get("/materiales");
      const resClases = await api.get("/admin/clases");

      setMateriales(resMateriales.data.data);
      setClases(resClases.data.data.filter((c) => c.estado === "activa"));
    } catch (error) {
      console.error("Error al cargar materiales:", error);
      setMessage("Error al cargar materiales");
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "archivo") {
      setForm({
        ...form,
        archivo: files[0]
      });
    } else {
      setForm({
        ...form,
        [name]: value
      });
    }
  };

  const crearMaterial = async (e) => {
    e.preventDefault();

    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const formData = new FormData();
      formData.append("clase_id", form.clase_id);
      formData.append("profesor_id", user.id);
      formData.append("titulo", form.titulo);
      formData.append("descripcion", form.descripcion);
      formData.append("tipo", form.tipo);

      if (form.tipo === "PDF") {
        if (!form.archivo) {
          setMessage("Debes seleccionar un archivo PDF");
          return;
        }

        formData.append("archivo", form.archivo);
      } else {
        formData.append("enlace", form.enlace);
      }

      const res = await api.post("/materiales", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      setMessage(res.data.message);

      setForm({
        clase_id: "",
        titulo: "",
        descripcion: "",
        tipo: "Enlace",
        enlace: "",
        archivo: null
      });

      e.target.reset();
      cargarDatos();
    } catch (error) {
      setMessage(error.response?.data?.message || "Error al agregar material");
    }
  };

  const eliminarMaterial = async (id) => {
    const confirmacion = window.confirm("¿Deseas eliminar este material?");
    if (!confirmacion) return;

    try {
      await api.delete(`/materiales/${id}`);
      setMessage("Material eliminado correctamente");
      cargarDatos();
    } catch (error) {
      setMessage("Error al eliminar material");
    }
  };

  const abrirMaterial = (m) => {
  if (m.archivo) {
    const archivo = encodeURIComponent(m.archivo);

    window.open(
      `http://localhost:4000/uploads/materiales/${archivo}`,
      "_blank"
    );
  } else if (m.enlace) {
    window.open(m.enlace, "_blank");
  } else {
    alert("Este material no tiene archivo o enlace disponible");
  }
};

  const materialesPorTipo = (tipo) =>
    materiales.filter((m) => m.tipo === tipo).length;

  return (
    <div className="page">
      <div className="container">
        <h1 style={{ marginBottom: "8px" }}>Gestión de Materiales</h1>

        <p style={{ marginBottom: "25px", color: "#cbd5e1" }}>
          Administra recursos de estudio por enlace o archivo PDF.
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
            <h3>Total materiales</h3>
            <p style={{ fontSize: "30px", marginTop: "10px" }}>
              {materiales.length}
            </p>
          </div>

          <div className="card">
            <h3>PDF</h3>
            <p style={{ fontSize: "30px", marginTop: "10px" }}>
              {materialesPorTipo("PDF")}
            </p>
          </div>

          <div className="card">
            <h3>Videos</h3>
            <p style={{ fontSize: "30px", marginTop: "10px" }}>
              {materialesPorTipo("Video")}
            </p>
          </div>

          <div className="card">
            <h3>Enlaces</h3>
            <p style={{ fontSize: "30px", marginTop: "10px" }}>
              {materialesPorTipo("Enlace")}
            </p>
          </div>
        </div>

        <div className="card" style={{ marginBottom: "25px" }}>
          <h3>Agregar nuevo material</h3>

          <form onSubmit={crearMaterial}>
            <div className="grid-cards" style={{ marginTop: "10px" }}>
              <select
                name="clase_id"
                value={form.clase_id}
                onChange={handleChange}
                required
              >
                <option value="">Seleccione una clase</option>
                {clases.map((clase) => (
                  <option key={clase.id} value={clase.id}>
                    {clase.nombre} - {clase.nivel}
                  </option>
                ))}
              </select>

              <input
                type="text"
                name="titulo"
                placeholder="Título del material"
                value={form.titulo}
                onChange={handleChange}
                required
              />

              <select name="tipo" value={form.tipo} onChange={handleChange}>
                <option value="Enlace">Enlace</option>
                <option value="PDF">PDF</option>
                <option value="Video">Video</option>
                <option value="Documento">Documento</option>
              </select>

              {form.tipo === "PDF" ? (
                <input
                  type="file"
                  name="archivo"
                  accept="application/pdf"
                  onChange={handleChange}
                  required
                />
              ) : (
                <input
                  type="url"
                  name="enlace"
                  placeholder="URL del material"
                  value={form.enlace}
                  onChange={handleChange}
                  required
                />
              )}
            </div>

            <textarea
              name="descripcion"
              placeholder="Descripción del material"
              value={form.descripcion}
              onChange={handleChange}
              style={{ minHeight: "100px" }}
            />

            <button type="submit" className="btn-success">
              Agregar material
            </button>
          </form>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: "15px" }}>Materiales publicados</h3>

          {materiales.length === 0 ? (
            <p>No hay materiales publicados.</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Material</th>
                    <th>Clase</th>
                    <th>Tipo</th>
                    <th>Publicado por</th>
                    <th>Fecha</th>
                    <th>Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {materiales.map((m) => (
                    <tr key={m.id}>
                      <td>
                        <strong>{m.titulo}</strong>
                        <br />
                        <small style={{ color: "#cbd5e1" }}>
                          {m.descripcion || "Sin descripción"}
                        </small>
                      </td>

                      <td>{m.clase}</td>

                      <td>
                        <span
                          style={{
                            color: "#38bdf8",
                            background: "rgba(56,189,248,0.12)",
                            padding: "5px 10px",
                            borderRadius: "999px",
                            fontWeight: "bold",
                            fontSize: "13px"
                          }}
                        >
                          {m.tipo}
                        </span>
                      </td>

                      <td>{m.profesor || "Admin"}</td>

                      <td>{m.fecha_subida?.split("T")[0]}</td>

                      <td>
                        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                          <button onClick={() => abrirMaterial(m)}>
                            Abrir
                          </button>

                          <button
                            className="btn-danger"
                            onClick={() => eliminarMaterial(m.id)}
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminMateriales;