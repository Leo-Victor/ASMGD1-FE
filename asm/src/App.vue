<script setup lang="ts">
import Header from './components/Header.vue';
</script>

<template>
  <div id="app">
    <Header /> 
    
    <div class="container mt-4 mb-5">
      <router-view /> 
    </div>

    <footer class="bg-light text-center text-lg-start fixed-bottom">
        <div class="text-center p-3" style="background-color: rgba(0, 0, 0, 0.05);">
            © 2025 Bản quyền: Xây dựng giao diện tương tác Backend - SOF308
        </div>
    </footer>
  </div>
</template>