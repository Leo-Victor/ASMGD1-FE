<script setup lang="ts">
import Header from './components/Header.vue';

// export default {
//   name: 'App',
//   components: {
//     Header,
//   }
// }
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

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
