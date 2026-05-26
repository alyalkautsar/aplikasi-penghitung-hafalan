import { useState } from 'react'
import '../styles/HafalanCard.css'

export default function HafalanCard({ item, onIncrement, onDecrement, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false)
  const [editName, setEditName] = useState(item.name)
  const [editTarget, setEditTarget] = useState(item.target)

  const progress = item.target > 0 ? Math.min((item.current / item.target) * 100, 100) : 0
  const isCompleted = item.current >= item.target

  const handleSave = () => {
    if (!editName.trim() || !editTarget) return
    onEdit(item.id, editName.trim(), Number(editTarget))
    setEditing(false)
  }

  const handleCancel = () => {
    setEditName(item.name)
    setEditTarget(item.target)
    setEditing(false)
  }

  if (editing) {
    return (
      <div className="hafalan-card editing">
        <div className="card-edit-form">
          <input
            type="text"
            value={editName}
            onChange={e => setEditName(e.target.value)}
          />
          <input
            type="number"
            min="1"
            value={editTarget}
            onChange={e => setEditTarget(e.target.value)}
          />
          <div className="card-edit-actions">
            <button onClick={handleSave}>Simpan</button>
            <button onClick={handleCancel}>Batal</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`hafalan-card ${isCompleted ? 'completed' : ''}`}>
      <div className="card-header">
        <h3 className="card-name">{item.name}</h3>
        <span className="card-category">{item.category}</span>
      </div>
      <div className="card-progress">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="progress-text">{item.current} / {item.target}</span>
      </div>
      <div className="card-actions">
        <button className="btn-decrement" onClick={() => onDecrement(item.id)} disabled={item.current === 0}>−</button>
        <button className="btn-increment" onClick={() => onIncrement(item.id)}>+</button>
        <button className="btn-edit" onClick={() => { setEditName(item.name); setEditTarget(item.target); setEditing(true) }}>Edit</button>
        <button className="btn-delete" onClick={() => onDelete(item.id)}>Hapus</button>
      </div>
    </div>
  )
}
