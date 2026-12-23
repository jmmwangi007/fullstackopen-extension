import { create } from 'zustand'
import blogService from '../services/blogs'

export const useBlogStore = create((set, get) => ({
  blogs: [],
  initialize: async () => {
    const blogs = await blogService.getAll()
    set({ blogs })
  },
  addBlog: async (blog, token) => {
    const created = await blogService.create(blog, token)
    set({ blogs: get().blogs.concat(created) })
    return created
  },
  likeBlog: async (blog, token) => {
    const updated = await blogService.like(blog, token)
    set({ blogs: get().blogs.map((b) => (b.id === updated.id ? updated : b)) })
    return updated
  },
  removeBlog: async (id, token) => {
    await blogService.remove(id, token)
    set({ blogs: get().blogs.filter((b) => b.id !== id) })
  },
}))
