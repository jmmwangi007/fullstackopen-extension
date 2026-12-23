import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUserStore } from '../stores/userStore'
import { useBlogStore } from '../stores/blogStore'
import { useNotificationStore } from '../stores/notificationStore'

const BlogForm = () => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const user = useUserStore((state) => state.user)
  const addBlog = useBlogStore((state) => state.addBlog)
  const navigate = useNavigate()
  const setNotification = useNotificationStore((state) => state.setNotification)

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      await addBlog({ title, author, url }, user && user.token)
      setNotification('blog created', 'success')
      navigate('/')
    } catch {
      setNotification('failed to create blog', 'error')
    }
  }

  return (
    <div>
      <h2>new blog</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">title</label>
          <input id="title" value={title} onChange={({ target }) => setTitle(target.value)} />
        </div>
        <div>
          <label htmlFor="author">author</label>
          <input id="author" value={author} onChange={({ target }) => setAuthor(target.value)} />
        </div>
        <div>
          <label htmlFor="url">url</label>
          <input id="url" value={url} onChange={({ target }) => setUrl(target.value)} />
        </div>
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default BlogForm
