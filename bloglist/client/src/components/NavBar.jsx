import { Link, useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'

const NavBar = () => {
  const { user, logout } = useUser()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav>
      <Link to="/">blogs</Link>
      <Link to="/users">users</Link>
      <Link to="/create">new blog</Link>
      {user ? (
        <>
          <span>{user.name || user.username} logged in</span>
          <button onClick={handleLogout}>logout</button>
        </>
      ) : (
        <Link to="/login">login</Link>
      )}
    </nav>
  )
}

export default NavBar
