import { useState } from "react";

const inscripcionInicial = {
  eventoId: "",
  participanteId: "",
};

function InscripcionForm({
  eventos,
  participantes,
  registrarInscripcion,
}) {
  const [inscripcion, setInscripcion] = useState(inscripcionInicial);
  const [guardando, setGuardando] = useState(false);

  const manejarCambio = (e) => {
    setInscripcion({
      ...inscripcion,
      [e.target.name]: e.target.value,
    });
  };

  const guardar = async (e) => {
    e.preventDefault();

    if (!inscripcion.eventoId || !inscripcion.participanteId) {
      alert("Seleccione un evento y un participante.");
      return;
    }

    try {
      setGuardando(true);

      await registrarInscripcion({
        eventoId: String(inscripcion.eventoId),
        participanteId: String(inscripcion.participanteId),
        fechaInscripcion: new Date().toISOString().split("T")[0],
      });

      setInscripcion(inscripcionInicial);
    } catch (error) {
      console.error("Error al registrar la inscripción:", error);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <form className="card shadow p-4 mb-4" onSubmit={guardar}>
      <h3 className="text-primary mb-4">
        Registrar Inscripción
      </h3>

      <div className="mb-3">
        <label className="form-label">Evento</label>

        <select
          className="form-select"
          name="eventoId"
          value={inscripcion.eventoId}
          onChange={manejarCambio}
          required
        >
          <option value="">Seleccione un evento</option>

          {eventos.map((evento) => (
            <option key={evento.id} value={evento.id}>
              {evento.nombre}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Participante</label>

        <select
          className="form-select"
          name="participanteId"
          value={inscripcion.participanteId}
          onChange={manejarCambio}
          required
        >
          <option value="">Seleccione un participante</option>

          {participantes.map((participante) => (
            <option key={participante.id} value={participante.id}>
              {participante.nombres ||
                participante.nombre ||
                "Participante sin nombre"}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="btn btn-success"
        disabled={guardando}
      >
        {guardando ? "Registrando..." : "Inscribir Participante"}
      </button>
    </form>
  );
}

export default InscripcionForm;