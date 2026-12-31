import { create } from 'zustand'
import blogService from '../services/blogs'

const useBlogStore = create((set) => ({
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
    // I Keept updateLikes & deleteBlog working for now (we'll move them into the store in Exercise 14!)
    setBlogs: (blogs) => set({ blogs }),
  },
}))

export const useBlogs = () => useBlogStore((state) => state.blogs)
export const useBlogsLoading = () => useBlogStore((state) => state.isLoading)
export const useBlogActions = () => useBlogStore((state) => state.actions)
