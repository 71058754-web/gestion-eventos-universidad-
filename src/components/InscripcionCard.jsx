function InscripcionCard({
  inscripcion,
  evento,
  participante,
  eliminarInscripcion,
}) {
  const nombreParticipante =
    participante?.nombres ||
    participante?.nombre ||
    "Participante no encontrado";

  const nombreEvento =
    evento?.nombre || "Evento no encontrado";

  return (
    <div className="card shadow-sm h-100">
      <div className="card-body">
        <h5 className="card-title text-primary">
          {nombreEvento}
        </h5>

        <hr />

        <p className="mb-2">
          <strong>Participante:</strong>
          <br />
          {nombreParticipante}
        </p>

        <p className="mb-2">
          <strong>Correo:</strong>
          <br />
          {participante?.correo || "No registrado"}
        </p>

        <p className="mb-2">
          <strong>Fecha de inscripción:</strong>
          <br />
          {inscripcion.fechaInscripcion || "No registrada"}
        </p>
      </div>

      <div className="card-footer bg-white">
        <button
          type="button"
          className="btn btn-danger w-100"
          onClick={() => eliminarInscripcion(inscripcion.id)}
        >
          🗑 Eliminar inscripción
        </button>
      </div>
    </div>
  );
}

export default InscripcionCard;