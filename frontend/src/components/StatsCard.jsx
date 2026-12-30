
function StatsCard({ title, value, subtitle }) {
  return (
    <div className="stats-card">
      <p>{title}</p>
      <h2>{value}</h2>
      <span>{subtitle}</span>
    </div>
  )
}

export default StatsCard
