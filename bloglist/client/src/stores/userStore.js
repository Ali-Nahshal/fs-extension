import { create } from 'zustand'
import blogService from '../services/blogs'
import loginService from '../services/login'

const useUserStore = create((set) => ({
  user: null,
  actions: {
    initializeUser: () => {
      const loggedUserJSON = window.localStorage.getItem('loggedBlogAppUser')
      if (loggedUserJSON) {
        const user = JSON.parse(loggedUserJSON)
        blogService.setToken(user.token)
        set({ user })
      }
    },
    login: async (credentials) => {
      const user = await loginService.login(credentials)
      window.localStorage.setItem('loggedBlogAppUser', JSON.stringify(user))
      blogService.setToken(user.token)
      set({ user })
      return user
    },
    logout: () => {
      window.localStorage.removeItem('loggedBlogAppUser')
      blogService.setToken(null)
      set({ user: null })
    },
  },
}))

export const useUser = () => useUserStore((state) => state.user)
export const useUserActions = () => useUserStore((state) => state.actions)
