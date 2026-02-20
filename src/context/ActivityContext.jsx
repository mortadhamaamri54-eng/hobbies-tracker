import React, { createContext, useContext, useEffect, useState } from "react"
import { AuthContext } from "./AuthContext"

export const ActivityContext = createContext()

export const ActivityProvider = ({ children }) => {
  const { user } = useContext(AuthContext)
  const [activities, setActivities] = useState([])

  useEffect(() => {
    if (user) {
      const stored =
        JSON.parse(localStorage.getItem(`activities_${user.email}`)) || []
      setActivities(stored)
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
    setActivities((prev) => [...prev, { ...activity, id: Date.now() }])
  }

  const deleteActivity = (id) => {
    setActivities((prev) => prev.filter((a) => a.id !== id))
  }

  const getStreak = () => {
    const days = [...new Set(activities.map((a) => a.day))]
    const week = ["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"]

    let streak = 0
    for (let i = week.length - 1; i >= 0; i--) {
      if (days.includes(week[i])) streak++
      else break
    }
    return streak
  }

  const getTotalDuration = () =>
    activities.reduce((sum, a) => sum + a.duration, 0)

  const getDurationByCategory = () => {
    const stats = {}
    activities.forEach((a) => {
      if (!stats[a.name]) stats[a.name] = 0
      stats[a.name] += a.duration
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
        getDurationByCategory
      }}
    >
      {children}
    </ActivityContext.Provider>
  )
}
