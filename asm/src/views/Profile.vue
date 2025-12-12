<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useAuth } from '../stores/auth';

// Lấy hàm updateUser từ store để cập nhật Header ngay lập tức
const { userName, userRole, userAvatar, updateUser } = useAuth(); 

const user = ref({
  name: '',
  email: '',
  avatar: '',
  role: ''
});

const newPassword = ref('');
const fileInput = ref<HTMLInputElement | null>(null);

// Hàm tạo avatar mặc định
const getAvatar = (name: string) => {
  const initial = name ? name.charAt(0).toUpperCase() : 'U';
  return `https://ui-avatars.com/api/?name=${initial}&background=random&color=fff&rounded=true&bold=true`;
};

onMounted(() => {
  // Lấy thông tin hiện tại từ Store
  user.value.name = userName.value;
  user.value.role = userRole.value;
  
  // Lấy email từ session cũ
  const savedSession = localStorage.getItem('user_auth_session');
  if (savedSession) {
    const parsed = JSON.parse(savedSession);
    user.value.email = parsed.email;
    user.value.avatar = parsed.avatar || getAvatar(parsed.name);
  }
});

const triggerFileInput = () => { fileInput.value?.click(); };

const handleAvatarChange = (event: any) => {
  const file = event.target.files[0];
  if (file) {
    // Kiểm tra dung lượng ảnh (Giới hạn 2MB để tránh lỗi LocalStorage)
    if (file.size > 2 * 1024 * 1024) {
      alert("⚠️ Ảnh quá lớn! Vui lòng chọn ảnh dưới 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        user.value.avatar = e.target.result as string;
      }
    };
    reader.readAsDataURL(file);
  }
};

const updateProfile = () => {
  // 1. CẬP NHẬT HEADER NGAY LẬP TỨC
  updateUser(user.value.name, user.value.avatar);

  // 2. LƯU VÀO "DATABASE GIẢ" ĐỂ LẦN SAU LOGIN ĐƯỢC
  const dbKey = user.value.email; // Dùng email làm key
  const userData = {
    ...user.value,
    password: newPassword.value // Lưu mật khẩu mới (nếu có)
  };

  // Nếu người dùng không nhập pass mới thì giữ pass cũ (nếu có trong db) hoặc mặc định
  const existingUser = localStorage.getItem(dbKey);
  if (!newPassword.value && existingUser) {
    userData.password = JSON.parse(existingUser).password;
  } else if (!newPassword.value) {
    userData.password = '123456'; // Mặc định nếu chưa đổi lần nào
  }

  // Lưu xuống LocalStorage (Giả lập DB update)
  localStorage.setItem(dbKey, JSON.stringify(userData));

  alert('✅ Đã cập nhật thông tin thành công!');
  newPassword.value = ''; 
};
</script>

<template>
  <div class="profile-container py-5">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-md-8 col-lg-6">
          
          <div class="card shadow-lg border-0 rounded-4 overflow-hidden">
            
            <div class="card-header bg-primary p-5 text-center position-relative" style="background: linear-gradient(135deg, #1877f2, #00c6ff);">
              <h3 class="text-white fw-bold mb-0">Hồ Sơ Cá Nhân</h3>
            </div>

            <div class="position-absolute start-50 translate-middle text-center" style="top: 140px;">
              <div class="avatar-wrapper position-relative d-inline-block">
                <img :src="user.avatar || getAvatar(user.name)" 
                     class="rounded-circle border border-4 border-white shadow bg-white object-fit-cover" 
                     width="130" height="130">
                
                <button class="btn btn-light rounded-circle shadow-sm position-absolute bottom-0 end-0 border" 
                        style="width: 35px; height: 35px; padding: 0;" @click="triggerFileInput">
                  <i class="bi bi-camera-fill text-dark"></i>
                </button>
                <input type="file" ref="fileInput" class="d-none" accept="image/*" @change="handleAvatarChange">
              </div>
            </div>

            <div class="card-body pt-5 mt-4 px-4 px-md-5">
              <div class="text-center mb-4">
                <h4 class="fw-bold text-dark mt-2">{{ user.name }}</h4>
                <span class="badge bg-secondary bg-opacity-10 text-secondary border border-secondary px-3 py-1 rounded-pill">
                  {{ user.role === 'admin' ? 'Quản Trị Viên' : 'Thành Viên' }}
                </span>
              </div>

              <form @submit.prevent="updateProfile">
                <div class="mb-3">
                  <label class="form-label fw-bold text-muted small">Tên hiển thị</label>
                  <input type="text" class="form-control bg-light" v-model="user.name" required>
                </div>

                <div class="mb-3">
                  <label class="form-label fw-bold text-muted small">Email (Không thể đổi)</label>
                  <input type="email" class="form-control bg-light text-muted" v-model="user.email" disabled>
                </div>

                <hr class="my-4 opacity-10">

                <div class="mb-4">
                  <label class="form-label fw-bold text-muted small">Đổi mật khẩu mới</label>
                  <input type="password" class="form-control bg-light" v-model="newPassword" placeholder="Nhập mật khẩu mới...">
                </div>

                <div class="d-grid mb-3">
                  <button type="submit" class="btn btn-primary rounded-pill py-2 fw-bold shadow-sm custom-btn">
                    <i class="bi bi-check-circle-fill me-2"></i> Lưu Thay Đổi
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.profile-container { background-color: #f0f2f5; min-height: calc(100vh - 60px); }
.custom-btn { background: linear-gradient(135deg, #1877f2, #00c6ff); border: none; transition: all 0.3s; }
.custom-btn:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(24, 119, 242, 0.4) !important; }
</style>