import { useEffect, useState } from "react";

import DashboardCard from "../components/DashboardCard";

import { obtenerEventos } from "../services/eventosService";
import { obtenerParticipantes } from "../services/participantesService";
import { obtenerInscripciones } from "../services/inscripcionesService";

function Home() {
  const [resumen, setResumen] = useState({
    eventos: 0,
    participantes: 0,
    inscripciones: 0,
  });

  const [proximoEvento, setProximoEvento] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargarDashboard = async () => {
      try {
        setCargando(true);
        setError("");

        const [eventos, participantes, inscripciones] =
          await Promise.all([
            obtenerEventos(),
            obtenerParticipantes(),
            obtenerInscripciones(),
          ]);

        setResumen({
          eventos: eventos.length,
          participantes: participantes.length,
          inscripciones: inscripciones.length,
        });

        const hoy = new Date();

        const eventosFuturos = eventos
          .filter((evento) => {
            if (!evento.fecha) {
              return false;
            }

            const fechaEvento = new Date(
              `${evento.fecha}T${evento.hora || "00:00"}`
            );

            return fechaEvento >= hoy;
          })
          .sort((a, b) => {
            const fechaA = new Date(
              `${a.fecha}T${a.hora || "00:00"}`
            );

            const fechaB = new Date(
              `${b.fecha}T${b.hora || "00:00"}`
            );

            return fechaA - fechaB;
          });

        setProximoEvento(eventosFuturos[0] || null);
      } catch (error) {
        console.error("Error al cargar el dashboard:", error);

        setError(
          "No se pudo cargar el resumen. Verifica que json-server esté funcionando."
        );
      } finally {
        setCargando(false);
      }
    };

    cargarDashboard();
  }, []);

  if (cargando) {
    return (
      <div className="text-center py-5">
        <div
          className="spinner-border text-primary"
          role="status"
        >
          <span className="visually-hidden">Cargando...</span>
        </div>

        <p className="mt-3">Cargando dashboard...</p>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="text-center my-5">
        <h1 className="text-primary">
          Sistema de Gestión de Eventos Universitarios
        </h1>

        <p className="lead">
          Administra conferencias, talleres, seminarios y
          participantes de forma rápida y sencilla.
        </p>
      </div>

      {error && (
        <div className="alert alert-danger text-center">
          {error}
        </div>
      )}

      <div className="row g-4">
        <div className="col-md-4">
          <DashboardCard
            icono="📅"
            titulo="Eventos"
            cantidad={resumen.eventos}
            color="primary"
          />
        </div>

        <div className="col-md-4">
          <DashboardCard
            icono="👨‍🎓"
            titulo="Participantes"
            cantidad={resumen.participantes}
            color="success"
          />
        </div>

        <div className="col-md-4">
          <DashboardCard
            icono="📝"
            titulo="Inscripciones"
            cantidad={resumen.inscripciones}
            color="danger"
          />
        </div>
      </div>

      <div className="mt-5">
        <div className="card shadow-sm border-0">
          <div className="card-body">
            <h3 className="text-primary mb-3">
              Próximo evento
            </h3>

            {proximoEvento ? (
              <>
                <h4>{proximoEvento.nombre}</h4>

                <p className="mb-1">
                  <strong>Fecha:</strong>{" "}
                  {proximoEvento.fecha}
                </p>

                <p className="mb-1">
                  <strong>Hora:</strong>{" "}
                  {proximoEvento.hora || "No registrada"}
                </p>

                <p className="mb-1">
                  <strong>Lugar:</strong>{" "}
                  {proximoEvento.lugar || "No registrado"}
                </p>

                <p className="mb-0">
                  <strong>Organizador:</strong>{" "}
                  {proximoEvento.organizador ||
                    "No registrado"}
                </p>
              </>
            ) : (
              <div className="alert alert-warning mb-0">
                No existen eventos próximos registrados.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;