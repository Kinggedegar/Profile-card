<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4">
    <div class="w-full max-w-sm">
      <div class="bg-white rounded-2xl shadow-xl overflow-hidden">

        <div class="h-40 relative">
          <img 
            src="/public/computer-screen-laptop-office-workspace-with-color-palettes.jpg"
            class="w-full h-full object-cover"
          />
        </div>

        <div class="relative -mt-14 flex justify-center">
          <div class="w-28 h-28 rounded-full border-4 border-white shadow-xl overflow-hidden">
            <img 
              src="/public/kinggede.jpeg"
              class="w-full h-full object-cover"
            />
          </div>
        </div>

        <div class="text-center px-6 pb-8 mt-4">
          <h1 class="text-2xl font-bold text-gray-800">King S. Gedegar</h1>
          <p class="text-gray-600 mt-2">
            Web Developer | Techie | Digital Marketor
          </p>

          <div class="flex justify-center gap-6 mt-6">
            

            <button 
              @click="likes++"
              class="flex items-center gap-2 bg-gray-100 hover:bg-gray-300 px-5 py-2 rounded-full transition transform hover:scale-110"
            >
              <i class="fa-solid fa-heart text-red-600 text-xl"></i>
              <span class="font-semibold">{{ likes }}</span>
            </button>

            <button 
              class="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-full transition transform hover:scale-110"
            >
              <i class="fa-solid fa-bell text-xl"></i>
              <span class="font-semibold">Subscribe</span>
            </button>

          </div>

          <div class="flex justify-center gap-6 mt-8 text-3xl">
            <a 
              href="https://facebook.com/yourpage" 
              target="_blank" 
              class="text-blue-600 hover:scale-125 transition"
            >
              <i class="fa-brands fa-facebook"></i>
            </a>
            <a 
              href="https://youtube.com/@yourchannel" 
              target="_blank" 
              class="text-red-600 hover:scale-125 transition"
            >
              <i class="fa-brands fa-youtube"></i>
            </a>

            <a 
              href="https://instagram.com/yourname" 
              target="_blank" 
              class="text-pink-600 hover:scale-125 transition"
            >
              <i class="fa-brands fa-instagram"></i>
            </a>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const likes = ref(250);
</script>

<style scoped>
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css');
</style>
