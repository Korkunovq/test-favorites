import { defineStore } from 'pinia'

export interface User {
  id: number
  name: string
  email: string
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    isAuthenticated: false,
    token: null as string | null
  }),
  
  getters: {
    currentUser: (state) => state.user,
    isLoggedIn: (state) => state.isAuthenticated
  },
  
  actions: {
    async login(email: string, password: string) {
      try {
        const { $api } = useNuxtApp()
        const response = await $api.auth.login({ email, password })
        
        this.user = response.data.user
        this.token = response.data.token
        this.isAuthenticated = true
        this.saveToLocalStorage()
        
        return response.data.user
      } catch (error: any) {
        throw new Error(error.data?.message || 'Ошибка входа')
      }
    },
    
    async register(name: string, email: string, password: string) {
      try {
        const { $api } = useNuxtApp()
        const response = await $api.auth.register({ name, email, password })
        
        this.user = response.data.user
        this.token = response.data.token
        this.isAuthenticated = true
        this.saveToLocalStorage()
        
        return response.data.user
      } catch (error: any) {
        throw new Error(error.data?.message || 'Ошибка регистрации')
      }
    },
    
    async logout() {
      try {
        const { $api } = useNuxtApp()
        await $api.auth.logout()
      } catch (error) {
        
      } finally {
        this.user = null
        this.isAuthenticated = false
        this.token = null
        this.clearLocalStorage()
      }
    },
    
    async checkAuth() {
      if (!this.token) {
        return false
      }
      
      try {
        const { $api } = useNuxtApp()
        const response = await $api.auth.getUser()
        this.user = response.data
        this.isAuthenticated = true
        return true
      } catch (error) {
        this.logout()
        return false
      }
    },
    
    saveToLocalStorage() {
      if (process.client) {
        localStorage.setItem('auth', JSON.stringify({
          user: this.user,
          isAuthenticated: this.isAuthenticated,
          token: this.token
        }))
      }
    },
    
    loadFromLocalStorage() {
      if (process.client) {
        const saved = localStorage.getItem('auth')
        if (saved) {
          const authData = JSON.parse(saved)
          this.user = authData.user
          this.isAuthenticated = authData.isAuthenticated
          this.token = authData.token
        }
      }
    },
    
    clearLocalStorage() {
      if (process.client) {
        localStorage.removeItem('auth')
      }
    }
  }
}) 