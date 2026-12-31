import { useState, useEffect, useRef } from 'react'
import Blog from './components/Blog'
import Notification from './components/Notification'
import blogService from './services/blogs'
import loginService from './services/login'
import BlogsForm from './components/BlogsForm'
import LoginForm from './components/LoginForm'
import Toggleable from './components/Toggleable'
import ErrorBoundary from './components/ErrorBoundary'
import { Route, Routes } from 'react-router-dom'
import { useNotificationActions } from './stores/notificationStore'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState(null)

  const { notify } = useNotificationActions()

  const blogFormRef = useRef()

  useEffect(() => {
    blogService.getAll().then((initialBlogs) => {
      setBlogs(initialBlogs)
      setIsLoading(false)
    })
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogAppUser')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])

  const addBlog = (blogObject) => {
    if (!blogObject.title || !blogObject.author || !blogObject.url) {
      notify({
        message: 'Please fill in all fields before adding a blog',
        type: 'error',
      })
      return
    }

    blogFormRef.current.toggleVisibility()

    blogService
      .create(blogObject)
      .then((returnedBlog) => {
        notify({
          message: `${returnedBlog.title} added successfully.`,
          type: 'success',
        })
        setBlogs(blogs.concat(returnedBlog))
      })
      .catch((error) => {
        const errorMsg = error.response?.data?.error || 'Failed to add blog'
        notify({ message: errorMsg, type: 'error' })
      })
  }

  const updateLikes = async (id, blogObject) => {
    try {
      const returnedBlog = await blogService.update(id, blogObject)
      setBlogs(blogs.map((b) => (b.id === id ? returnedBlog : b)))
    } catch {
      notify({ message: 'Failed to update the blog', type: 'error' })
    }
  }

  const deleteBlog = (id) => {
    const blog = blogs.find((b) => b.id === id)
    if (!window.confirm(`Sure to delete the Blog '${blog.title}'?`)) return

    blogService
      .delete(id)
      .then(() => {
        notify({
          message: `'${blog.title}' deleted successfully.`,
          type: 'success',
        })
        setBlogs(blogs.filter((b) => b.id !== id))
      })
      .catch(() => {
        notify({
          message: `'${blog.title}' was already deleted!`,
          type: 'error',
        })
        setBlogs(blogs.filter((b) => b.id !== id))
      })
  }

  const handleLogin = async (loginObject) => {
    try {
      const user = await loginService.login(loginObject)

      window.localStorage.setItem('loggedBlogAppUser', JSON.stringify(user))

      blogService.setToken(user.token)

      setUser(user)
    } catch {
      notify({ message: 'wrong username or password', type: 'error' })
    }
  }

  const handleLogout = () => {
    setUser(null)
    blogService.setToken(null)
    window.localStorage.removeItem('loggedBlogAppUser')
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
      <Notification />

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
              deleteBlog={deleteBlog}
              showDelete={user && blog.user?.username === user.username}
            />
          ))}
      </div>
    </>
  )

  return (
    <div>
      <h1>Blogs App</h1>
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={homeView()} />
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
