<template>
  <div class="home">
    <h1 class="text-center text-primary mb-4">🏠 Trang Chủ: Danh Sách Bài Viết Blog</h1>
    
    <div class="row">
      
      <div class="col-md-4 mb-4" v-for="post in posts" :key="post.id">
        <div class="card shadow-sm h-100">
          <img :src="post.image" class="card-img-top" alt="Bài viết">
          <div class="card-body">
            <h5 class="card-title text-success">{{ post.title }}</h5>
            <p class="card-text small">{{ post.summary }}</p>
            <router-link :to="`/post/${post.id}`" class="btn btn-sm btn-outline-primary">Xem chi tiết</router-link>
          </div>
          <div class="card-footer text-muted small">
            Đăng bởi: {{ post.author }}
          </div>
        </div>
      </div>

    </div>
    
    <div v-if="posts.length === 0" class="alert alert-info text-center mt-5">
      Hiện tại chưa có bài viết nào được đăng.
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

// ⭐ Khai báo dữ liệu giả lập cho danh sách bài viết (list rendering) ⭐
const posts = ref([
  { 
    id: 1, 
    title: 'Bài viết đầu tiên về Vue 3', 
    summary: 'Tổng quan về template syntax và data binding cơ bản.', 
    author: 'Admin',
    image: 'https://via.placeholder.com/400x200?text=Post+1'
  },
  { 
    id: 2, 
    title: 'Sử dụng Bootstrap trong dự án Vue', 
    summary: 'Cách cài đặt Bootstrap qua npm và tích hợp CSS vào main.ts/main.js.', 
    author: 'Giảng viên',
    image: 'https://via.placeholder.com/400x200?text=Post+2'
  },
  { 
    id: 3, 
    title: 'Hiểu về Vue Router và Authentication', 
    summary: 'Triển khai navigation guard để bảo vệ các route (Yêu cầu Y2).', 
    author: 'Học viên',
    image: 'https://via.placeholder.com/400x200?text=Post+3'
  },
]);
</script>

<style scoped>
.card-img-top {
  height: 200px;
  object-fit: cover;
}
</style>