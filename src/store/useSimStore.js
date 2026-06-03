import { create } from 'zustand'

const DEFAULT_RANGERS = [
  { name: 'K. Thapa', status: 'available' },
  { name: 'S. Gurung', status: 'available' },
  { name: 'N. Sherpa', status: 'available' },
]

let alertIdCounter = 0

function pushZoneSnapshot(history, stats) {
  const snapshot = {
    red: stats.red,
    orange: stats.orange,
    green: stats.green,
    ts: Date.now(),
  }
  const next = [...history, snapshot]
  return next.length > 10 ? next.slice(-10) : next
}

export const useSimStore = create((set, get) => ({
  alerts: [],
  zoneStats: { red: 0, orange: 0, green: 0 },
  zoneHistory: [],
  rangerStatus: DEFAULT_RANGERS.map((r) => ({ ...r })),
  rangerDispatchTimes: { 'K. Thapa': null, 'S. Gurung': null, 'N. Sherpa': null },
  patrolLog: [],
  animalCount: 0,
  simClock: '12:00',
  isNight: false,
  isPlaying: true,
  simSpeed: 1.0,
  selectedAnimal: null,

  addAlert: (alert) =>
    set((state) => ({
      alerts: [{ ...alert, id: alert.id ?? ++alertIdCounter }, ...state.alerts].slice(0, 50),
    })),

  setZoneStats: (stats) =>
    set((state) => ({
      zoneStats: stats,
      zoneHistory: pushZoneSnapshot(state.zoneHistory, stats),
    })),

  setAnimalCount: (n) => set({ animalCount: n }),
  setSimClock: (time) => set({ simClock: time }),
  setIsNight: (bool) => set({ isNight: bool }),
  setRangerStatus: (list) => set({ rangerStatus: list }),
  setSelectedAnimal: (animal) => set({ selectedAnimal: animal }),
  setIsPlaying: (bool) => set({ isPlaying: bool }),
  setSimSpeed: (speed) => set({ simSpeed: speed }),

  assignRangerToAlert: (alert) => {
    const state = get()
    const rangers = [...state.rangerStatus]
    const idx = rangers.findIndex((r) => r.status === 'available')
    if (idx === -1) return null

    const ranger = rangers[idx]
    rangers[idx] = { ...ranger, status: 'responding' }

    const dispatchTimes = {
      ...state.rangerDispatchTimes,
      [ranger.name]: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    const logEntry = {
      id: alert.id,
      time: alert.time,
      species: alert.species,
      alertType: alert.type,
      ranger: ranger.name,
    }

    set({
      rangerStatus: rangers,
      rangerDispatchTimes: dispatchTimes,
      patrolLog: [logEntry, ...state.patrolLog].slice(0, 10),
    })

    setTimeout(() => {
      const current = get().rangerStatus.map((r) =>
        r.name === ranger.name ? { ...r, status: 'available' } : r,
      )
      set({ rangerStatus: current })
    }, 10000)

    return ranger.name
  },

  dispatchRanger: (name) => {
    const state = get()
    const rangers = state.rangerStatus.map((r) =>
      r.name === name ? { ...r, status: 'responding' } : r,
    )
    set({
      rangerStatus: rangers,
      rangerDispatchTimes: {
        ...state.rangerDispatchTimes,
        [name]: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    })
    setTimeout(() => {
      const current = get().rangerStatus.map((r) =>
        r.name === name ? { ...r, status: 'available' } : r,
      )
      set({ rangerStatus: current })
    }, 10000)
  },
}))
