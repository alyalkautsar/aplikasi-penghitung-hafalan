import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'hafalan-data'

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      return JSON.parse(raw)
    }
  } catch { /* ignore */ }
  return []
}

export default function useHafalan() {
  const [hafalanList, setHafalanList] = useState(loadData)
  const [filterCategory, setFilterCategory] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(hafalanList))
  }, [hafalanList])

  const addHafalan = useCallback((name, category, target) => {
    setHafalanList(prev => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name,
        category,
        target: Number(target),
        current: 0,
        createdAt: new Date().toISOString(),
      },
    ])
  }, [])

  const deleteHafalan = useCallback((id) => {
    setHafalanList(prev => prev.filter(item => item.id !== id))
  }, [])

  const incrementHafalan = useCallback((id) => {
    setHafalanList(prev =>
      prev.map(item =>
        item.id === id ? { ...item, current: item.current + 1 } : item
      )
    )
  }, [])

  const decrementHafalan = useCallback((id) => {
    setHafalanList(prev =>
      prev.map(item =>
        item.id === id && item.current > 0
          ? { ...item, current: item.current - 1 }
          : item
      )
    )
  }, [])

  const editHafalan = useCallback((id, name, target) => {
    setHafalanList(prev =>
      prev.map(item =>
        item.id === id ? { ...item, name, target: Number(target) } : item
      )
    )
  }, [])

  const resetAll = useCallback(() => {
    setHafalanList(prev =>
      prev.map(item => ({ ...item, current: 0 }))
    )
  }, [])

  const filteredList = hafalanList.filter(item => {
    if (filterCategory && item.category !== filterCategory) return false
    if (filterStatus === 'completed' && item.current < item.target) return false
    if (filterStatus === 'incomplete' && item.current >= item.target) return false
    return true
  })

  const totalHafalan = hafalanList.length
  const completedCount = hafalanList.filter(item => item.current >= item.target).length
  const todayTotal = hafalanList.reduce((sum, item) => sum + item.current, 0)
  const totalTarget = hafalanList.reduce((sum, item) => sum + item.target, 0)
  const overallProgress = totalTarget > 0
    ? Math.round((hafalanList.reduce((sum, item) => sum + item.current, 0) / totalTarget) * 100)
    : 0

  return {
    hafalanList: filteredList,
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
  }
}
