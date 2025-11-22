// File: src/stores/auth.ts

import { ref, computed } from 'vue';

const isAuthenticated = ref(false);
const user = ref({ name: 'Guest', email: '' }); // Thêm thông tin người dùng

const login = (email: string, name: string) => {
  isAuthenticated.value = true;
  user.value.email = email;
  user.value.name = name;
  console.log('Người dùng đã đăng nhập:', name);
};

const logout = () => {
  isAuthenticated.value = false;
  user.value.email = '';
  user.value.name = 'Guest';
  console.log('Người dùng đã đăng xuất.');
};

export function useAuth() {
  return {
    isAuthenticated: computed(() => isAuthenticated.value),
    userName: computed(() => user.value.name), // Dùng để hiển thị tên trên Header
    login,
    logout,
  };
}