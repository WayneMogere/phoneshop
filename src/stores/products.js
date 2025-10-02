import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useProductsStore = defineStore('products',  {
   state: () => {
       const products = [
        {
            name: 'Iphone 17',
            price: 250000,
            description: 'Apple’s 2025 standard flagship',
            long_description: 'The iPhone 17 is Apples standard (non-Pro) flagship for 2025. It brings major upgrades in display, camera, chip performance, durability, and usability. Apple emphasizes balance: premium features without going all in on Pro level complexity (e.g. telephoto zooms, extra lenses, etc.).',
            image: '/public/images/iphone17.jpg',
            brand: 'iphone',
            quantity: 5
        },
        {
            name: 'Iphone 16',
            price: 200000,
            description: 'Apple’s 2024 standard flagship',
            long_description: 'iPhone 16 is Apple’s standard flagship offering (alongside the iPhone 16 Plus, Pro, etc.). It delivers upgrades over the 15 series especially in performance, camera capabilities, and battery life, while keeping a relatively familiar design footprint.',
            image: 'public/images/iphone16.jpg',
            brand: 'iphone',
            quantity: 15
        },
        {
            name: 'Iphone 15',
            price: 150000,
            description: 'Apple’s 2023 standard flagship',
            long_description: 'The iPhone 15, released in September 2023, is the non-Pro version of Apple’s 15-series lineup. It brings a number of improvements over earlier base models, combining strong performance, upgraded camera hardware, and modern features in a more accessible package.',
            image: 'public/images/iphone15.jpg',
            brand: 'iphone',
            quantity: 25
        },
        {
            name: 's25',
            price: 215000,
            description: 'Samsung’s 2025 compact flagship',
            long_description: 'The Samsung Galaxy S25 is the base variant in Samsung’s 2025 S-series lineup. While offering many of the flagship features, it balances size, performance, and price to appeal to users who want top-tier capability without the Ultra’s extras. Here are its full specs, strengths, and trade-offs.',
            image: 'public/images/s25.jpg',
            brand: 'Samsung',
            quantity: 10
        },
       ]
       const selectedProduct = ref(null)

       return{
           products,
           selectedProduct
       }
   },
   actions:{
       updateSelectedProduct (payload) {
           this.selectedProduct = payload
       },
   },
   persist: true,
})
