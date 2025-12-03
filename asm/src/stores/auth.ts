// File: src/stores/auth.ts

import { ref, computed } from 'vue';

// Biến reactive lưu trữ trạng thái đăng nhập và thông tin người dùng
const isAuthenticated = ref(false);
const user = ref({ 
  name: 'Guest', 
  email: '', 
  role: 'user' // ⭐ THÊM MẶC ĐỊNH LÀ USER ⭐
});

// Hàm login nhận thêm tham số Role (mặc định là 'user' nếu không truyền)
const login = (email: string, name: string, role: string = 'user') => {
  isAuthenticated.value = true;
  user.value.email = email;
  user.value.name = name;
  user.value.role = role; // ⭐ LƯU ROLE ⭐
  console.log(`Đăng nhập: ${name} - Quyền: ${role}`);
};

const logout = () => {
  isAuthenticated.value = false;
  user.value.email = '';
  user.value.name = 'Guest';
  
  // ⭐ SỬA LỖI: Reset quyền về 'user' khi đăng xuất ⭐
  user.value.role = 'user'; 
  
  console.log('Người dùng đã đăng xuất.');
};

export function useAuth() {
  return {
    isAuthenticated: computed(() => isAuthenticated.value),
    userName: computed(() => user.value.name),
    userRole: computed(() => user.value.role), // ⭐ XUẤT ROLE ĐỂ DÙNG ⭐
    login,
    logout,
  };
}