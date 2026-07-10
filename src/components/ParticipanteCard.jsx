function ParticipanteCard({
  participante,
  editarParticipante,
  eliminarParticipante,
}) {
  return (
    <div className="card shadow h-100">

      <div className="card-body">

        <h5 className="card-title text-primary">
          {participante.nombres}
        </h5>

        <hr />

        <p>
          <strong>DNI:</strong><br />
          {participante.dni}
        </p>

        <p>
          <strong>Correo:</strong><br />
          {participante.correo}
        </p>

        <p>
          <strong>Teléfono:</strong><br />
          {participante.telefono}
        </p>

        <p>
          <strong>Carrera:</strong><br />
          {participante.carrera}
        </p>

        <p>
          <strong>Ciclo:</strong><br />
          {participante.ciclo}
        </p>

      </div>

      <div className="card-footer bg-white">

        <div className="d-grid gap-2">

          <button
            className="btn btn-warning"
            onClick={() => editarParticipante(participante)}
          >
            ✏️ Editar
          </button>

          <button
            className="btn btn-danger"
            onClick={() =>
              eliminarParticipante(participante.id)
            }
          >
            🗑 Eliminar
          </button>

        </div>

      </div>

    </div>
  );
}

export default ParticipanteCard;