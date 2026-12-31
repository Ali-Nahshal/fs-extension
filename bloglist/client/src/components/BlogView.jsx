import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useBlogActions, useBlogs } from '../stores/blogStore'
import { useNotificationActions } from '../stores/notificationStore'

const BlogView = () => {
  const [comment, setComment] = useState('')
  const { id } = useParams()
  const blogs = useBlogs()
  const { likeBlog, commentBlog } = useBlogActions()
  const { notify } = useNotificationActions()

  const blog = blogs.find((b) => b.id === id)

  if (!blog) {
    return null
  }

  const handleCommentBlog = async (e) => {
    e.preventDefault()
    if (!comment.trim()) return
    try {
      await commentBlog(blog.id, comment)
      setComment('')
      notify({ message: 'Comment added!', type: 'success' })
    } catch {
      notify({ message: 'Failed to add comment', type: 'error' })
    }
  }
  return (
    <div>
      <h2>
        {blog.title} {blog.author}
      </h2>
      <div>
        <a href={blog.url} target="_blank" rel="noreferrer">
          {blog.url}
        </a>
      </div>
      <div>
        {blog.likes} likes{' '}
        <button onClick={() => likeBlog(blog.id)}>like</button>
      </div>
      <div>added by {blog.user.name}</div>

      <h3>comments</h3>
      <form className="comment-form" onSubmit={handleCommentBlog}>
        <input
          type="text"
          aria-label="comment"
          placeholder="Write a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button type="submit">add comment</button>
      </form>

      {blog.comments &&
      blog.comments.filter((c) => c && c.trim()).length > 0 ? (
        <ul>
          {blog.comments
            .filter((c) => c && c.trim())
            .map((c, index) => (
              <li key={index}>{c}</li>
            ))}
        </ul>
      ) : (
        <p>no comments yet</p>
      )}
    </div>
  )
}
export default BlogView
