// File: src/stores/auth.ts

import { ref, computed } from 'vue';

// Khai báo key để lưu session đăng nhập hiện tại
const AUTH_KEY = 'user_auth_session';

// --- STATE ---
const isAuthenticated = ref(false);
const user = ref({ 
  name: 'Guest', 
  email: '', 
  role: 'user',
  avatar: '' // ⭐ Thêm trường avatar
});

// --- 1. KHỞI TẠO (Chạy ngay khi app load) ---
const initAuth = () => {
  const saved = localStorage.getItem(AUTH_KEY);
  if (saved) {
    const parsed = JSON.parse(saved);
    isAuthenticated.value = true;
    user.value = parsed;
  }
};
initAuth(); // Gọi hàm khởi tạo

// --- 2. HÀM ĐĂNG NHẬP ---
// Nhận vào object userData đầy đủ (name, email, role, avatar...)
const login = (userData: any) => {
  isAuthenticated.value = true;
  user.value = userData;
  
  // Lưu session
  localStorage.setItem(AUTH_KEY, JSON.stringify(user.value));
  
  console.log(`Đăng nhập: ${user.value.name}`);
};

// --- 3. HÀM ĐĂNG XUẤT ---
const logout = () => {
  isAuthenticated.value = false;
  
  // Reset về mặc định
  user.value = { 
    name: 'Guest', 
    email: '', 
    role: 'user',
    avatar: ''
  };

  // Xóa session
  localStorage.removeItem(AUTH_KEY);
  console.log('Đã đăng xuất.');
};

// --- 4. HÀM CẬP NHẬT THÔNG TIN (Dùng cho trang Profile) ---
const updateUser = (newName: string, newAvatar: string) => {
  user.value.name = newName;
  if (newAvatar) {
    user.value.avatar = newAvatar;
  }
  
  // Cập nhật lại session ngay lập tức để Header hiển thị đúng
  localStorage.setItem(AUTH_KEY, JSON.stringify(user.value));
};

export function useAuth() {
  return {
    isAuthenticated: computed(() => isAuthenticated.value),
    userName: computed(() => user.value.name),
    userRole: computed(() => user.value.role),
    userAvatar: computed(() => user.value.avatar), // ⭐ Export thêm avatar để Header dùng
    login,
    logout,
    updateUser // ⭐ Export hàm này để Profile dùng
  };
}