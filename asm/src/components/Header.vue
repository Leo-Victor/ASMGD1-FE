<script setup lang="ts">
import { useAuth } from '../stores/auth';
import { useRouter } from 'vue-router';

// ⭐ Lấy cả isAuthenticated và userName từ store ⭐
// Lấy thêm userRole từ store
const { isAuthenticated, userName, userRole, logout } = useAuth();
const router = useRouter();

const handleLogout = () => {
  logout();
  router.push({ name: 'Login' });
};


</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
    <div class="container-fluid">
      <router-link class="navbar-brand" to="/">QUẢN LÝ BLOG - SOF308</router-link>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
        aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse justify-content-between" id="navbarNav">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link class="nav-link" to="/">Trang Chủ</router-link>
          </li>
          <li class="nav-item" v-if="userRole === 'admin'">
            <router-link class="nav-link fw-bold text-warning" to="/admin-approve">🛡️ Duyệt Bài</router-link>
          </li>
          <li class="nav-item" v-if="isAuthenticated">
            <router-link class="nav-link" to="/new-post">Đăng Bài</router-link>
          </li>
          <li class="nav-item" v-if="isAuthenticated">
            <router-link class="nav-link" to="/profile">Thông tin cá nhân</router-link>
          </li>
        </ul>

        <div class="d-flex">

          <template v-if="!isAuthenticated">
            <router-link class="btn btn-outline-light me-2" to="/login">Đăng nhập</router-link>
            <router-link class="btn btn-warning" to="/register">Đăng ký</router-link>
          </template>

          <template v-else>
            <span class="navbar-text text-white me-3">Xin chào, {{ userName }}!</span>
            <button class="btn btn-danger" @click="handleLogout">Đăng xuất</button>
          </template>

        </div>
      </div>
    </div>
  </nav>
</template>