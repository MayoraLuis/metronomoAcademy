import { useEffect, useState } from "react";
import api from "../../services/api";

function AdminUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [message, setMessage] = useState("");

  const cargarUsuarios = async () => {
    try {
      const res = await api.get("/admin/usuarios");
      setUsuarios(res.data.data);
    } catch (error) {
      console.error("Error al cargar usuarios:", error);
      setMessage("Error al cargar usuarios");
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const resetPassword = async (usuario) => {
    const nuevaPassword = prompt(
      `Nueva contraseña para ${usuario.nombre}:`,
      "123456"
    );

    if (!nuevaPassword) return;

    try {
      const res = await api.put(
        `/admin/usuarios/${usuario.id}/reset-password`,
        { nuevaPassword }
      );

      setMessage(`${res.data.message} para ${usuario.nombre}`);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Error al resetear contraseña"
      );
    }
  };

  const cambiarEstado = async (usuario) => {
    const nuevoEstado = usuario.estado === "activo" ? "inactivo" : "activo";

    const confirmacion = window.confirm(
      `¿Seguro que deseas ${
        nuevoEstado === "inactivo" ? "desactivar" : "activar"
      } a ${usuario.nombre}?`
    );

    if (!confirmacion) return;

    try {
      const res = await api.put(`/admin/usuarios/${usuario.id}/estado`, {
        estado: nuevoEstado
      });

      setMessage(res.data.message);
      cargarUsuarios();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Error al cambiar estado"
      );
    }
  };

  const getEstadoStyle = (estado) => ({
    color: estado === "activo" ? "#22c55e" : "#ef4444",
    background: estado === "activo" ? "rgba(34,197,94,0.12)" : "rgba(239,68,68,0.12)",
    padding: "5px 10px",
    borderRadius: "999px",
    fontWeight: "bold",
    fontSize: "13px"
  });

  const getRolStyle = (rol) => ({
    color: rol === "profesor" ? "#38bdf8" : "#facc15",
    background: rol === "profesor" ? "rgba(56,189,248,0.12)" : "rgba(250,204,21,0.12)",
    padding: "5px 10px",
    borderRadius: "999px",
    fontWeight: "bold",
    fontSize: "13px"
  });

  return (
    <div className="page">
      <div className="container">
        <h1 style={{ marginBottom: "8px" }}>Gestión de Usuarios</h1>

        <p style={{ marginBottom: "25px", color: "#cbd5e1" }}>
          Administra alumnos y profesores, cambia su estado o restablece sus contraseñas.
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
            <h3>Total usuarios</h3>
            <p style={{ fontSize: "30px", marginTop: "10px" }}>
              {usuarios.length}
            </p>
          </div>

          <div className="card">
            <h3>Profesores</h3>
            <p style={{ fontSize: "30px", marginTop: "10px" }}>
              {usuarios.filter((u) => u.rol === "profesor").length}
            </p>
          </div>

          <div className="card">
            <h3>Alumnos</h3>
            <p style={{ fontSize: "30px", marginTop: "10px" }}>
              {usuarios.filter((u) => u.rol === "alumno").length}
            </p>
          </div>

          <div className="card">
            <h3>Inactivos</h3>
            <p style={{ fontSize: "30px", marginTop: "10px" }}>
              {usuarios.filter((u) => u.estado === "inactivo").length}
            </p>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: "15px" }}>Alumnos y profesores registrados</h3>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Usuario</th>
                  <th>Contacto</th>
                  <th>Rol</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {usuarios.map((usuario) => (
                  <tr key={usuario.id}>
                    <td>{usuario.id}</td>

                    <td>
                      <strong>{usuario.nombre}</strong>
                      <br />
                      <small style={{ color: "#cbd5e1" }}>
                        Registrado: {usuario.fecha_creacion?.split("T")[0]}
                      </small>
                    </td>

                    <td>
                      {usuario.email}
                      <br />
                      <small style={{ color: "#cbd5e1" }}>
                        {usuario.telefono || "Sin teléfono"}
                      </small>
                    </td>

                    <td>
                      <span style={getRolStyle(usuario.rol)}>
                        {usuario.rol}
                      </span>
                    </td>

                    <td>
                      <span style={getEstadoStyle(usuario.estado)}>
                        {usuario.estado}
                      </span>
                    </td>

                    <td>
                      <div
                        style={{
                          display: "flex",
                          gap: "8px",
                          flexWrap: "wrap"
                        }}
                      >
                        <button
                          className="btn-warning"
                          onClick={() => resetPassword(usuario)}
                        >
                          Reset password
                        </button>

                        <button
                          className={
                            usuario.estado === "activo"
                              ? "btn-danger"
                              : "btn-success"
                          }
                          onClick={() => cambiarEstado(usuario)}
                        >
                          {usuario.estado === "activo"
                            ? "Desactivar"
                            : "Activar"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {usuarios.length === 0 && (
              <p style={{ marginTop: "20px" }}>
                No hay alumnos o profesores registrados.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminUsuarios;