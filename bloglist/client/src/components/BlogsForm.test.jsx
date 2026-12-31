import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogsForm from './BlogsForm'

test('<BlogsForm /> updates parent state and calls onSubmit', async () => {
  const user = userEvent.setup()
  const createBlog = vi.fn()

  render(<BlogsForm createBlog={createBlog} />)

  const titleInput = screen.getByPlaceholderText('write blog title here')
  const authorInput = screen.getByPlaceholderText('write author name here')
  const urlInput = screen.getByPlaceholderText('write blog url here')

  const sendButton = screen.getByText('save')

  await user.type(titleInput, 'testing form title...')
  await user.type(authorInput, 'testing author')
  await user.type(urlInput, 'www.test.com')
  await user.click(sendButton)

  expect(createBlog.mock.calls).toHaveLength(1)

  expect(createBlog.mock.calls[0][0].title).toBe('testing form title...')
  expect(createBlog.mock.calls[0][0].author).toBe('testing author')
  expect(createBlog.mock.calls[0][0].url).toBe('www.test.com')
})
