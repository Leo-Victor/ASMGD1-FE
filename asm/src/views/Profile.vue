<template>
  <div class="row justify-content-center">
    <div class="col-md-7">
      <div class="card shadow-lg p-4 mt-4">
        <h3 class="card-title text-center text-secondary mb-4">👤 Quản Lý Thông Tin Cá Nhân</h3>
        
        <div class="text-center mb-4">
          <img 
            :src="profile.avatarUrl || 'https://via.placeholder.com/150?text=Avatar'" 
            class="rounded-circle mb-3" 
            style="width: 150px; height: 150px; object-fit: cover;"
            alt="Ảnh đại diện"
          >
          <div class="col-md-6 mx-auto">
             <input type="file" class="form-control form-control-sm" @change="handleAvatarChange">
          </div>
        </div>

        <form @submit.prevent="updateProfile">
          
          <div class="mb-3">
            <label for="name" class="form-label">Tên người dùng</label>
            <input 
              type="text" 
              class="form-control" 
              id="name" 
              v-model="profile.name"
              required
            >
          </div>

          <div class="mb-3">
            <label for="email" class="form-label">Email</label>
            <input 
              type="email" 
              class="form-control bg-light" 
              id="email" 
              v-model="profile.email"
              readonly 
            >
          </div>

          <div class="mb-4">
            <label for="newPassword" class="form-label">Mật khẩu mới (Để trống nếu không đổi)</label>
            <input 
              type="password" 
              class="form-control" 
              id="newPassword" 
              v-model="profile.newPassword"
              placeholder="Nhập mật khẩu mới"
            >
          </div>

          <button type="submit" class="btn btn-secondary w-100">Cập Nhật Thông Tin</button>
          
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue';

export default {
  name: 'Profile',
  setup() {
    // ⭐ YÊU CẦU Y2.4: Data Binding cho thông tin cá nhân ⭐
    const profile = ref({
      name: 'Nguyễn Văn A',
      email: 'a.nguyen@fpt.edu.vn',
      avatarUrl: '', // URL ảnh hiện tại
      newPassword: '',
      newAvatarFile: null,
    });

    // Xử lý khi chọn ảnh đại diện mới
    const handleAvatarChange = (event) => {
      const file = event.target.files[0];
      if (file) {
        profile.value.newAvatarFile = file;
        console.log('Đã chọn file ảnh mới:', file.name);
        // Tùy chọn: Hiển thị ảnh preview ngay lập tức
        profile.value.avatarUrl = URL.createObjectURL(file);
      }
    };

    // Hàm xử lý cập nhật thông tin (Event Handling)
    const updateProfile = () => {
      console.log('Dữ liệu cập nhật:', profile.value);

      // TODO: Thêm logic gọi API để gửi dữ liệu cập nhật (Authentication)
      alert(`Thông tin của ${profile.value.name} đã được cập nhật thành công (Giả lập)!`);

      // Reset mật khẩu mới sau khi cập nhật
      profile.value.newPassword = '';
    };

    return {
      profile,
      updateProfile,
      handleAvatarChange,
    };
  },
}
</script>

<style scoped>
.card-title {
  font-weight: 700;
}
</style>