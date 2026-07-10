import { render, screen } from "@testing-library/react";
import DashboardCard from "../components/DashboardCard";

describe("DashboardCard", () => {
  test("muestra el título", () => {
    render(
      <DashboardCard
        icono="📅"
        titulo="Eventos"
        cantidad={5}
        color="primary"
      />
    );

    expect(screen.getByText("Eventos")).toBeInTheDocument();
  });

  test("muestra la cantidad", () => {
    render(
      <DashboardCard
        icono="📅"
        titulo="Eventos"
        cantidad={5}
        color="primary"
      />
    );

    expect(screen.getByText("5")).toBeInTheDocument();
  });
});