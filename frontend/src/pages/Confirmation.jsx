import { useParams, Link } from "react-router-dom";

function Confirmation() {
  const { reservaId } = useParams();

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: "600px" }}>
        <div className="card">
          <h2>Reserva Confirmada</h2>

          <p style={{ marginTop: "15px" }}>
            Tu pago fue procesado correctamente y tu reserva quedó confirmada.
          </p>

          <p style={{ marginTop: "10px" }}>
            <strong>Número de reserva:</strong> #{reservaId}
          </p>

          <div style={{ marginTop: "25px", display: "flex", gap: "15px", flexWrap: "wrap" }}>
            <Link to="/niveles">
              <button>Reservar otra clase</button>
            </Link>

            <Link to="/">
              <button>Ir al inicio</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Confirmation;