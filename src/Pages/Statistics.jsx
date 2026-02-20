import { useContext } from "react"
import { ActivityContext } from "../context/ActivityContext"

export default function Statistics() {
  const { getDurationByCategory } = useContext(ActivityContext)
  const stats = getDurationByCategory()

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Statistiques</h2>

      {Object.keys(stats).length === 0 && <p>Aucune donnée disponible.</p>}

      {Object.entries(stats).map(([cat, duration]) => (
        <div key={cat} className="bg-white p-3 mb-2 rounded shadow">
          {cat} : {duration} min
        </div>
      ))}
    </div>
  )
}
