import { useState } from 'react'
import { Link } from 'react-router-dom'

const Blog = ({ blog, deleteBlog, showDelete, updateLikes }) => {
  const [visible, setVisible] = useState(false)

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5,
  }

  const handleLikeClick = () => {
    const updatedBlog = {
      ...blog,
      likes: blog.likes + 1,
      user: blog.user.id || blog.user,
    }
    updateLikes(blog.id, updatedBlog)
  }

  return (
    <div style={blogStyle} className="blog">
      <div>
        <Link to={`/blogs/${blog.id}`}>
          <strong>{blog.title}</strong> - {blog.author}
        </Link>
        <button onClick={() => setVisible(!visible)}>
          {visible ? 'hide' : 'view'}
        </button>
      </div>

      {visible && (
        <div className="togglableContent">
          <p>{blog.url}</p>
          <p>
            likes {blog.likes} <button onClick={handleLikeClick}>like</button>
          </p>
          <p>{blog.user?.name}</p>
          {showDelete && (
            <button onClick={() => deleteBlog(blog.id)}>remove</button>
          )}
        </div>
      )}
    </div>
  )
}

export default Blog
