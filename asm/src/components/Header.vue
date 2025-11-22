<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
    <div class="container-fluid">
      <router-link class="navbar-brand" to="/">QUẢN LÝ BLOG - SOF308</router-link>
      
      <button 
        class="navbar-toggler" 
        type="button" 
        data-bs-toggle="collapse" 
        data-bs-target="#navbarNav" 
        aria-controls="navbarNav" 
        aria-expanded="false" 
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link class="nav-link" aria-current="page" to="/">Trang Chủ</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/new-post">Đăng Bài</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/profile">Thông tin cá nhân</router-link>
          </li>
        </ul>
        
        <div class="d-flex">
          <router-link class="btn btn-outline-light me-2" to="/login">Đăng nhập</router-link>
          <router-link class="btn btn-warning" to="/register">Đăng ký</router-link>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Header',
}
</script>

<style scoped>
/* Optional custom styling */
</style>