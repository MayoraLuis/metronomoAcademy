import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

const slides = [
  {
    title: "Aprende música a tu ritmo",
    text: "Clases de guitarra, piano, bajo, canto y más para todos los niveles.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d"
  },
  {
    title: "Profesores especializados",
    text: "Recibe acompañamiento personalizado y material de estudio actualizado.",
    image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0"
  },
  {
    title: "Reserva tus clases en línea",
    text: "Consulta horarios, realiza reservas y da seguimiento a tu progreso.",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f"
  }
];

function Home() {
  const [avisos, setAvisos] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const fetchAvisos = async () => {
      try {
        const res = await api.get("/avisos");
        setAvisos(res.data.data);
      } catch (error) {
        console.error("Error al cargar avisos:", error);
      }
    };

    fetchAvisos();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const slide = slides[currentSlide];

  return (
    <>
      <div className="page">
        <div className="container">
          <section
            className="hero-carousel"
            style={{
              minHeight: "420px",
              borderRadius: "24px",
              overflow: "hidden",
              position: "relative",
              backgroundImage: `linear-gradient(rgba(15,23,42,0.55), rgba(15,23,42,0.88)), url(${slide.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              display: "flex",
              alignItems: "center",
              padding: "40px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.35)"
            }}
          >
            <div style={{ maxWidth: "650px" }}>
              <h1
                style={{
                  fontSize: "44px",
                  marginBottom: "15px",
                  color: "#ffffff",
                  textShadow: "0 2px 8px rgba(0,0,0,0.75)"
                }}
              >
                {slide.title}
              </h1>

              <p
                style={{
                  fontSize: "18px",
                  color: "#ffffff",
                  marginBottom: "25px",
                  textShadow: "0 2px 8px rgba(0,0,0,0.75)"
                }}
              >
                {slide.text}
              </p>

              <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
                <Link to="/registro">
                  <button className="btn-success">Inscribirme</button>
                </Link>

                <Link to="/niveles">
                  <button>Ver clases</button>
                </Link>
              </div>
            </div>

            <div
              style={{
                position: "absolute",
                bottom: "18px",
                left: "40px",
                display: "flex",
                gap: "8px"
              }}
            >
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  style={{
                    minWidth: "12px",
                    width: "12px",
                    height: "12px",
                    padding: 0,
                    borderRadius: "50%",
                    background:
                      index === currentSlide ? "#facc15" : "#94a3b8"
                  }}
                />
              ))}
            </div>
          </section>

          <section className="grid-cards" style={{ marginTop: "30px" }}>
            <div className="card">
              <h3>Clases por nivel</h3>
              <p style={{ marginTop: "10px" }}>
                Básico, intermedio y avanzado para distintos instrumentos.
              </p>
            </div>

            <div className="card">
              <h3>Reservas en línea</h3>
              <p style={{ marginTop: "10px" }}>
                Elige fecha, hora y clase desde la plataforma.
              </p>
            </div>

            <div className="card">
              <h3>Material de estudio</h3>
              <p style={{ marginTop: "10px" }}>
                Accede a guías, videos, documentos y enlaces de práctica.
              </p>
            </div>
          </section>

          <section className="card" style={{ marginTop: "30px" }}>
            <h2>Avisos importantes</h2>

            {avisos.length === 0 ? (
              <p style={{ marginTop: "15px" }}>
                No hay avisos publicados.
              </p>
            ) : (
              <div className="grid-cards" style={{ marginTop: "15px" }}>
                {avisos.map((aviso) => (
                  <div
                    key={aviso.id}
                    className="notice-card"
                    style={{
                      padding: "18px",
                      background: "var(--secondary)",
                      borderRadius: "14px",
                      border: "1px solid var(--border)"
                    }}
                  >
                    <small style={{ color: "var(--gold)" }}>
                      {aviso.fecha_creacion?.split("T")[0]}
                    </small>

                    <h3 style={{ marginTop: "8px" }}>{aviso.titulo}</h3>

                    <p style={{ marginTop: "8px" }}>
                      {aviso.descripcion}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      <footer>
        <div
          className="container"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "25px"
          }}
        >
          <div>
            <h3>Metronomo Academy</h3>
            <p style={{ marginTop: "10px" }}>
              Plataforma web para la gestión académica musical.
            </p>
          </div>

          <div>
            <h4>Enlaces rápidos</h4>
            <p style={{ marginTop: "10px" }}>
              <Link to="/niveles">Clases</Link>
            </p>
            <p style={{ marginTop: "8px" }}>
              <Link to="/login">Iniciar sesión</Link>
            </p>
            <p style={{ marginTop: "8px" }}>
              <Link to="/registro">Registrarse</Link>
            </p>
          </div>

          <div>
            <h4>Contacto</h4>
            <p style={{ marginTop: "10px" }}>
              Correo: info@metronomoacademy.com
            </p>
            <p>Teléfono: 7000-0000</p>
            <p>Horario: Lunes a sábado</p>
          </div>
        </div>

        <p
          style={{
            textAlign: "center",
            marginTop: "30px"
          }}
        >
          © 2026 Metronomo Academy. Todos los derechos reservados.
        </p>
      </footer>
    </>
  );
}

export default Home;