import { Link } from "react-router-dom"
import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

export default function Navbar() {
  const { logout } = useContext(AuthContext)

  return (
    <nav className="bg-indigo-600 text-white p-4 flex justify-between">
      <div className="flex gap-4">
        <Link to="/">Dashboard</Link>
        <Link to="/statistics">Statistiques</Link>
      </div>
      <button
        onClick={logout}
        className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
      >
        Logout
      </button>
    </nav>
  )
}
