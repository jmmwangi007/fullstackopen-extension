import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import userService from '../services/users'
import { useNotificationStore } from '../stores/notificationStore'

const Users = () => {
  const [users, setUsers] = useState([])
  const setNotification = useNotificationStore((state) => state.setNotification)

  useEffect(() => {
    userService
      .getAll()
      .then(setUsers)
      .catch(() => setNotification('failed to load users', 'error'))
  }, [setNotification])

  return (
    <div>
      <h2>users</h2>
      <table>
        <thead>
          <tr>
            <th>name</th>
            <th>blogs created</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>
                <Link to={`/users/${user.id}`}>{user.name || user.username}</Link>
              </td>
              <td>{user.blogs.length}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Users
