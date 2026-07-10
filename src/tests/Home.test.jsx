import { render, screen } from "@testing-library/react";
import Home from "../pages/Home";

test("muestra el título principal después de cargar", async () => {
  render(<Home />);

  const titulo = await screen.findByText(
    /Sistema de Gestión de Eventos Universitarios/i
  );

  expect(titulo).toBeInTheDocument();
});