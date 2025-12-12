// File: src/router/index.ts

import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { useAuth } from '../stores/auth'

// 1. IMPORT CÁC VIEW COMPONENT
import HomeView from '../views/Home.vue'
import LoginView from '../views/Login.vue'
import RegisterView from '../views/Register.vue'
import NewPostView from '../views/NewPost.vue'
import ProfileView from '../views/Profile.vue'
import PostDetailView from '../views/PostDetail.vue'
// ⭐ MỚI: Import trang duyệt bài ⭐
import AdminApproveView from '../views/AdminApprove.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginView
  },
  {
    path: '/register',
    name: 'Register',
    component: RegisterView
  },
  {
    path: '/new-post',
    name: 'NewPost',
    component: NewPostView,
    meta: { requiresAuth: true }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: ProfileView,
    meta: { requiresAuth: true }
  },
  {
    path: '/post/:id', 
    name: 'PostDetail',
    component: PostDetailView
  },
  {
    path: '/about',
    name: 'about',
    // Code này giúp trang tải nhẹ hơn (Lazy load)
    component: () => import('../views/AboutView.vue') 
  },
  
  // ⭐ MỚI: ROUTE DÀNH RIÊNG CHO ADMIN ⭐
  {
    path: '/admin-approve',
    name: 'AdminApprove',
    component: AdminApproveView,
    // requiresAdmin: true -> Đánh dấu chỉ Admin mới vào được
    meta: { requiresAuth: true, requiresAdmin: true } 
  },

  // Route bắt lỗi 404 (Luôn để cuối cùng)
  { 
    path: '/:pathMatch(.*)*', 
    name: 'NotFound', 
    redirect: '/' 
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.VITE_BASE_URL),
  routes
})

// ⭐ LOGIC BẢO VỆ ROUTE (CẬP NHẬT PHÂN QUYỀN) ⭐
router.beforeEach((to, from, next) => {
  // Lấy cả trạng thái đăng nhập VÀ quyền hạn (role)
  const { isAuthenticated, userRole } = useAuth(); 

  // 1. Kiểm tra Đăng nhập chung
  if (to.meta.requiresAuth && !isAuthenticated.value) {
    console.log('Chưa đăng nhập -> Chuyển về Login');
    next({ name: 'Login' });
  }
  
  // 2. ⭐ MỚI: Kiểm tra quyền ADMIN ⭐
  // Nếu route yêu cầu Admin MÀ userRole không phải là 'admin'
  else if (to.meta.requiresAdmin && userRole.value !== 'admin') {
    alert('⛔ Bạn không có quyền truy cập trang Quản Trị!');
    next({ name: 'Home' }); // Đá về trang chủ
  }

  // 3. Chặn người đã đăng nhập quay lại trang Login/Register
  else if ((to.name === 'Login' || to.name === 'Register') && isAuthenticated.value) {
    next({ name: 'Home' });
  }
  
  // 4. Cho phép đi tiếp
  else {
    next();
  }
});

export default router