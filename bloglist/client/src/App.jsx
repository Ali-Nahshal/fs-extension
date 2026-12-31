import { useEffect, useRef } from 'react'
import Blog from './components/Blog'
import Notification from './components/Notification'
import BlogsForm from './components/BlogsForm'
import LoginForm from './components/LoginForm'
import Toggleable from './components/Toggleable'
import ErrorBoundary from './components/ErrorBoundary'
import { Link, Route, Routes } from 'react-router-dom'
import { useNotificationActions } from './stores/notificationStore'
import { useBlogActions, useBlogs, useBlogsLoading } from './stores/blogStore'
import { useUser, useUserActions } from './stores/userStore'
import Users from './components/Users'
import User from './components/User'
import BlogView from './components/BlogView'

const App = () => {
  const user = useUser()
  const { initializeUser, login, logout } = useUserActions()
  const blogs = useBlogs()
  const isLoading = useBlogsLoading()
  const { initializeBlogs, createBlog, likeBlog, deleteBlog } = useBlogActions()
  const { notify } = useNotificationActions()

  const blogFormRef = useRef()

  useEffect(() => {
    initializeBlogs()
  }, [initializeBlogs])

  useEffect(() => {
    initializeUser()
  }, [initializeUser])

  const addBlog = async (blogObject) => {
    if (!blogObject.title || !blogObject.author || !blogObject.url) {
      notify({
        message: 'Please fill in all fields before adding a blog',
        type: 'error',
      })
      return
    }

    blogFormRef.current.toggleVisibility()

    try {
      const returnedBlog = await createBlog(blogObject)
      notify({
        message: `${returnedBlog.title} added successfully.`,
        type: 'success',
      })
    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Failed to add blog'
      notify({ message: errorMsg, type: 'error' })
    }
  }

  const updateLikes = async (id, blogObject) => {
    try {
      await likeBlog(id, blogObject)
    } catch {
      notify({ message: 'Failed to update the blog', type: 'error' })
    }
  }

  const handleDelete = async (id) => {
    const blog = blogs.find((b) => b.id === id)
    if (!window.confirm(`Sure to delete the Blog '${blog.title}'?`)) return

    try {
      await deleteBlog(id)
      notify({
        message: `'${blog.title}' deleted successfully.`,
        type: 'success',
      })
    } catch {
      notify({
        message: `'${blog.title}' was already deleted!`,
        type: 'error',
      })
      initializeBlogs()
    }
  }

  const handleLogin = async (loginObject) => {
    try {
      await login(loginObject)
    } catch {
      notify({ message: 'wrong username or password', type: 'error' })
    }
  }

  const handleLogout = () => {
    logout()
  }

  // show blogs by most likes
  const blogsToShow = [...blogs].sort((a, b) => b.likes - a.likes)

  const loginForm = () => (
    <Toggleable buttonLabel="login">
      <LoginForm loginUser={handleLogin} />
    </Toggleable>
  )

  const blogsForm = () => (
    <Toggleable buttonLabel="create new blog" ref={blogFormRef}>
      <BlogsForm createBlog={addBlog} />
    </Toggleable>
  )

  if (isLoading) return <p>Loading data...</p>

  const homeView = () => (
    <>
      {!user && loginForm()}
      {user && (
        <div>
          <p className="logedin">
            {user.name} logged in{' '}
            <button className="logout" onClick={handleLogout}>
              logout
            </button>
          </p>
          {blogsForm()}
        </div>
      )}
      <br />
      <div className="blog-list">
        {user &&
          blogsToShow.map((blog) => (
            <Blog
              key={blog.id}
              blog={blog}
              updateLikes={updateLikes}
              deleteBlog={handleDelete}
              showDelete={user && blog.user?.username === user.username}
            />
          ))}
      </div>
    </>
  )

  return (
    <div className="container">
      <nav className="navbar">
        <div className="nav-links">
          <Link to="/" className="nav-link">
            blogs
          </Link>
          <Link to="/users" className="nav-link">
            users
          </Link>
        </div>
        {user && (
          <div className="nav-user">
            <span>{user.name} logged in</span>
            <button className="logout" onClick={handleLogout}>
              logout
            </button>
          </div>
        )}
      </nav>
      <h1>Blogs App</h1>
      <Notification />
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={homeView()} />
          <Route path="/blogs/:id" element={<BlogView />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<User />} />
          <Route
            path="*"
            element={
              <div>
                <h2>404 - Page not found</h2>
              </div>
            }
          />
        </Routes>
      </ErrorBoundary>
    </div>
  )
}

export default App
