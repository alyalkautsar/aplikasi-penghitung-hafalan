import { useState } from 'react'
import useHafalan from '../hooks/useHafalan.js'
import StatGrid from './StatGrid.jsx'
import FilterBar from './FilterBar.jsx'
import AddForm from './AddForm.jsx'
import HafalanCard from './HafalanCard.jsx'
import '../styles/App.css'

export default function App() {
  const {
    hafalanList,
    totalHafalan,
    completedCount,
    todayTotal,
    overallProgress,
    addHafalan,
    deleteHafalan,
    incrementHafalan,
    decrementHafalan,
    editHafalan,
    resetAll,
    filterCategory,
    setFilterCategory,
    filterStatus,
    setFilterStatus,
  } = useHafalan()

  const [confirmReset, setConfirmReset] = useState(false)

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true)
      return
    }
    resetAll()
    setConfirmReset(false)
  }

  return (
    <div className="app">
      <div className="app-header">
        <h1>Penghitung Hafalan</h1>
        <button className="btn-reset" onClick={handleReset}>
          {confirmReset ? 'Yakin?' : 'Reset Harian'}
        </button>
      </div>

      <StatGrid
        totalHafalan={totalHafalan}
        completedCount={completedCount}
        todayTotal={todayTotal}
        overallProgress={overallProgress}
      />

      <AddForm onAdd={addHafalan} />

      <FilterBar
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
      />

      <div className="card-list">
        {hafalanList.length === 0 ? (
          <p className="empty-state">Belum ada hafalan. Tambahkan hafalan baru di atas.</p>
        ) : (
          hafalanList.map(item => (
            <HafalanCard
              key={item.id}
              item={item}
              onIncrement={incrementHafalan}
              onDecrement={decrementHafalan}
              onDelete={deleteHafalan}
              onEdit={editHafalan}
            />
          ))
        )}
      </div>
    </div>
  )
}
