const { createApp, ref, computed, reactive, toRefs } = Vue

const app = createApp({
    setup() {
        const cart = ref([])
        const premium = ref(true)
        function updateCart(id) {
            cart.value.push(id)
        }
        
        function removeFromCart(id) {
            const index = cart.value.indexOf(id)
            if (index > -1) {
                cart.value.splice(index, 1)
            }
        }
        const productDetails = ref([
            'High quality materials',
            'Comfortable fit',
            'Durable construction',
            'Available in multiple colors',
            'Machine washable'
        ])
        
        const cartCount = computed(() => {
            const counts = {}
            cart.value.forEach(id => {
                counts[id] = (counts[id] || 0) + 1
            })
            return Object.entries(counts).map(([id, count]) => `Product ${id}: ${count}`).join(', ') || '0'
        })
        
        return {
            cart,
            premium,
            updateCart,
            removeFromCart,
            productDetails,
            cartCount
        }
    }
})

app.component('product-display', productDisplay)
app.component('product-details', productDetails)
app.component('review-form', reviewForm)
app.component('review-list',reviewList)
app.mount('#app')