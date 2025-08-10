import { defineStore } from 'pinia'

export const useFavoriteStore = defineStore('favorite', {
  state: () => ({
    favorites: [] as number[]
  }),
  
  getters: {
    isFavorite: (state) => {
      return (productId: number) => state.favorites.includes(productId)
    },
    
    favoritesCount: (state) => state.favorites.length
  },
  
  actions: {
    toggleFavorite(productId: number) {
      const index = this.favorites.indexOf(productId)
      if (index > -1) {
        this.favorites.splice(index, 1)
      } else {
        this.favorites.push(productId)
      }
      // Сохраняем в localStorage
      this.saveToLocalStorage()
    },
    
    addToFavorites(productId: number) {
      if (!this.favorites.includes(productId)) {
        this.favorites.push(productId)
        this.saveToLocalStorage()
      }
    },
    
    removeFromFavorites(productId: number) {
      const index = this.favorites.indexOf(productId)
      if (index > -1) {
        this.favorites.splice(index, 1)
        this.saveToLocalStorage()
      }
    },
    
    clearFavorites() {
      this.favorites = []
      this.saveToLocalStorage()
    },
    
    saveToLocalStorage() {
      if (process.client) {
        localStorage.setItem('favorites', JSON.stringify(this.favorites))
      }
    },
    
    loadFromLocalStorage() {
      if (process.client) {
        const saved = localStorage.getItem('favorites')
        if (saved) {
          this.favorites = JSON.parse(saved)
        }
      }
    }
  }
}) 