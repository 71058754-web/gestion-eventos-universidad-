import { useEffect, useState } from "react";

import EventoCard from "../components/EventoCard";
import EventoForm from "../components/EventoForm";

import {
  obtenerEventos,
  crearEvento,
  actualizarEvento as actualizarEventoAPI,
  eliminarEvento as eliminarEventoAPI,
} from "../services/eventosService";

function Eventos() {
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const [eventoEditando, setEventoEditando] = useState(null);
  const [eventos, setEventos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargarEventos = async () => {
    try {
      setCargando(true);
      setError("");

      const datos = await obtenerEventos();
      setEventos(datos);
    } catch (error) {
      console.error("Error al cargar eventos:", error);
      setError(
        "No se pudieron cargar los eventos. Verifica que json-server esté funcionando."
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarEventos();
  }, []);

  const agregarEvento = async (nuevoEvento) => {
    try {
      await crearEvento(nuevoEvento);
      await cargarEventos();
      setMostrarFormulario(false);
    } catch (error) {
      console.error("Error al registrar evento:", error);
      alert("No se pudo registrar el evento.");
      throw error;
    }
  };

  const editarEvento = (evento) => {
    setEventoEditando(evento);
    setMostrarFormulario(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const actualizarEvento = async (id, datosActualizados) => {
    try {
      await actualizarEventoAPI(id, datosActualizados);
      await cargarEventos();

      setEventoEditando(null);
      setMostrarFormulario(false);
    } catch (error) {
      console.error("Error al actualizar evento:", error);
      alert("No se pudo actualizar el evento.");
      throw error;
    }
  };

  const cancelarEdicion = () => {
    setEventoEditando(null);
    setMostrarFormulario(false);
  };

  const eliminarEvento = async (id) => {
    const confirmar = window.confirm(
      "¿Seguro que deseas eliminar este evento?"
    );

    if (!confirmar) {
      return;
    }

    try {
      await eliminarEventoAPI(id);
      await cargarEventos();

      if (String(eventoEditando?.id) === String(id)) {
        cancelarEdicion();
      }
    } catch (error) {
      console.error("Error al eliminar evento:", error);
      alert("No se pudo eliminar el evento.");
    }
  };

  const alternarFormulario = () => {
    if (mostrarFormulario) {
      cancelarEdicion();
    } else {
      setMostrarFormulario(true);
    }
  };

  const eventosFiltrados = eventos.filter((evento) => {
    const textoBusqueda = busqueda.toLowerCase().trim();

    const nombre = evento.nombre?.toLowerCase() || "";
    const descripcion = evento.descripcion?.toLowerCase() || "";
    const lugar = evento.lugar?.toLowerCase() || "";
    const organizador = evento.organizador?.toLowerCase() || "";

    return (
      nombre.includes(textoBusqueda) ||
      descripcion.includes(textoBusqueda) ||
      lugar.includes(textoBusqueda) ||
      organizador.includes(textoBusqueda)
    );
  });

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">Gestión de Eventos</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row justify-content-center mb-4">
        <div className="col-md-8">
          <input
            type="text"
            className="form-control"
            placeholder="Buscar por nombre, descripción, lugar u organizador"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
      </div>

      <div className="text-center mb-4">
        <button
          type="button"
          className={
            mostrarFormulario ? "btn btn-secondary" : "btn btn-success"
          }
          onClick={alternarFormulario}
        >
          {mostrarFormulario
            ? "Cerrar Formulario"
            : "+ Registrar Evento"}
        </button>
      </div>

      {mostrarFormulario && (
        <EventoForm
          agregarEvento={agregarEvento}
          actualizarEvento={actualizarEvento}
          eventoEditando={eventoEditando}
          cancelarEdicion={cancelarEdicion}
        />
      )}

      {cargando ? (
        <div className="text-center mt-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
          <p className="mt-2">Cargando eventos...</p>
        </div>
      ) : (
        <>
          <div className="row g-4">
            {eventosFiltrados.map((evento) => (
              <div className="col-md-6 col-lg-4" key={evento.id}>
                <EventoCard
                  evento={evento}
                  editarEvento={editarEvento}
                  eliminarEvento={eliminarEvento}
                />
              </div>
            ))}
          </div>

          {eventosFiltrados.length === 0 && (
            <div className="alert alert-warning text-center mt-4">
              No se encontraron eventos.
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Eventos;