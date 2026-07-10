import { useEffect, useState } from "react";

const participanteInicial = {
  nombres: "",
  dni: "",
  correo: "",
  telefono: "",
  carrera: "",
  ciclo: "",
};

function ParticipanteForm({
  agregarParticipante,
  actualizarParticipante,
  participanteEditando,
  cancelarEdicion,
}) {
  const [participante, setParticipante] = useState(participanteInicial);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (participanteEditando) {
      setParticipante({
        nombres:
          participanteEditando.nombres ||
          participanteEditando.nombre ||
          "",
        dni: participanteEditando.dni || "",
        correo: participanteEditando.correo || "",
        telefono: participanteEditando.telefono || "",
        carrera: participanteEditando.carrera || "",
        ciclo: participanteEditando.ciclo || "",
      });
    } else {
      setParticipante(participanteInicial);
    }
  }, [participanteEditando]);

  const manejarCambio = (e) => {
    setParticipante({
      ...participante,
      [e.target.name]: e.target.value,
    });
  };

  const guardar = async (e) => {
    e.preventDefault();

    try {
      setGuardando(true);

      if (participanteEditando) {
        await actualizarParticipante(
          participanteEditando.id,
          participante
        );
      } else {
        await agregarParticipante(participante);
      }

      setParticipante(participanteInicial);
    } catch (error) {
      console.error("Error al guardar participante:", error);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <form className="card shadow p-4 mb-4" onSubmit={guardar}>
      <h3 className="text-primary mb-4">
        {participanteEditando
          ? "Editar Participante"
          : "Registrar Participante"}
      </h3>

      <div className="mb-3">
        <label className="form-label">Nombres y Apellidos</label>
        <input
          type="text"
          className="form-control"
          name="nombres"
          value={participante.nombres}
          onChange={manejarCambio}
          required
        />
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">DNI</label>
          <input
            type="text"
            className="form-control"
            name="dni"
            maxLength="8"
            value={participante.dni}
            onChange={manejarCambio}
            required
          />
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label">Teléfono</label>
          <input
            type="text"
            className="form-control"
            name="telefono"
            value={participante.telefono}
            onChange={manejarCambio}
            required
          />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Correo Institucional</label>
        <input
          type="email"
          className="form-control"
          name="correo"
          value={participante.correo}
          onChange={manejarCambio}
          required
        />
      </div>

      <div className="row">
        <div className="col-md-8 mb-3">
          <label className="form-label">Carrera Profesional</label>
          <input
            type="text"
            className="form-control"
            name="carrera"
            value={participante.carrera}
            onChange={manejarCambio}
            required
          />
        </div>

        <div className="col-md-4 mb-3">
          <label className="form-label">Ciclo</label>
          <input
            type="text"
            className="form-control"
            name="ciclo"
            value={participante.ciclo}
            onChange={manejarCambio}
            required
          />
        </div>
      </div>

      <div className="d-flex gap-2">
        <button
          className="btn btn-success"
          type="submit"
          disabled={guardando}
        >
          {guardando
            ? "Guardando..."
            : participanteEditando
              ? "Actualizar Participante"
              : "Guardar Participante"}
        </button>

        {participanteEditando && (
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

export default ParticipanteForm;