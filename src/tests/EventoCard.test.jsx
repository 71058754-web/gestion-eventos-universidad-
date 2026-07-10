import { render, screen } from "@testing-library/react";
import EventoCard from "../components/EventoCard";

const evento = {
  id: 1,
  nombre: "React Summit",
  descripcion: "Curso",
  fecha: "2026-08-10",
  hora: "09:00",
  lugar: "Auditorio",
  organizador: "Universidad",
  cupos: 50,
};

describe("EventoCard", () => {
  test("muestra el nombre del evento", () => {
    render(
      <EventoCard
        evento={evento}
        editarEvento={() => {}}
        eliminarEvento={() => {}}
      />
    );

    expect(
      screen.getByText("React Summit")
    ).toBeInTheDocument();
  });
});