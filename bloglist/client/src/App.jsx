import { Route, Routes } from 'react-router-dom'
import NavBar from './components/NavBar'
import Notification from './components/Notification'
import ErrorBoundary from './components/ErrorBoundary'
import BlogList from './components/BlogList'
import BlogForm from './components/BlogForm'
import Blog from './components/Blog'
import LoginForm from './components/LoginForm'
import Users from './components/Users'
import User from './components/User'
import NotFound from './components/NotFound'

const App = () => (
  <div>
    <NavBar />
    <Notification />
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<BlogList />} />
        <Route path="/create" element={<BlogForm />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:id" element={<User />} />
        <Route path="/blogs/:id" element={<Blog />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ErrorBoundary>
  </div>
)

export default App
