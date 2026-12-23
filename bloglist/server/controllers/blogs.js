const mongoose = require('mongoose')
const blogsRouter = require('express').Router()
const Blog = require('../models/blog')
const middleware = require('../utils/middleware')

blogsRouter.get('/', async (req, res) => {
  const blogs = await Blog.find({}).populate('user')
  res.json(blogs)
})

blogsRouter.get('/:id', async (req, res) => {
  const blog = await Blog.findById(req.params.id).populate('user')

  if (!blog) {
    return res.status(404).json({ error: 'Blog not found' })
  }

  res.json(blog)
})

blogsRouter.post('/', middleware.userExtractor, async (req, res) => {
  const { title, author, url, likes = 0 } = req.body

  if (!title || !url) {
    return res.status(400).json({ error: 'Title and URL are required' })
  }

  const user = req.user
  if (!user) {
    return res.status(403).json({ error: 'No users exist in database' })
  }

  const blog = new Blog({
    title,
    author,
    url,
    likes,
    comments: [],
    user: user.id,
  })

  const savedBlog = await blog.save()

  user.blogs = user.blogs.concat(savedBlog._id)
  await user.save()

  await savedBlog.populate('user')
  res.status(201).json(savedBlog)
})

blogsRouter.put('/:id', middleware.userExtractor, async (req, res) => {
  const { id } = req.params
  const { title, author, url, likes } = req.body

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid blog ID' })
  }

  const update = {}
  if (title !== undefined) update.title = title
  if (author !== undefined) update.author = author
  if (url !== undefined) update.url = url
  if (likes !== undefined) update.likes = likes

  if (Object.keys(update).length === 0) {
    return res.status(400).json({ error: 'No parameters have been set to be updated' })
  }

  const updatedBlog = await Blog.findByIdAndUpdate(id, update, {
    new: true,
    runValidators: true,
    context: 'query',
  }).populate('user')

  if (!updatedBlog) {
    return res.status(404).json({ error: 'Blog not found' })
  }

  res.json(updatedBlog)
})

blogsRouter.delete('/:id', middleware.userExtractor, async (req, res) => {
  const user = req.user
  const blog = await Blog.findById(req.params.id)

  if (!blog) {
    return res.status(404).json({ error: 'Blog not found' })
  }

  if (!blog.user || blog.user.toString() !== user._id.toString()) {
    return res.status(403).json({
      error: 'Unauthorized - you can only delete blogs you created',
    })
  }

  await Blog.findByIdAndDelete(req.params.id)

  user.blogs = user.blogs.filter((blogId) => blogId.toString() !== req.params.id)
  await user.save()

  res.status(204).end()
})

blogsRouter.post('/:id/comments', async (req, res) => {
  const { comment } = req.body

  if (!comment || !comment.trim()) {
    return res.status(400).json({ error: 'comment is required' })
  }

  const blog = await Blog.findById(req.params.id)

  if (!blog) {
    return res.status(404).json({ error: 'Blog not found' })
  }

  blog.comments = blog.comments.concat(comment.trim())
  const savedBlog = await blog.save()
  await savedBlog.populate('user')

  res.status(201).json(savedBlog)
})

module.exports = blogsRouter
