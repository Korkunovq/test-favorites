<template>
  <div>
    <nav v-if="!isLoading" class="bg-gray-800 text-white p-4">
      <div class="container mx-auto flex justify-between items-center">
        <NuxtLink to="/" class="text-xl font-bold">Магазин</NuxtLink>
        <div class="flex space-x-4">
          <NuxtLink v-if="authStore.isAuthenticated" to="/products" class="hover:text-gray-300">Товары</NuxtLink>
          <NuxtLink v-if="authStore.isAuthenticated" to="/favorites" class="hover:text-gray-300">Избранное</NuxtLink>
          <template v-if="!authStore.isAuthenticated">
            <NuxtLink to="/login" class="hover:text-gray-300">Войти</NuxtLink>
            <NuxtLink to="/register" class="hover:text-gray-300">Регистрация</NuxtLink>
          </template>
          <button 
            v-if="authStore.isAuthenticated" 
            @click="handleLogout" 
            class="hover:text-gray-300"
          >
            Выйти
          </button>
        </div>
      </div>
    </nav>
    <main class="container mx-auto p-4">
      <NuxtPage />
    </main>
  </div>
</template>

<script setup>
const authStore = useAuthStore()
const router = useRouter()
const isLoading = ref(true)

onMounted(() => {
  if (process.client) {
    authStore.loadFromLocalStorage()
  }
  setTimeout(() => {
    isLoading.value = false
  }, 100)
})

const handleLogout = async () => {
  await authStore.logout()
  router.push('/')
}
</script>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
}
</style>
