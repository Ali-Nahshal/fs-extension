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

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [messages, setMessages] = useState({ success: null, error: null })
  const [user, setUser] = useState(null)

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
      setMessages({
        success: null,
        error: 'Please fill in all fields before adding a blog',
      })
      setTimeout(() => setMessages({ success: null, error: null }), 5000)

      return
    }

    blogFormRef.current.toggleVisibility()

    blogService
      .create(blogObject)
      .then((returnedBlog) => {
        setMessages({
          success: `${returnedBlog.title} added successfully.`,
          error: null,
        })
        setTimeout(() => setMessages({ success: null, error: null }), 5000)

        setBlogs(blogs.concat(returnedBlog))
      })
      .catch((error) => {
        const errorMsg = error.response?.data?.error || 'Failed to add blog'
        setMessages({ success: null, error: errorMsg })
        setTimeout(() => setMessages({ success: null, error: null }), 5000)
      })
  }

  const updateLikes = async (id, blogObject) => {
    try {
      const returnedBlog = await blogService.update(id, blogObject)
      setBlogs(blogs.map((b) => (b.id === id ? returnedBlog : b)))
    } catch {
      setMessages({ success: null, error: 'Failed to update the blog' })
      setTimeout(() => setMessages({ success: null, error: null }), 5000)
    }
  }

  const deleteBlog = (id) => {
    const blog = blogs.find((b) => b.id === id)
    if (!window.confirm(`Sure to delete the Blog '${blog.title}'?`)) return

    blogService
      .delete(id)
      .then(() => {
        setMessages({
          success: `'${blog.title}' deleted successfully.`,
          error: null,
        })
        setBlogs(blogs.filter((b) => b.id !== id))
      })
      .catch(() => {
        setMessages({
          success: null,
          error: `'${blog.title}' was already deleted!`,
        })
        setBlogs(blogs.filter((b) => b.id !== id))
      })

    setTimeout(() => setMessages({ success: null, error: null }), 5000)
  }

  const handleLogin = async (loginObject) => {
    try {
      const user = await loginService.login(loginObject)

      window.localStorage.setItem('loggedBlogAppUser', JSON.stringify(user))

      blogService.setToken(user.token)

      setUser(user)
    } catch {
      setMessages({ success: null, error: 'wrong username or password' })
      setTimeout(() => {
        setMessages({ success: null, error: null })
      }, 5000)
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
      <Notification success={messages.success} error={messages.error} />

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
