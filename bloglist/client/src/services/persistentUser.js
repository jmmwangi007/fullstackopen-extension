const STORAGE_KEY = 'bloglistUser'

export const getUser = () => {
  const storedUser = window.localStorage.getItem(STORAGE_KEY)

  if (!storedUser) return null

  try {
    return JSON.parse(storedUser)
  } catch {
    return null
  }
}

export const saveUser = (user) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
}

export const removeUser = () => {
  window.localStorage.removeItem(STORAGE_KEY)
}
