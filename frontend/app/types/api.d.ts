export interface User {
  id: number
  name: string
  email: string
}

export interface Product {
  id: number
  name: string
  description: string
  price: number
  category: string
  stock: number
}

export interface AuthResponse {
  message: string
  data: {
    user: User
    token: string
  }
}

export interface UserResponse {
  data: User
}

export interface ProductsResponse {
  data: Product[]
}

export interface ProductResponse {
  data: Product
}

export interface FavoritesResponse {
  data: Product[]
}

export interface ApiError {
  message: string
  errors?: Record<string, string[]>
} 