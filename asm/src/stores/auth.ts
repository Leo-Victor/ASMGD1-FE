import { ref, computed } from 'vue';

const AUTH_KEY = 'user_auth_session';

interface User {
  name: string;
  email: string;
  role: string;
  avatar: string;
  id?: string;    // Thêm id (dấu ? nghĩa là có thể có hoặc không)
  color?: string; // Thêm color
}

// --- STATE ---
const isAuthenticated = ref(false);
const user = ref<User>({ 
  name: '', 
  email: '', 
  role: '',
  avatar: '' 
});

// --- 1. KHỞI TẠO ---
const initAuth = () => {
  const saved = localStorage.getItem(AUTH_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.name) {
        isAuthenticated.value = true;
        user.value = parsed;
      }
    } catch (e) {
      localStorage.removeItem(AUTH_KEY);
    }
  }
};

initAuth();

// --- 2. HÀM ĐĂNG NHẬP ---
const login = (userData: User) => {
  isAuthenticated.value = true;
  user.value = userData;
  localStorage.setItem(AUTH_KEY, JSON.stringify(userData));
};

// --- 3. HÀM ĐĂNG XUẤT ---
const logout = () => {
  isAuthenticated.value = false;
  user.value = { name: '', email: '', role: '', avatar: '' };
  localStorage.removeItem(AUTH_KEY);
};

// --- 4. CẬP NHẬT PROFILE ---
const updateUser = (newName: string, newAvatar: string) => {
  if (!isAuthenticated.value) return;
  user.value.name = newName;
  user.value.avatar = newAvatar;
  localStorage.setItem(AUTH_KEY, JSON.stringify(user.value));
};

// --- EXPORT ---
export function useAuth() {
  return {
    isAuthenticated: computed(() => isAuthenticated.value),
    user: computed(() => user.value),
    userName: computed(() => user.value.name),
    // ⭐ Dòng này cực kỳ quan trọng để Header.vue không bị lỗi:
    userRole: computed(() => user.value.role), 
    userAvatar: computed(() => user.value.avatar),
    login,
    logout,
    updateUser
  };
}