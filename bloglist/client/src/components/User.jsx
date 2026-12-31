import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import userService from '../services/users'

const User = () => {
  const [users, setUsers] = useState([])
  const { id } = useParams()

  useEffect(() => {
    userService.getAll().then((data) => {
      setUsers(data)
    })
  }, [])

  const user = users.find((u) => u.id === id)

  if (!user) {
    return null
  }

  return (
    <div className="user-detail">
      <h2>{user.name}</h2>
      <h3>added blogs</h3>
      {user.blogs.length > 0 ? (
        <ul className="user-blogs-list">
          {user.blogs.map((blog) => (
            <li key={blog.id}>
              <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>no blogs yet</p>
      )}
    </div>
  )
}

export default User
