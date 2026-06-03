import { useEffect, useCallback } from 'react'
import { useSimStore } from '../store/useSimStore'

export function useSimBridge() {
  const addAlert = useSimStore((s) => s.addAlert)
  const setZoneStats = useSimStore((s) => s.setZoneStats)
  const setAnimalCount = useSimStore((s) => s.setAnimalCount)
  const setSimClock = useSimStore((s) => s.setSimClock)
  const setIsNight = useSimStore((s) => s.setIsNight)
  const setSelectedAnimal = useSimStore((s) => s.setSelectedAnimal)
  const assignRangerToAlert = useSimStore((s) => s.assignRangerToAlert)

  const handleMessage = useCallback(
    (e) => {
      const { type, payload } = e.data || {}
      if (!type) return

      switch (type) {
        case 'ALERT': {
          const time = new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })
          const alert = {
            id: `alert-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            time,
            species: payload.species,
            type: payload.alertType,
            simHour: payload.simHour,
            color: payload.color,
          }
          addAlert(alert)
          assignRangerToAlert(alert)
          break
        }
        case 'STATE_UPDATE':
          setAnimalCount(payload.animalCount)
          setSimClock(payload.simClock)
          setIsNight(payload.isNight)
          setZoneStats(payload.zoneStats)
          break
        case 'ANIMAL_SELECTED':
          setSelectedAnimal(payload)
          break
        default:
          break
      }
    },
    [
      addAlert,
      setZoneStats,
      setAnimalCount,
      setSimClock,
      setIsNight,
      setSelectedAnimal,
      assignRangerToAlert,
    ],
  )

  useEffect(() => {
    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [handleMessage])
}

export function postToSim(iframeRef, type, value) {
  const win = iframeRef.current?.contentWindow
  if (win) {
    win.postMessage({ type, value }, '*')
  }
}
