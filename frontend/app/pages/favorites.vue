<template>
  <div>
    <h1 class="text-3xl font-bold mb-6 mt-6">Избранные товары</h1>
    <div v-if="loading" class="text-center py-8">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
      <p class="mt-4 text-gray-600">Загрузка избранного...</p>
    </div>
    <div v-else-if="error" class="text-center py-8">
      <p class="text-red-500">{{ error }}</p>
    </div>
    <div v-else-if="favoriteProducts.length === 0" class="text-center py-8">
      <p class="text-gray-500 text-lg">У вас пока нет избранных товаров</p>
      <NuxtLink 
        to="/products" 
        class="inline-block mt-4 bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
      >
        Перейти к товарам
      </NuxtLink>
    </div>
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="product in favoriteProducts" 
        :key="product.id" 
        class="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
      >
        <h3 class="text-xl font-semibold mb-2">{{ product.name }}</h3>
        <p class="text-gray-600 mb-2">{{ product.description }}</p>
        <div class="flex justify-between items-center">
          <span class="text-2xl font-bold text-blue-600">{{ product.price }} ₽</span>
          <button 
            @click="removeFromFavorites(product.id)"
            class="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
          >
            Удалить из избранного
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  middleware: ['auth']
})


const { $api } = useNuxtApp()
const favoriteStore = useFavoriteStore()

const favoriteProducts = ref([])
const loading = ref(true)
const error = ref('')

const removeFromFavorites = async (productId) => {
  try {
    await $api.favorites.remove(productId)
    favoriteProducts.value = favoriteProducts.value.filter(product => product.id !== productId)
    favoriteStore.removeFromFavorites(productId)
  } catch (err) {
    console.error('Ошибка при удалении из избранного:', err)
  }
}

onMounted(async () => {
  try {
    const response = await $api.favorites.getAll()
    favoriteProducts.value = response.data || []
  } catch (err) {
    error.value = 'Ошибка при загрузке избранного'
    console.error(err)
  } finally {
    loading.value = false
  }
})
</script> 