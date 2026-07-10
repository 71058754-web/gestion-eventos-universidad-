function DashboardCard({
  icono,
  titulo,
  cantidad,
  color = "primary",
}) {
  return (
    <div className="card shadow-sm border-0 h-100 text-center">
      <div className="card-body py-4">
        <div className="display-5 mb-2">{icono}</div>

        <h4>{titulo}</h4>

        <h2 className={`text-${color} fw-bold`}>
          {cantidad}
        </h2>
      </div>
    </div>
  );
}

export default DashboardCard;