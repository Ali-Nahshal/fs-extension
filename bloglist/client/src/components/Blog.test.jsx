import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

test('renders title and author, but not url and likes by default', () => {
  const blog = {
    title: 'Component testing is done with react-testing-library',
    author: 'engnhshl',
    url: 'http://www.testurl.com',
    likes: 5,
    user: {
      name: 'Test User',
    },
  }

  const { container } = render(<Blog blog={blog} />)

  const div = container.querySelector('.blog')
  expect(div).toHaveTextContent(
    'Component testing is done with react-testing-library',
  )
  expect(div).toHaveTextContent('engnhshl')

  const url = screen.queryByText('http://www.testurl.com')
  expect(url).toBeNull()
  const likes = screen.queryByText('likes', { exact: false })
  expect(likes).toBeNull()
})

test('showing details when the button is clicked', async () => {
  const blog = {
    title: 'Component testing is done with react-testing-library',
    author: 'Matti Luukkainen',
    url: 'http://www.testurl.com',
    likes: 5,
    user: { name: 'Test User' },
  }

  render(<Blog blog={blog} />)

  const user = userEvent.setup()

  const button = screen.getByText('view')
  await user.click(button)

  const url = screen.getByText('http://www.testurl.com')
  const likes = screen.getByText('likes 5', { exact: false })

  expect(url).toBeDefined()
  expect(likes).toBeDefined()
})

test('clicking the like button twice calls event handler twice', async () => {
  const blog = {
    title: 'Testing with mock functions',
    author: 'Full Stack Open',
    url: 'https://test.com',
    likes: 0,
    user: { name: 'Test User' },
  }

  const mockHandler = vi.fn()

  render(<Blog blog={blog} updateLikes={mockHandler} />)

  const user = userEvent.setup()

  const viewButton = screen.getByText('view')
  await user.click(viewButton)

  const likeButton = screen.getByText('like')
  await user.click(likeButton)
  await user.click(likeButton)

  expect(mockHandler.mock.calls).toHaveLength(2)
})
