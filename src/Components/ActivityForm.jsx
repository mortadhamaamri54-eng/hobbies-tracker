import React, { useState, useContext } from "react"
import { ActivityContext } from "../context/ActivityContext"
import { categories } from "../data/categories"

export default function ActivityForm() {
  const { addActivity } = useContext(ActivityContext)  // <--- ici
  const [category, setCategory] = useState(null)
  const [duration, setDuration] = useState("")
  const [day, setDay] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!category || !duration || !day) return

    const newActivity = {
      id: Date.now(),
      name: category.name,
      icon: category.icon,
      duration: Number(duration),
      day,
    }

    addActivity(newActivity)

    // reset form
    setCategory(null)
    setDuration("")
    setDay("")
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md bg-white rounded-xl shadow-md p-4 mb-6"
    >
      <h2 className="text-xl font-bold mb-4">Ajouter une activité</h2>

      <div className="grid grid-cols-3 gap-3 mb-4">
        {categories.map((cat) => (
          <button
            type="button"
            key={cat.id}
            onClick={() => setCategory(cat)}
            className={`p-3 rounded-lg border text-center ${
              category?.id === cat.id
                ? "bg-indigo-500 text-white"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            <div className="text-2xl">{cat.icon}</div>
            <div className="text-sm">{cat.name}</div>
          </button>
        ))}
      </div>

      <div className="mb-3">
        <label className="block text-sm font-medium mb-1">Durée (minutes)</label>
        <input
          type="number"
          min="1"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          className="w-full border rounded-lg p-2"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Jour</label>
        <select
          value={day}
          onChange={(e) => setDay(e.target.value)}
          className="w-full border rounded-lg p-2"
        >
          <option value="">Choisir un jour</option>
          <option>Lundi</option>
          <option>Mardi</option>
          <option>Mercredi</option>
          <option>Jeudi</option>
          <option>Vendredi</option>
          <option>Samedi</option>
          <option>Dimanche</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
      >
        Ajouter
      </button>
    </form>
  )
}
