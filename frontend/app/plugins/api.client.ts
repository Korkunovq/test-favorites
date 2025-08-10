export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  
  const apiBaseUrl = 'http://localhost:8000/api'
  
  const api = {
    async request<T>(endpoint: string, options: any = {}): Promise<T> {
      const url = `${apiBaseUrl}${endpoint}`
      
      const defaultHeaders = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      }
      
      const authStore = useAuthStore()
      if (authStore.token) {
        defaultHeaders['Authorization'] = `Bearer ${authStore.token}`
      }
      
      const config = {
        headers: {
          ...defaultHeaders,
          ...options.headers,
        },
        ...options,
      }
      
      try {
        const response = await $fetch<T>(url, config)
        return response
      } catch (error: any) {
        if (error.response?.status === 401) {
          
          authStore.logout()
          navigateTo('/login')
        }
        throw error
      }
    },
    
    auth: {
      async register(data: { name: string; email: string; password: string }) {
        return api.request<AuthResponse>('/register', {
          method: 'POST',
          body: data,
        })
      },
      
      async login(data: { email: string; password: string }) {
        return api.request<AuthResponse>('/login', {
          method: 'POST',
          body: data,
        })
      },
      
      async logout() {
        return api.request<{ message: string }>('/logout', {
          method: 'POST',
        })
      },
      
      async getUser() {
        return api.request<UserResponse>('/user')
      },
    },
    
    products: {
      async getAll() {
        return api.request<ProductsResponse>('/products')
      },
      
      async getById(id: number) {
        return api.request<ProductResponse>(`/products/${id}`)
      },
    },
    
    favorites: {
      async getAll() {
        return api.request<FavoritesResponse>('/me/favorites')
      },
      
      async add(productId: number) {
        return api.request<{ message: string }>(`/favorites/${productId}`, {
          method: 'POST',
        })
      },
      
      async remove(productId: number) {
        return api.request<{ message: string }>(`/favorites/${productId}`, {
          method: 'DELETE',
        })
      },
    },
  }
  
  return {
    provide: {
      api,
    },
  }
}) 