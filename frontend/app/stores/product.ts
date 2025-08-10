import { defineStore } from 'pinia'

export interface Product {
  id: number
  name: string
  description: string
  price: number
  image: string
}

export const useProductStore = defineStore('product', {
  state: () => ({
    products: [] as Product[]
  }),
  
  getters: {
    getProductById: (state) => {
      return (id: number) => state.products.find(product => product.id === id)
    }
  },
  
  actions: {
    addProduct(product: Omit<Product, 'id'>) {
      const newId = Math.max(...this.products.map(p => p.id)) + 1
      this.products.push({ ...product, id: newId })
    },
    
    removeProduct(id: number) {
      const index = this.products.findIndex(product => product.id === id)
      if (index > -1) {
        this.products.splice(index, 1)
      }
    }
  }
}) 