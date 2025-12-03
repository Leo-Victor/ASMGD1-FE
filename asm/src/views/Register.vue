<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '../stores/auth'; // Import store để đăng nhập ngay sau khi đăng ký

const router = useRouter();
const { login } = useAuth(); // Lấy hàm login từ store

// Thêm thuộc tính 'role' vào đối tượng user, mặc định là 'user'
const user = ref({
  name: '',
  email: '',
  password: '',
  role: 'user' 
});

const handleRegister = () => {
  // Giả lập đăng ký thành công
  console.log('Đăng ký với thông tin:', user.value);

  // ⭐ GỌI HÀM LOGIN ĐỂ ĐĂNG NHẬP LUÔN VỚI ROLE ĐÃ CHỌN ⭐
  // login(email, name, role)
  login(user.value.email, user.value.name, user.value.role);

  alert(`Đăng ký thành công! Chào mừng ${user.value.role === 'admin' ? 'Quản Trị Viên' : 'Thành viên'} ${user.value.name}`);
  
  // Chuyển hướng về trang chủ
  router.push({ name: 'Home' });
};
</script>

<template>
  <div class="row justify-content-center">
    <div class="col-md-6 col-lg-5">
      <div class="card shadow-lg p-4 mt-5">
        <h3 class="card-title text-center text-primary mb-4">Đăng Ký Tài Khoản</h3>
        
        <form @submit.prevent="handleRegister">
          
          <div class="mb-3">
            <label class="form-label">Tên người dùng</label>
            <input type="text" class="form-control" v-model="user.name" required placeholder="Nhập tên của bạn">
          </div>

          <div class="mb-3">
            <label class="form-label">Email</label>
            <input type="email" class="form-control" v-model="user.email" required placeholder="name@example.com">
          </div>

          <div class="mb-3">
            <label class="form-label">Mật khẩu</label>
            <input type="password" class="form-control" v-model="user.password" required placeholder="******">
          </div>

          <div class="mb-4">
            <label class="form-label">Vai trò đăng ký</label>
            <select class="form-select" v-model="user.role">
              <option value="user">Người dùng (User)</option>
              <option value="admin">Quản trị viên (Admin)</option>
            </select>
            <div class="form-text text-muted">
              *Chọn "Quản trị viên" để test chức năng duyệt/xóa bài.
            </div>
          </div>

          <button type="submit" class="btn btn-primary w-100">Đăng Ký Ngay</button>

          <p class="text-center mt-3">
            Đã có tài khoản? 
            <router-link to="/login">Đăng nhập ngay</router-link>
          </p>
          
        </form>
      </div>
    </div>
  </div>
</template>