import { create } from 'zustand'
import { getUser, saveUser, removeUser } from '../services/persistentUser'

export const useUserStore = create((set) => ({
  user: getUser(),
  login: (loggedInUser) => {
    saveUser(loggedInUser)
    set({ user: loggedInUser })
  },
  logout: () => {
    removeUser()
    set({ user: null })
  },
}))
