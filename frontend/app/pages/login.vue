<template>
  <div class="max-w-md mx-auto mt-8">
    <h1 class="text-3xl font-bold mb-6 text-center mt-6">Вход</h1>
    <form @submit.prevent="handleLogin" class="space-y-4">
      <div>
        <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          id="email"
          v-model="email"
          type="email"
          required
          :disabled="loading"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          placeholder="Введите email"
        />
      </div>
      <div>
        <label for="password" class="block text-sm font-medium text-gray-700 mb-1">
          Пароль
        </label>
        <input
          id="password"
          v-model="password"
          type="password"
          required
          :disabled="loading"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          placeholder="Введите пароль"
        />
      </div>
      <div v-if="error" class="text-red-500 text-sm">
        {{ error }}
      </div>
      <button
        type="submit"
        :disabled="loading"
        class="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {{ loading ? 'Вход...' : 'Войти' }}
      </button>
    </form>
    <div class="mt-4 text-center">
      <p class="text-gray-600">
        Нет аккаунта? 
        <NuxtLink to="/register" class="text-blue-500 hover:text-blue-600">
          Зарегистрироваться
        </NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  middleware: 'guest'
})

const authStore = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

const handleLogin = async () => {
  if (loading.value) return
  
  loading.value = true
  error.value = ''
  
  try {
    await authStore.login(email.value, password.value)
    router.push('/')
  } catch (err) {
    error.value = err.message || 'Произошла ошибка при входе'
  } finally {
    loading.value = false
  }
}
</script> 