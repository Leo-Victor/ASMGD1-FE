<template>
  <div class="row justify-content-center">
    <div class="col-md-5 col-lg-4">
      <div class="card shadow-lg p-4 mt-5">
        <h3 class="card-title text-center text-success mb-4">Đăng Nhập Hệ Thống</h3>

        <form @submit.prevent="handleLogin">

          <div class="mb-3">
            <label for="email" class="form-label">Email hoặc Tên đăng nhập</label>
            <input type="text" class="form-control" id="email" v-model="credentials.email" required>
          </div>

          <div class="mb-4">
            <label for="password" class="form-label">Mật khẩu</label>
            <input type="password" class="form-control" id="password" v-model="credentials.password" required>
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

// File: src/views/Login.vue (chỉ phần script được sửa)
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

    // Dữ liệu ĐĂNG NHẬP CÓ SẴN
    const USER_EMAIL = 'test@example.com';
    const USER_PASS = '123456';
    const USER_NAME = 'Học Viên FPT'; // ⭐ Tên người dùng cố định ⭐

    const handleLogin = () => {
      // 1. Kiểm tra Email và Mật khẩu (Giả lập)
      // Ở đây mình đang check cứng mật khẩu là '123456' cho dễ test
      if (credentials.value.password === '123456') {

        // 2. MẶC ĐỊNH LÀ USER
        let role = 'user';
        let name = 'Học Viên FPT';

        // 3. LOGIC PHÂN QUYỀN:
        // Nếu email nhập vào là 'admin@blog.com' thì gán role = 'admin'
        if (credentials.value.email === 'admin@blog.com') {
          role = 'admin';       // <--- Gán quyền Admin
          name = 'Quản Trị Viên'; // <--- Đổi tên hiển thị
        } else {
          // Nếu là email khác, lấy luôn phần tên trước @ làm tên người dùng
          name = credentials.value.email.split('@')[0];
        }

        // 4. Gửi thông tin (Email, Tên, Role) vào Store để lưu lại
        login(credentials.value.email, name, role);

        // 5. Chuyển hướng
        alert(`Đăng nhập thành công với quyền: ${role.toUpperCase()}`);
        router.push({ name: 'Home' });

      } else {
        alert('Mật khẩu không đúng! (Gợi ý: 123456)');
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