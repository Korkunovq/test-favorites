export default defineNuxtPlugin(() => {
  const favoriteStore = useFavoriteStore()
  const authStore = useAuthStore()
  
  favoriteStore.loadFromLocalStorage()
  authStore.loadFromLocalStorage()
}) 