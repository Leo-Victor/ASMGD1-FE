import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useAuth } from '../stores/auth'

// 1. IMPORT CÁC VIEW COMPONENT
import HomeView from '../views/Home.vue'
import LoginView from '../views/Login.vue'
import RegisterView from '../views/Register.vue'
import NewPostView from '../views/NewPost.vue'
import ProfileView from '../views/Profile.vue'
import PostDetailView from '../views/PostDetail.vue'
import ChatView from '../views/ChatView.vue'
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
    path: '/chat',
    name: 'Chat',
    component: ChatView,
    meta: { requiresAuth: true }
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../views/AboutView.vue') 
  },
  
  // ⭐ ROUTE ADMIN: Đổi thành /admin/... để khớp với logic App.vue ⭐
  {
    path: '/admin/approve',
    name: 'AdminApprove',
    component: AdminApproveView,
    meta: { requiresAuth: true, requiresAdmin: true } 
  },
  // Bạn có thể thêm trang Dashboard Admin sau này
  {
    path: "/admin-approve", // Bạn có thể đặt tên path tùy ý
    name: "AdminApprove",
    component: () => import("../views/AdminApprove.vue"), // Sử dụng file view hiện tại của bạn
    meta: { requiresAuth: true, requiresAdmin: true }
  },

  // Route bắt lỗi 404 (Luôn để cuối cùng)
  { 
    path: '/:pathMatch(.*)*', 
    name: 'NotFound', 
    redirect: '/' 
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// ⭐ LOGIC BẢO VỆ ROUTE (FIX LỖI PHÂN QUYỀN) ⭐
// ⭐ LOGIC BẢO VỆ ROUTE (BẢN FIX LỖI TypeScript) ⭐
router.beforeEach((to, from, next) => {
  const authStore = useAuth();
  
  // Lấy giá trị từ ComputedRef phải có .value (Sửa lỗi image_ea97cc.png)
  const isAuthenticated = authStore.isAuthenticated.value;
  const user = authStore.user.value;
  const userRole = user?.role || 'user';

  // 1. Kiểm tra quyền ADMIN (Dùng trực tiếp biến userRole vừa lấy)
  if (to.meta.requiresAdmin && userRole !== 'admin') {
    alert('⛔ Bạn không có quyền truy cập trang Quản Trị!');
    return next({ name: 'Home' });
  }

  // 2. Kiểm tra yêu cầu đăng nhập chung
  if (to.meta.requiresAuth && !isAuthenticated) {
    return next({ name: 'Login' });
  }

  next();
});

export default router