import { useState } from 'react'
import '../styles/AddForm.css'

export default function AddForm({ onAdd }) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('Al-Qur\'an')
  const [target, setTarget] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !target) return
    onAdd(name.trim(), category, Number(target))
    setName('')
    setCategory('Al-Qur\'an')
    setTarget('')
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nama hafalan"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="Al-Qur'an">Al-Qur'an</option>
        <option value="Hadis">Hadis</option>
        <option value="Doa">Doa</option>
        <option value="Lainnya">Lainnya</option>
      </select>
      <input
        type="number"
        placeholder="Target pengulangan"
        min="1"
        value={target}
        onChange={e => setTarget(e.target.value)}
      />
      <button type="submit">Tambah</button>
    </form>
  )
}
