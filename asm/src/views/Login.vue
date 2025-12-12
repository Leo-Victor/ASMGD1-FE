<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '../stores/auth';

const router = useRouter();
const { login } = useAuth();

const credentials = ref({ email: '', password: '' });

const handleLogin = () => {
  const inputEmail = credentials.value.email;
  const inputPass = credentials.value.password;

  // 1. KIỂM TRA TRONG "DATABASE GIẢ" (LocalStorage)
  const storedUserJson = localStorage.getItem(inputEmail);
  let isValid = false;
  let userData: any = null;

  if (storedUserJson) {
    // Nếu đã từng cập nhật profile -> Dùng thông tin mới
    const storedUser = JSON.parse(storedUserJson);
    if (storedUser.password && storedUser.password === inputPass) {
      isValid = true;
      userData = storedUser;
    }
  } else {
    // Nếu chưa từng cập nhật -> Dùng tài khoản mặc định
    // Admin mặc định
    if (inputEmail === 'admin@blog.com' && inputPass === '123456') {
      isValid = true;
      userData = { name: 'Quản Trị Viên', email: inputEmail, role: 'admin', avatar: '' };
    } 
    // User mặc định (hoặc bất kỳ email nào với pass 123456)
    else if (inputPass === '123456') {
      isValid = true;
      userData = { name: inputEmail.split('@')[0], email: inputEmail, role: 'user', avatar: '' };
    }
  }

  // 2. XỬ LÝ KẾT QUẢ
  if (isValid && userData) {
    login(userData); // Gọi hàm login mới
    alert(`Đăng nhập thành công! Xin chào ${userData.name}`);
    router.push({ name: 'Home' });
  } else {
    alert('❌ Sai thông tin đăng nhập!\nGợi ý: Nếu chưa đổi pass thì dùng 123456.');
  }
};
</script>

<template>
  <div class="row justify-content-center">
    <div class="col-md-5 col-lg-4">
      <div class="card shadow-lg p-4 mt-5 border-0 rounded-4">
        <h3 class="card-title text-center text-primary mb-4 fw-bold">Đăng Nhập Hệ Thống</h3>

        <form @submit.prevent="handleLogin">
          <div class="mb-3">
            <label class="form-label fw-bold small">Email</label>
            <input type="text" class="form-control bg-light" v-model="credentials.email" required placeholder="admin@blog.com">
          </div>

          <div class="mb-4">
            <label class="form-label fw-bold small">Mật khẩu</label>
            <input type="password" class="form-control bg-light" v-model="credentials.password" required placeholder="******">
          </div>

          <button type="submit" class="btn btn-primary w-100 rounded-pill fw-bold py-2">Đăng Nhập</button>

          <p class="text-center mt-3 small">
            Chưa có tài khoản? 
            <router-link to="/register" class="fw-bold text-decoration-none">Đăng ký ngay</router-link>
          </p>
        </form>
      </div>
    </div>
  </div>
</template>