import { useEffect, useState } from "react";

import InscripcionForm from "../components/InscripcionForm";
import InscripcionCard from "../components/InscripcionCard";

import { obtenerEventos } from "../services/eventosService";
import { obtenerParticipantes } from "../services/participantesService";

import {
  obtenerInscripciones,
  crearInscripcion,
  eliminarInscripcion as eliminarInscripcionAPI,
} from "../services/inscripcionesService";

function Inscripciones() {
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [inscripciones, setInscripciones] = useState([]);
  const [eventos, setEventos] = useState([]);
  const [participantes, setParticipantes] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargarDatos = async () => {
    try {
      setCargando(true);
      setError("");

      const [
        datosInscripciones,
        datosEventos,
        datosParticipantes,
      ] = await Promise.all([
        obtenerInscripciones(),
        obtenerEventos(),
        obtenerParticipantes(),
      ]);

      setInscripciones(datosInscripciones);
      setEventos(datosEventos);
      setParticipantes(datosParticipantes);
    } catch (error) {
      console.error("Error al cargar inscripciones:", error);

      setError(
        "No se pudieron cargar los datos. Verifica que json-server esté funcionando."
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const buscarEvento = (eventoId) => {
    return eventos.find(
      (evento) => String(evento.id) === String(eventoId)
    );
  };

  const buscarParticipante = (participanteId) => {
    return participantes.find(
      (participante) =>
        String(participante.id) === String(participanteId)
    );
  };

  const registrarInscripcion = async (nuevaInscripcion) => {
    const existeInscripcion = inscripciones.some(
      (inscripcion) =>
        String(inscripcion.eventoId) ===
          String(nuevaInscripcion.eventoId) &&
        String(inscripcion.participanteId) ===
          String(nuevaInscripcion.participanteId)
    );

    if (existeInscripcion) {
      alert(
        "Este participante ya está inscrito en el evento seleccionado."
      );

      throw new Error("Inscripción duplicada");
    }

    const eventoSeleccionado = buscarEvento(
      nuevaInscripcion.eventoId
    );

    const inscritosEnEvento = inscripciones.filter(
      (inscripcion) =>
        String(inscripcion.eventoId) ===
        String(nuevaInscripcion.eventoId)
    ).length;

    const cupos = Number(eventoSeleccionado?.cupos || 0);

    if (cupos > 0 && inscritosEnEvento >= cupos) {
      alert("El evento ya no tiene cupos disponibles.");
      throw new Error("Evento sin cupos");
    }

    try {
      await crearInscripcion(nuevaInscripcion);
      await cargarDatos();
      setMostrarFormulario(false);

      alert("Participante inscrito correctamente.");
    } catch (error) {
      console.error("Error al registrar inscripción:", error);
      throw error;
    }
  };

  const eliminarInscripcion = async (id) => {
    const confirmar = window.confirm(
      "¿Seguro que deseas eliminar esta inscripción?"
    );

    if (!confirmar) {
      return;
    }

    try {
      await eliminarInscripcionAPI(id);
      await cargarDatos();
    } catch (error) {
      console.error("Error al eliminar inscripción:", error);
      alert("No se pudo eliminar la inscripción.");
    }
  };

  const inscripcionesFiltradas = inscripciones.filter(
    (inscripcion) => {
      const texto = busqueda.toLowerCase().trim();

      const evento = buscarEvento(inscripcion.eventoId);
      const participante = buscarParticipante(
        inscripcion.participanteId
      );

      const nombreEvento = String(
        evento?.nombre || ""
      ).toLowerCase();

      const nombreParticipante = String(
        participante?.nombres ||
          participante?.nombre ||
          ""
      ).toLowerCase();

      const correo = String(
        participante?.correo || ""
      ).toLowerCase();

      return (
        nombreEvento.includes(texto) ||
        nombreParticipante.includes(texto) ||
        correo.includes(texto)
      );
    }
  );

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">
        📝 Gestión de Inscripciones
      </h2>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      <div className="row mb-4">
        <div className="col-md-8 mb-3 mb-md-0">
          <input
            type="text"
            className="form-control"
            placeholder="Buscar por evento, participante o correo"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>

        <div className="col-md-4 text-md-end">
          <button
            type="button"
            className={
              mostrarFormulario
                ? "btn btn-secondary"
                : "btn btn-success"
            }
            onClick={() =>
              setMostrarFormulario(!mostrarFormulario)
            }
          >
            {mostrarFormulario
              ? "Cerrar Formulario"
              : "+ Nueva Inscripción"}
          </button>
        </div>
      </div>

      {mostrarFormulario && (
        <InscripcionForm
          eventos={eventos}
          participantes={participantes}
          registrarInscripcion={registrarInscripcion}
        />
      )}

      <div className="alert alert-info text-center">
        Total de inscripciones:{" "}
        <strong>{inscripciones.length}</strong>
      </div>

      {cargando ? (
        <div className="text-center mt-4">
          <div
            className="spinner-border text-primary"
            role="status"
          >
            <span className="visually-hidden">
              Cargando...
            </span>
          </div>

          <p className="mt-2">
            Cargando inscripciones...
          </p>
        </div>
      ) : (
        <>
          <div className="row g-4">
            {inscripcionesFiltradas.map((inscripcion) => (
              <div
                className="col-md-6 col-lg-4"
                key={inscripcion.id}
              >
                <InscripcionCard
                  inscripcion={inscripcion}
                  evento={buscarEvento(
                    inscripcion.eventoId
                  )}
                  participante={buscarParticipante(
                    inscripcion.participanteId
                  )}
                  eliminarInscripcion={
                    eliminarInscripcion
                  }
                />
              </div>
            ))}
          </div>

          {inscripcionesFiltradas.length === 0 && (
            <div className="alert alert-warning text-center mt-4">
              No se encontraron inscripciones.
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Inscripciones;