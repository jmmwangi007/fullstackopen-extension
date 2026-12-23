import { create } from 'zustand'

let timeoutId = null

export const useNotificationStore = create((set) => ({
  message: '',
  type: 'info',
  setNotification: (message, type = 'info') => {
    if (timeoutId) clearTimeout(timeoutId)
    set({ message, type })
    timeoutId = setTimeout(() => {
      set({ message: '', type: 'info' })
      timeoutId = null
    }, 5000)
  },
  clearNotification: () => {
    if (timeoutId) clearTimeout(timeoutId)
    timeoutId = null
    set({ message: '', type: 'info' })
  },
}))
