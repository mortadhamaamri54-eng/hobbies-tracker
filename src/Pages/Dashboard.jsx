import { useContext } from "react"
import { ActivityContext } from "../context/ActivityContext"
import ActivityForm from "../components/ActivityForm"
import ActivityCard from "../Components/ActivityCard"

export default function Dashboard() {
  const { activities, deleteActivity, getStreak, getTotalDuration } =
    useContext(ActivityContext)

  return (
    <div className="p-6">
      <ActivityForm />

      <div className="bg-white p-4 rounded shadow mb-4">
        🔥 Streak: {getStreak()} jours
      </div>

      <div className="bg-white p-4 rounded shadow mb-4">
        ⏱ Total: {getTotalDuration()} minutes
      </div>

      <div className="grid gap-3">
        {activities.map((a) => (
          <ActivityCard
            key={a.id}
            activity={a}
            onDelete={deleteActivity}
          />
        ))}
      </div>
    </div>
  )
}
