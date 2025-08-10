export default defineNuxtRouteMiddleware(async (to) => {
  const authStore = useAuthStore()
  
  if (process.client && !authStore.isAuthenticated && authStore.token) {
    await authStore.init()
  }
  
  if (authStore.isLoading) {
    return
  }
  
  if (!authStore.isAuthenticated) {
    return navigateTo('/login')
  }
}) 