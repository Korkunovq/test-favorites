<template>
  <div class="text-center py-8">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
    <p class="mt-4 text-gray-600">Загрузка...</p>
  </div>
</template>

<script setup>
const authStore = useAuthStore()
const router = useRouter()

onMounted(() => {
  if (process.client) {
    authStore.loadFromLocalStorage()
  }
  
  if (authStore.isAuthenticated) {
    router.push('/products')
  } else {
    router.push('/login')
  }
})
</script> 