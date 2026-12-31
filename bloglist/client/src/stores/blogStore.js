import { create } from 'zustand'
import blogService from '../services/blogs'

const useBlogStore = create((set, get) => ({
  blogs: [],
  isLoading: true,
  actions: {
    initializeBlogs: async () => {
      const blogs = await blogService.getAll()
      set({ blogs, isLoading: false })
    },

    createBlog: async (blogObject) => {
      const newBlog = await blogService.create(blogObject)
      set((state) => ({
        blogs: state.blogs.concat(newBlog),
      }))
      return newBlog
    },

    likeBlog: async (id) => {
      const blog = get().blogs.find((b) => b.id === id)
      const updatedBlog = await blogService.update(id, {
        ...blog,
        likes: blog.likes + 1,
        user: blog.user?.id || blog.user,
      })
      set((state) => ({
        blogs: state.blogs.map((b) => (b.id === id ? updatedBlog : b)),
      }))
    },

    deleteBlog: async (id) => {
      await blogService.delete(id)
      set((state) => ({
        blogs: state.blogs.filter((b) => b.id !== id),
      }))
    },

    commentBlog: async (id, comment) => {
      const updatedBlog = await blogService.addComment(id, comment)
      set((state) => ({
        blogs: state.blogs.map((b) => (b.id === id ? updatedBlog : b)),
      }))
      return updatedBlog
    },
  },
}))

export const useBlogs = () => useBlogStore((state) => state.blogs)
export const useBlogsLoading = () => useBlogStore((state) => state.isLoading)
export const useBlogActions = () => useBlogStore((state) => state.actions)
