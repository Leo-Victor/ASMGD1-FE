<template>
  <div class="row justify-content-center">
    <div class="col-md-6 col-lg-5">
      <div class="card shadow-lg p-4 mt-5">
        <h3 class="card-title text-center text-primary mb-4">Đăng Ký Tài Khoản</h3>
        
        <form @submit.prevent="handleRegister">
          
          <div class="mb-3">
            <label for="name" class="form-label">Tên người dùng</label>
            <input 
              type="text" 
              class="form-control" 
              id="name" 
              v-model="user.name"
              required
            >
          </div>

          <div class="mb-3">
            <label for="email" class="form-label">Email</label>
            <input 
              type="email" 
              class="form-control" 
              id="email" 
              v-model="user.email"
              required
            >
          </div>

          <div class="mb-4">
            <label for="password" class="form-label">Mật khẩu</label>
            <input 
              type="password" 
              class="form-control" 
              id="password" 
              v-model="user.password"
              required
            >
          </div>

          <button type="submit" class="btn btn-primary w-100">Đăng Ký</button>

          <p class="text-center mt-3">
            Đã có tài khoản? 
            <router-link to="/login">Đăng nhập ngay</router-link>
          </p>
          
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue';

export default {
  name: 'Register',
  setup() {
    // ⭐ YÊU CẦU Y2.1: Sử dụng Data Binding và Reactivity (v-model) ⭐
    // ref() tạo ra một biến reactive để lưu trữ dữ liệu form
    const user = ref({
      name: '',
      email: '',
      password: '',
    });

    // Hàm xử lý sự kiện khi submit form (Event Handling)
    const handleRegister = () => {
      // In ra dữ liệu để kiểm tra (tạm thời)
      console.log('Đăng ký với thông tin:', user.value);

      // TODO: Thêm logic gọi API đăng ký tại đây (Phần Authentication cơ bản trong Y2)
      alert(`Đăng ký thành công (Giả lập). Tên: ${user.value.name}, Email: ${user.value.email}`);
      
      // Reset form sau khi đăng ký
      user.value.name = '';
      user.value.email = '';
      user.value.password = '';
    };

    return {
      user,
      handleRegister,
    };
  },
}
</script>

<style scoped>
/* Có thể tùy chỉnh thêm style nếu cần */
.card-title {
  font-weight: 600;
}
</style>