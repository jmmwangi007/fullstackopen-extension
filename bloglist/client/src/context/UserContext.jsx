import { createContext, useContext, useState } from 'react'
import { getUser, saveUser, removeUser } from '../services/persistentUser'

const UserContext = createContext(null)

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(getUser())

  const login = (loggedInUser) => {
    saveUser(loggedInUser)
    setUser(loggedInUser)
  }

  const logout = () => {
    removeUser()
    setUser(null)
  }

  return <UserContext.Provider value={{ user, login, logout }}>{children}</UserContext.Provider>
}

export const useUser = () => useContext(UserContext)

export default UserContext
