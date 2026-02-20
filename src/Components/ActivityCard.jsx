import React from "react"

export default function ActivityCard({ activity, onDelete }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow flex justify-between items-center">
      <div className="flex items-center gap-4">
        <div className="text-3xl">{activity.icon}</div>
        <div>
          <div className="font-bold">{activity.name}</div>
          <div className="text-sm text-gray-500">
            {activity.duration} min - {activity.day}
          </div>
        </div>
      </div>
      <button
        onClick={() => onDelete(activity.id)}
        className="text-red-500 hover:text-red-700 font-bold"
      >
        Supprimer
      </button>
    </div>
  )
}
