import { createContext, useEffect, useState } from "react"

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("currentUser"))
    if (savedUser) setUser(savedUser)
  }, [])

  const register = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || []
    const exists = users.find((u) => u.email === email)
    if (exists) return false

    const newUser = { id: Date.now(), name, email, password }
    localStorage.setItem("users", JSON.stringify([...users, newUser]))
    setUser(newUser)
    localStorage.setItem("currentUser", JSON.stringify(newUser))
    return true
  }

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || []
    const found = users.find(
      (u) => u.email === email && u.password === password
    )
    if (found) {
      setUser(found)
      localStorage.setItem("currentUser", JSON.stringify(found))
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("currentUser")
  }

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
