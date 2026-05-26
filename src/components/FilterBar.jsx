import '../styles/FilterBar.css'

const CATEGORIES = ['', 'Al-Qur\'an', 'Hadis', 'Doa', 'Lainnya']
const STATUSES = [
  { value: 'all', label: 'Semua' },
  { value: 'completed', label: 'Selesai' },
  { value: 'incomplete', label: 'Belum' },
]

export default function FilterBar({ filterCategory, setFilterCategory, filterStatus, setFilterStatus }) {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label>Kategori</label>
        <div className="filter-buttons">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${filterCategory === cat ? 'active' : ''}`}
              onClick={() => setFilterCategory(cat)}
            >
              {cat || 'Semua'}
            </button>
          ))}
        </div>
      </div>
      <div className="filter-group">
        <label>Status</label>
        <div className="filter-buttons">
          {STATUSES.map(s => (
            <button
              key={s.value}
              className={`filter-btn ${filterStatus === s.value ? 'active' : ''}`}
              onClick={() => setFilterStatus(s.value)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
