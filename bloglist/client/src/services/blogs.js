import axios from 'axios'

const baseUrl = '/api/blogs'

const authConfig = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
})

const getAll = () => axios.get(baseUrl).then((response) => response.data)

const getOne = (id) => axios.get(`${baseUrl}/${id}`).then((response) => response.data)

const create = (newBlog, token) =>
  axios.post(baseUrl, newBlog, authConfig(token)).then((response) => response.data)

const update = (blog, token) =>
  axios.put(`${baseUrl}/${blog.id}`, blog, authConfig(token)).then((response) => response.data)

const like = (blog, token) =>
  axios
    .put(`${baseUrl}/${blog.id}`, { likes: (blog.likes || 0) + 1 }, authConfig(token))
    .then((response) => response.data)

const remove = (id, token) => axios.delete(`${baseUrl}/${id}`, authConfig(token))

const addComment = (blogId, comment) =>
  axios.post(`${baseUrl}/${blogId}/comments`, { comment }).then((response) => response.data)

export default { getAll, getOne, create, update, like, remove, addComment }
