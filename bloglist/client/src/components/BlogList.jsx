import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import blogService from '../services/blogs'
import { useUserStore } from '../stores/userStore'
import { useNotificationStore } from '../stores/notificationStore'

const BlogList = () => {
  const [blogs, setBlogs] = useState([])
  const user = useUserStore((state) => state.user)
  const setNotification = useNotificationStore((state) => state.setNotification)

  useEffect(() => {
    blogService
      .getAll()
      .then(setBlogs)
      .catch(() => setNotification('failed to load blogs', 'error'))
  }, [setNotification])

  const handleLike = async (blog) => {
    try {
      const updatedBlog = await blogService.like(blog, user && user.token)
      setBlogs(blogs.map((b) => (b.id === updatedBlog.id ? updatedBlog : b)))
    } catch {
      setNotification('failed to like blog', 'error')
    }
  }

  const handleDelete = async (blog) => {
    try {
      await blogService.remove(blog.id, user && user.token)
      setBlogs(blogs.filter((b) => b.id !== blog.id))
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
