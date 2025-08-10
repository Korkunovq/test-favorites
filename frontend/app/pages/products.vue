<template>
  <div>
    <h1 class="text-3xl font-bold mb-6 mt-6">Товары</h1>
    <div v-if="loading" class="text-center py-8">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
      <p class="mt-4 text-gray-600">Загрузка товаров...</p>
    </div>
    <div v-else-if="error" class="text-center py-8">
      <p class="text-red-500">{{ error }}</p>
    </div>
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="product in products" 
        :key="product.id" 
        class="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
      >
        <h3 class="text-xl font-semibold mb-2">{{ product.name }}</h3>
        <p class="text-gray-600 mb-2">{{ product.description }}</p>
        <div class="flex justify-between items-center">
          <span class="text-2xl font-bold text-blue-600">{{ product.price }} ₽</span>
          <button 
            @click="toggleFavorite(product)"
            :class="[
              'px-4 py-2 rounded-lg transition-colors',
              isFavorite(product.id) 
                ? 'bg-red-500 text-white hover:bg-red-600' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            ]"
          >
            {{ isFavorite(product.id) ? 'В избранном' : 'В избранное' }}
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

const productStore = useProductStore()
const favoriteStore = useFavoriteStore()
const { $api } = useNuxtApp()

const products = ref([])
const loading = ref(true)
const error = ref('')

const isFavorite = (productId) => {
  return favoriteStore.isFavorite(productId)
}

const toggleFavorite = async (product) => {
  try {
    if (isFavorite(product.id)) {
      await $api.favorites.remove(product.id)
      favoriteStore.removeFromFavorites(product.id)
    } else {
      await $api.favorites.add(product.id)
      favoriteStore.addToFavorites(product.id)
    }
  } catch (err) {
    console.error('Ошибка при работе с избранным:', err)
  }
}

onMounted(async () => {
  try {
    const response = await $api.products.getAll()
    products.value = response.data || []
  } catch (err) {
    error.value = 'Ошибка при загрузке товаров'
    console.error(err)
  } finally {
    loading.value = false
  }
})
</script> 