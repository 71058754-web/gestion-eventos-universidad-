function EventoCard({ evento, editarEvento, eliminarEvento }) {
  return (
    <div className="card shadow-sm h-100">
      <div className="card-body">
        <h5 className="card-title">{evento.nombre}</h5>

        <p className="card-text">{evento.descripcion}</p>

        <p className="mb-1">
          <strong>Fecha:</strong> {evento.fecha}
        </p>

        <p className="mb-1">
          <strong>Hora:</strong> {evento.hora}
        </p>

        <p className="mb-1">
          <strong>Lugar:</strong> {evento.lugar}
        </p>

        <p className="mb-1">
          <strong>Organizador:</strong> {evento.organizador}
        </p>

        <p className="mb-3">
          <strong>Cupos:</strong> {evento.cupos}
        </p>

        <div className="d-flex gap-2">
          <button
            className="btn btn-warning flex-fill"
            onClick={() => editarEvento(evento)}
          >
            Editar
          </button>

          <button
            className="btn btn-danger flex-fill"
            onClick={() => eliminarEvento(evento.id)}
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}

export default EventoCard;