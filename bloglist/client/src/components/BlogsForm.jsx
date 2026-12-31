import { useState } from 'react'

const BlogsForm = ({ createBlog }) => {
  const [data, setData] = useState({
    title: '',
    author: '',
    url: '',
  })

  const handleFieldChange = (e) => {
    const { name, value } = e.target
    setData({
      ...data,
      [name]: value,
    })
  }

  const addBlog = (event) => {
    event.preventDefault()

    createBlog(data)
    setData({ title: '', author: '', url: '' })
  }

  return (
    <div className="form-container">
      <h2>Create new</h2>
      <form onSubmit={addBlog} className="blog-form">
        <div className="form-row">
          <div className="input-group">
            <label htmlFor="title">Title</label>
            <input
              name="title"
              type="text"
              value={data.title}
              placeholder="write blog title here"
              onChange={handleFieldChange}
            />
          </div>
          <div className="input-group">
            <label htmlFor="author">Author</label>
            <input
              name="author"
              type="text"
              value={data.author}
              placeholder="write author name here"
              onChange={handleFieldChange}
            />
          </div>
          <div className="input-group">
            <label htmlFor="url">URL</label>
            <input
              name="url"
              type="text"
              value={data.url}
              placeholder="write blog url here"
              onChange={handleFieldChange}
            />
          </div>
          <div className="input-group small">
            <label htmlFor="likes">Likes</label>
            <input
              name="likes"
              type="number"
              value={data.likes}
              onChange={handleFieldChange}
            />
          </div>
          <button className="save-btn" type="submit">
            save
          </button>
        </div>
      </form>
    </div>
  )
}

export default BlogsForm
