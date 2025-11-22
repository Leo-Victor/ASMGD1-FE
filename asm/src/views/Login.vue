<template>
  <div class="row justify-content-center">
    <div class="col-md-6 col-lg-5">
      <div class="card shadow-lg p-4 mt-5">
        <h3 class="card-title text-center text-success mb-4">Đăng Nhập Hệ Thống</h3>
        
        <form @submit.prevent="handleLogin">
          
          <div class="mb-3">
            <label for="email" class="form-label">Email hoặc Tên đăng nhập</label>
            <input 
              type="text" 
              class="form-control" 
              id="email" 
              v-model="credentials.email"
              required
            >
          </div>

          <div class="mb-4">
            <label for="password" class="form-label">Mật khẩu</label>
            <input 
              type="password" 
              class="form-control" 
              id="password" 
              v-model="credentials.password"
              required
            >
          </div>

          <button type="submit" class="btn btn-success w-100">Đăng Nhập</button>

          <p class="text-center mt-3">
            Chưa có tài khoản? 
            <router-link to="/register">Đăng ký ngay</router-link>
          </p>
          
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue';
import { useRouter } from 'vue-router'; 
import { useAuth } from '../stores/auth'; 

export default {
  name: 'Login',
  setup() {
    const router = useRouter();
    const { login } = useAuth();
    const credentials = ref({ email: '', password: '' });
    
    // (Giả sử bạn đang dùng logic kiểm tra mật khẩu giả lập)
    const USER_EMAIL = 'test@example.com';
    const USER_PASS = '123456'; 

    const handleLogin = () => {
      // 1. Logic kiểm tra đăng nhập
      if (credentials.value.email === USER_EMAIL && credentials.value.password === USER_PASS) {
        
        // 2. Gọi hàm login() và hiển thị thông báo
        login();
        alert(`Đăng nhập thành công (Giả lập). Email: ${credentials.value.email}`);
        
        // ⭐ BƯỚC QUAN TRỌNG: Gọi chuyển hướng NGAY SAU alert ⭐
        router.push({ name: 'Home' }); // <-- Đảm bảo dòng này được gọi
        
      } else {
        alert('Email hoặc Mật khẩu không đúng. Vui lòng thử lại.');
        credentials.value.password = ''; 
      }
    };

    return {
      credentials,
      handleLogin,
    };
  },
}
</script>

<style scoped>
.card-title {
  font-weight: 600;
}
</style>