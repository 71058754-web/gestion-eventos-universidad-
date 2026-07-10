import { useEffect, useState } from "react";
import ParticipanteForm from "../components/ParticipanteForm";
import ParticipanteCard from "../components/ParticipanteCard";

import {
  obtenerParticipantes,
  crearParticipante,
  actualizarParticipante as actualizarParticipanteAPI,
  eliminarParticipante as eliminarParticipanteAPI,
} from "../services/participantesService";

function Participantes() {
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const [participanteEditando, setParticipanteEditando] = useState(null);
  const [participantes, setParticipantes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargarParticipantes = async () => {
    try {
      setCargando(true);
      setError("");

      const datos = await obtenerParticipantes();
      setParticipantes(datos);
    } catch (error) {
      console.error("Error al cargar participantes:", error);
      setError(
        "No se pudieron cargar los participantes. Verifica que json-server esté funcionando."
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarParticipantes();
  }, []);

  const agregarParticipante = async (nuevoParticipante) => {
    try {
      await crearParticipante(nuevoParticipante);
      await cargarParticipantes();
      setMostrarFormulario(false);
    } catch (error) {
      console.error("Error al registrar participante:", error);
      alert("No se pudo registrar el participante.");
      throw error;
    }
  };

  const editarParticipante = (participante) => {
    setParticipanteEditando(participante);
    setMostrarFormulario(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const actualizarParticipante = async (id, datosActualizados) => {
    try {
      await actualizarParticipanteAPI(id, datosActualizados);
      await cargarParticipantes();

      setParticipanteEditando(null);
      setMostrarFormulario(false);
    } catch (error) {
      console.error("Error al actualizar participante:", error);
      alert("No se pudo actualizar el participante.");
      throw error;
    }
  };

  const cancelarEdicion = () => {
    setParticipanteEditando(null);
    setMostrarFormulario(false);
  };

  const eliminarParticipante = async (id) => {
    const confirmar = window.confirm(
      "¿Seguro que deseas eliminar este participante?"
    );

    if (!confirmar) return;

    try {
      await eliminarParticipanteAPI(id);
      await cargarParticipantes();

      if (String(participanteEditando?.id) === String(id)) {
        cancelarEdicion();
      }
    } catch (error) {
      console.error("Error al eliminar participante:", error);
      alert("No se pudo eliminar el participante.");
    }
  };

  const alternarFormulario = () => {
    if (mostrarFormulario) {
      cancelarEdicion();
    } else {
      setMostrarFormulario(true);
    }
  };

  const participantesFiltrados = participantes.filter((participante) => {
    const texto = busqueda.toLowerCase().trim();

    const nombres =
      participante.nombres?.toLowerCase() ||
      participante.nombre?.toLowerCase() ||
      "";

    const dni = participante.dni?.toString().toLowerCase() || "";
    const correo = participante.correo?.toLowerCase() || "";
    const carrera = participante.carrera?.toLowerCase() || "";

    return (
      nombres.includes(texto) ||
      dni.includes(texto) ||
      correo.includes(texto) ||
      carrera.includes(texto)
    );
  });

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">Gestión de Participantes</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row mb-4">
        <div className="col-md-8 mb-3 mb-md-0">
          <input
            type="text"
            className="form-control"
            placeholder="Buscar por nombre, DNI, correo o carrera"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>

        <div className="col-md-4 text-md-end">
          <button
            type="button"
            className={
              mostrarFormulario ? "btn btn-secondary" : "btn btn-success"
            }
            onClick={alternarFormulario}
          >
            {mostrarFormulario
              ? "Cerrar Formulario"
              : "+ Registrar Participante"}
          </button>
        </div>
      </div>

      {mostrarFormulario && (
        <ParticipanteForm
          agregarParticipante={agregarParticipante}
          actualizarParticipante={actualizarParticipante}
          participanteEditando={participanteEditando}
          cancelarEdicion={cancelarEdicion}
        />
      )}

      {cargando ? (
        <div className="text-center mt-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
          <p className="mt-2">Cargando participantes...</p>
        </div>
      ) : (
        <>
          <div className="row g-4">
            {participantesFiltrados.map((participante) => (
              <div className="col-md-6 col-lg-4" key={participante.id}>
                <ParticipanteCard
                  participante={participante}
                  editarParticipante={editarParticipante}
                  eliminarParticipante={eliminarParticipante}
                />
              </div>
            ))}
          </div>

          {participantesFiltrados.length === 0 && (
            <div className="alert alert-warning text-center mt-4">
              No se encontraron participantes.
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Participantes;