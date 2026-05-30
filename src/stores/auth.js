import { defineStore } from 'pinia'
import http from '../api/http'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('admin_user') || 'null'),
    token: localStorage.getItem('admin_token')
  }),

  getters: {
    isAuthenticated: (state) => !!state.token
  },

  actions: {
    async login(payload) {
      const { data } = await http.post('/auth/login', payload)
      this.user = data.user
      this.token = data.token
      localStorage.setItem('admin_user', JSON.stringify(data.user))
      localStorage.setItem('admin_token', data.token)
    },

    async logout() {
      try {
        await http.post('/auth/logout')
      } catch (e) {}
      this.user = null
      this.token = null
      localStorage.removeItem('admin_user')
      localStorage.removeItem('admin_token')
    }
  }
})
