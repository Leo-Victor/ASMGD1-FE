// File: src/router/index.ts
// File: src/router/index.ts

import { createRouter, createWebHistory } from 'vue-router' // Chỉ import các giá trị (functions)
import type { RouteRecordRaw } from 'vue-router'             // ⭐ Dùng 'import type' cho kiểu dữ liệu ⭐

// ⭐ 1. IMPORT CÁC VIEW COMPONENT THEO YÊU CẦU ASSIGNMENT ⭐
// Dựa trên cấu trúc thư mục của bạn:
import HomeView from '../views/Home.vue' 
import LoginView from '../views/Login.vue'         // Trang Đăng nhập
import RegisterView from '../views/Register.vue'   // Trang Đăng ký
import NewPostView from '../views/NewPost.vue'     // Trang Đăng bài viết
import ProfileView from '../views/Profile.vue'     // Trang Thông tin cá nhân
import PostDetailView from '../views/PostDetail.vue' // Trang Chi tiết bài viết/Bình luận

// Loại bỏ các import không cần thiết (ví dụ: AboutView) nếu bạn không dùng chúng.

// Khai báo kiểu cho routes trong TypeScript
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
    // meta: { requiresAuth: true } // Sẽ được dùng trong Y2 để bảo vệ route
  },
  {
    path: '/profile',
    name: 'Profile',
    component: ProfileView,
    // meta: { requiresAuth: true }
  },
  {
    path: '/post/:id', 
    name: 'PostDetail',
    component: PostDetailView
  },
  // Thêm route bắt lỗi 404 (Không tìm thấy trang)
  { 
    path: '/:pathMatch(.*)*', 
    name: 'NotFound', 
    redirect: '/' // Chuyển hướng về trang chủ
  },

  {
    path: '/new-post',
    name: 'NewPost',
    component: NewPostView,
    meta: { requiresAuth: true } // ⭐ YÊU CẦU BẢO VỆ ⭐
  },
  {
    path: '/profile',
    name: 'Profile',
    component: ProfileView,
    meta: { requiresAuth: true } // ⭐ YÊU CẦU BẢO VỆ ⭐
  },
]



// 2. Tạo Router Instance
const router = createRouter({
  history: createWebHistory(import.meta.env.VITE_BASE_URL),
  routes
})

// Hàm giả lập kiểm tra trạng thái đăng nhập (Giả lập)
const isAuthenticated = () => {
    // Trong thực tế: kiểm tra localStorage/sessionStorage/Vuex state xem có token không
    // Ví dụ: return localStorage.getItem('authToken') !== null;
    return false; // Giả lập là người dùng chưa đăng nhập
}


router.beforeEach((to, from, next) => {
  // Kiểm tra xem route hiện tại có yêu cầu xác thực không
  if (to.meta.requiresAuth && !isAuthenticated()) {

    // Nếu yêu cầu xác thực VÀ người dùng CHƯA đăng nhập
    console.log('Truy cập bị từ chối. Cần đăng nhập.');

    // Chuyển hướng người dùng đến trang Đăng nhập
    next({ name: 'Login' });
  } else {
    // Nếu không yêu cầu xác thực HOẶC người dùng đã đăng nhập
    next(); // Cho phép chuyển đến trang đó
  }
});

export default router