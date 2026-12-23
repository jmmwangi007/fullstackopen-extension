import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import blogService from '../services/blogs'
import NotFound from './NotFound'
import { useUserStore } from '../stores/userStore'
import { useNotificationStore } from '../stores/notificationStore'

const Blog = () => {
  const { id } = useParams()
  const [blogs, setBlogs] = useState(null)
  const [comment, setComment] = useState('')
  const user = useUserStore((state) => state.user)
  const setNotification = useNotificationStore((state) => state.setNotification)

  useEffect(() => {
    blogService
      .getAll()
      .then(setBlogs)
      .catch(() => setNotification('failed to load blogs', 'error'))
  }, [setNotification])

  if (blogs === null) {
    return <div>loading...</div>
  }

  const blog = blogs.find((b) => b.id === id)

  // A well-formed id that matches no blog is just a missing page, not an error.
  if (!blog) {
    return <NotFound />
  }

  const handleLike = async () => {
    try {
      const updatedBlog = await blogService.like(blog, user && user.token)
      setBlogs(blogs.map((b) => (b.id === updatedBlog.id ? updatedBlog : b)))
    } catch {
      setNotification('failed to like blog', 'error')
    }
  }

  const handleComment = async (event) => {
    event.preventDefault()
    if (!comment.trim()) return

    try {
      const updatedBlog = await blogService.addComment(blog.id, comment)
      setBlogs(blogs.map((b) => (b.id === updatedBlog.id ? updatedBlog : b)))
      setComment('')
    } catch {
      setNotification('failed to add comment', 'error')
    }
  }

  return (
    <div>
      <h2>{blog.title}</h2>
      <div>by {blog.author}</div>
      <div>
        <a href={blog.url}>{blog.url}</a>
      </div>
      <div>
        {blog.likes} likes <button onClick={handleLike}>like</button>
      </div>
      {/* The user relation is expected to always be populated. */}
      <div>added by {blog.user.name}</div>

      <h3>comments</h3>
      <ul>
        {(blog.comments || []).map((blogComment, index) => (
          <li key={index}>{blogComment}</li>
        ))}
      </ul>
      <form onSubmit={handleComment}>
        <div>
          <label htmlFor="comment">comment</label>
          <input id="comment" value={comment} onChange={({ target }) => setComment(target.value)} />
        </div>
        <button type="submit">add comment</button>
      </form>
    </div>
  )
}

export default Blog
