import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import loginService from '../services/login'
import { useUserStore } from '../stores/userStore'
import { useNotificationStore } from '../stores/notificationStore'

const LoginForm = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const login = useUserStore((state) => state.login)
  const navigate = useNavigate()
  const setNotification = useNotificationStore((state) => state.setNotification)

  const handleLogin = async (event) => {
    event.preventDefault()

    try {
      const user = await loginService.login({ username, password })
      login(user)
      setNotification(`welcome back, ${user.name || user.username}`, 'success')
      navigate('/')
    } catch {
      setNotification('wrong username or password', 'error')
    }
  }

  return (
    <div>
      <h2>login</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label htmlFor="username">username</label>
          <input
            id="username"
            value={username}
            onChange={({ target }) => setUsername(target.value)}
          />
        </div>
        <div>
          <label htmlFor="password">password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={({ target }) => setPassword(target.value)}
          />
        </div>
        <button type="submit">login</button>
      </form>
    </div>
  )
}

export default LoginForm
