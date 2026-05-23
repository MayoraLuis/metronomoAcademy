import { useEffect, useState } from "react";
import api from "../../services/api";

function AdminRecordatorios() {
  const [recordatorios, setRecordatorios] = useState([]);

  useEffect(() => {
    const cargarRecordatorios = async () => {
      try {
        const res = await api.get("/recordatorios");
        setRecordatorios(res.data.data);
      } catch (error) {
        console.error("Error al cargar recordatorios:", error);
      }
    };

    cargarRecordatorios();
  }, []);

  const enviarWhatsApp = (r) => {
    if (!r.telefono) {
      alert("Este alumno no tiene teléfono registrado");
      return;
    }

    const telefonoLimpio = r.telefono.replace(/\D/g, "");

    const telefonoFinal = telefonoLimpio.startsWith("503")
      ? telefonoLimpio
      : `503${telefonoLimpio}`;

    const fecha = r.fecha?.split("T")[0];

    const mensaje = `Hola ${r.alumno}, te recordamos que tienes clase de ${r.clase} el día ${fecha} a las ${r.hora}. Tu profesor será ${r.profesor}. Te esperamos en Metronomo Academy.`;

    const url = `https://wa.me/${telefonoFinal}?text=${encodeURIComponent(
      mensaje
    )}`;

    window.open(url, "_blank");
  };

  return (
    <div className="page">
      <div className="container">
        <h1 style={{ marginBottom: "8px" }}>Recordatorios WhatsApp</h1>

        <p style={{ marginBottom: "25px", color: "#cbd5e1" }}>
          Envía recordatorios manuales por WhatsApp a alumnos con reservas confirmadas.
        </p>

        <div className="card">
          <h3 style={{ marginBottom: "15px" }}>Reservas confirmadas</h3>

          {recordatorios.length === 0 ? (
            <p>No hay reservas confirmadas.</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Alumno</th>
                    <th>Teléfono</th>
                    <th>Clase</th>
                    <th>Profesor</th>
                    <th>Fecha</th>
                    <th>Hora</th>
                    <th>Acción</th>
                  </tr>
                </thead>

                <tbody>
                  {recordatorios.map((r) => (
                    <tr key={r.reserva_id}>
                      <td>{r.alumno}</td>
                      <td>{r.telefono || "Sin teléfono"}</td>
                      <td>{r.clase}</td>
                      <td>{r.profesor}</td>
                      <td>{r.fecha?.split("T")[0]}</td>
                      <td>{r.hora}</td>
                      <td>
                        <button
                          className="btn-success"
                          onClick={() => enviarWhatsApp(r)}
                        >
                          Enviar WhatsApp
                        </button>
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

export default AdminRecordatorios;