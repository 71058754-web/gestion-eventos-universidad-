import { useEffect, useState } from "react";

const eventoInicial = {
  nombre: "",
  descripcion: "",
  fecha: "",
  hora: "",
  lugar: "",
  organizador: "",
  cupos: "",
};

function EventoForm({
  agregarEvento,
  actualizarEvento,
  eventoEditando,
  cancelarEdicion,
}) {
  const [evento, setEvento] = useState(eventoInicial);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (eventoEditando) {
      setEvento({
        nombre: eventoEditando.nombre || "",
        descripcion: eventoEditando.descripcion || "",
        fecha: eventoEditando.fecha || "",
        hora: eventoEditando.hora || "",
        lugar: eventoEditando.lugar || "",
        organizador: eventoEditando.organizador || "",
        cupos: eventoEditando.cupos || "",
      });
    } else {
      setEvento(eventoInicial);
    }
  }, [eventoEditando]);

  const manejarCambio = (e) => {
    setEvento({
      ...evento,
      [e.target.name]: e.target.value,
    });
  };

  const guardar = async (e) => {
    e.preventDefault();

    const datosEvento = {
      ...evento,
      cupos: Number(evento.cupos),
    };

    try {
      setGuardando(true);

      if (eventoEditando) {
        await actualizarEvento(eventoEditando.id, datosEvento);
      } else {
        await agregarEvento(datosEvento);
      }

      setEvento(eventoInicial);
    } catch (error) {
      console.error("Error al guardar el evento:", error);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <form className="card shadow p-4 mb-4" onSubmit={guardar}>
      <h3 className="text-primary mb-4">
        {eventoEditando ? "Editar Evento" : "Registrar Evento"}
      </h3>

      <div className="mb-3">
        <label className="form-label">Nombre del Evento</label>
        <input
          type="text"
          className="form-control"
          name="nombre"
          value={evento.nombre}
          onChange={manejarCambio}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Descripción</label>
        <textarea
          className="form-control"
          rows="3"
          name="descripcion"
          value={evento.descripcion}
          onChange={manejarCambio}
          required
        />
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Fecha</label>
          <input
            type="date"
            className="form-control"
            name="fecha"
            value={evento.fecha}
            onChange={manejarCambio}
            required
          />
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label">Hora</label>
          <input
            type="time"
            className="form-control"
            name="hora"
            value={evento.hora}
            onChange={manejarCambio}
            required
          />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Lugar</label>
        <input
          type="text"
          className="form-control"
          name="lugar"
          value={evento.lugar}
          onChange={manejarCambio}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Organizador</label>
        <input
          type="text"
          className="form-control"
          name="organizador"
          value={evento.organizador}
          onChange={manejarCambio}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Cupos</label>
        <input
          type="number"
          className="form-control"
          name="cupos"
          min="1"
          value={evento.cupos}
          onChange={manejarCambio}
          required
        />
      </div>

      <div className="d-flex gap-2">
        <button
          className="btn btn-success"
          type="submit"
          disabled={guardando}
        >
          {guardando
            ? "Guardando..."
            : eventoEditando
              ? "Actualizar Evento"
              : "Guardar Evento"}
        </button>

        {eventoEditando && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={cancelarEdicion}
            disabled={guardando}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default EventoForm;