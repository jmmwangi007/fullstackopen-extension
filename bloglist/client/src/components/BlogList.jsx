import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useUserStore } from '../stores/userStore'
import { useBlogStore } from '../stores/blogStore'
import { useNotificationStore } from '../stores/notificationStore'

const BlogList = () => {
  const blogs = useBlogStore((state) => state.blogs)
  const initialize = useBlogStore((state) => state.initialize)
  const likeBlog = useBlogStore((state) => state.likeBlog)
  const removeBlog = useBlogStore((state) => state.removeBlog)
  const user = useUserStore((state) => state.user)
  const setNotification = useNotificationStore((state) => state.setNotification)

  useEffect(() => {
    initialize().catch(() => setNotification('failed to load blogs', 'error'))
  }, [initialize, setNotification])

  const handleLike = async (blog) => {
    try {
      await likeBlog(blog, user && user.token)
    } catch {
      setNotification('failed to like blog', 'error')
    }
  }

  const handleDelete = async (blog) => {
    try {
      await removeBlog(blog.id, user && user.token)
      setNotification('blog deleted', 'success')
    } catch {
      setNotification('failed to delete blog', 'error')
    }
  }

  return (
    <div>
      <h2>blogs</h2>
      <ul className="blog-list">
        {blogs.map((blog) => (
          <li key={blog.id} className="blog-item">
            <Link to={`/blogs/${blog.id}`}>{blog.title}</Link> by {blog.author}{' '}
            <button onClick={() => handleLike(blog)}>like</button>
            {user && <button onClick={() => handleDelete(blog)}>delete</button>}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default BlogList
