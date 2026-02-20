import React, { createContext, useContext, useEffect, useState } from "react"
import { AuthContext } from "./AuthContext"

export const ActivityContext = createContext()

export const ActivityProvider = ({ children }) => {
  const { user } = useContext(AuthContext)

  const [activities, setActivities] = useState([])

  useEffect(() => {
    if (user) {
      const storedActivities =
        JSON.parse(localStorage.getItem(`activities_${user.email}`)) || []
      setActivities(storedActivities)
    } else {
      setActivities([])
    }
  }, [user])

  useEffect(() => {
    if (user) {
      localStorage.setItem(
        `activities_${user.email}`,
        JSON.stringify(activities)
      )
    }
  }, [activities, user])

  const addActivity = (activity) => {
    setActivities((prev) => [...prev, activity])
  }

  const deleteActivity = (id) => {
    setActivities((prev) => prev.filter((act) => act.id !== id))
  }

  const getStreak = () => {
    const days = [...new Set(activities.map((a) => a.day))]

    const weekDays = [
      "Lundi",
      "Mardi",
      "Mercredi",
      "Jeudi",
      "Vendredi",
      "Samedi",
      "Dimanche",
    ]

    let streak = 0

    for (let i = weekDays.length - 1; i >= 0; i--) {
      if (days.includes(weekDays[i])) {
        streak++
      } else {
        break
      }
    }

    return streak
  }

  const getTotalDuration = () => {
    return activities.reduce((sum, act) => sum + act.duration, 0)
  }

  const getDurationByCategory = () => {
    const stats = {}

    activities.forEach((act) => {
      if (!stats[act.name]) {
        stats[act.name] = 0
      }
      stats[act.name] += act.duration
    })

    return stats
  }

  return (
    <ActivityContext.Provider
      value={{
        activities,
        addActivity,
        deleteActivity,
        getStreak,
        getTotalDuration,
        getDurationByCategory,
      }}
    >
      {children}
    </ActivityContext.Provider>
  )
}
