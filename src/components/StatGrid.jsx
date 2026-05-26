import '../styles/StatGrid.css'

export default function StatGrid({ totalHafalan, completedCount, todayTotal, overallProgress }) {
  return (
    <div className="stat-grid">
      <div className="stat-card">
        <span className="stat-label">Total Hafalan</span>
        <span className="stat-value">{totalHafalan}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Selesai</span>
        <span className="stat-value">{completedCount}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Pengulangan Hari Ini</span>
        <span className="stat-value">{todayTotal}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Progres</span>
        <span className="stat-value">{overallProgress}%</span>
      </div>
    </div>
  )
}
