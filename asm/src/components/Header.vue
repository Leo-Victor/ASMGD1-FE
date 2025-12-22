<script setup lang="ts">
import { useAuth } from '../stores/auth';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia'; // Nếu authStore là Pinia chuẩn

const authStore = useAuth();
// Sử dụng Destructuring trực tiếp từ authStore để đảm bảo tính Reactive
const { isAuthenticated, userName, userRole } = authStore;
const router = useRouter();

const emit = defineEmits(['toggle-messenger']);

const getAvatar = (name: string) => {
  const initial = name ? name.charAt(0).toUpperCase() : 'U';
  return `https://ui-avatars.com/api/?name=${initial}&background=random&color=fff&rounded=true&bold=true`;
};

const handleLogout = () => {
  authStore.logout();
  router.push({ name: 'Login' });
};

const toggleMessenger = () => {
  emit('toggle-messenger');
};
</script>

<template>
  <nav class="navbar navbar-expand bg-white shadow-sm py-0 sticky-top" style="height: 60px;">
    <div class="container-fluid px-2 px-lg-3">
      
      <div class="d-flex align-items-center col-3 col-lg-3">
        <router-link class="navbar-brand me-2 text-decoration-none" to="/">
          <div class="d-flex align-items-center">
             <div class="brand-logo d-flex align-items-center justify-content-center me-2">
                <span class="brand-text">SB</span>
             </div>
             <span class="text-dark fw-bold fs-5 d-none d-lg-block" style="letter-spacing: -0.5px;">SocialBlog</span>
          </div>
        </router-link>
      </div>

      <div class="col-6 col-lg-6 d-flex justify-content-center h-100">
        <ul class="navbar-nav d-flex flex-row justify-content-around justify-content-lg-center gap-lg-5 h-100 w-100">
          
          <li class="nav-item h-100 flex-grow-1 flex-lg-grow-0 text-center">
            <router-link class="nav-link h-100 d-flex align-items-center justify-content-center px-lg-5 position-relative" to="/" active-class="active-tab">
              <i class="bi bi-house-door-fill fs-4 icon-default"></i>
              <div class="active-bar"></div> 
            </router-link>
          </li>

          <li class="nav-item h-100 flex-grow-1 flex-lg-grow-0 text-center" v-if="isAuthenticated && userRole === 'admin'">
            <router-link class="nav-link h-100 d-flex align-items-center justify-content-center px-lg-5 position-relative" to="/admin/dashboard" active-class="active-tab" title="Duyệt bài">
              <i class="bi bi-shield-check fs-4 icon-default"></i>
              <div class="active-bar"></div>
            </router-link>
          </li>

          <li class="nav-item h-100 flex-grow-1 flex-lg-grow-0 text-center" v-if="isAuthenticated">
            <router-link class="nav-link h-100 d-flex align-items-center justify-content-center px-lg-5 position-relative" to="/new-post" active-class="active-tab">
              <i class="bi bi-plus-circle-fill fs-4 icon-default"></i>
              <div class="active-bar"></div>
            </router-link>
          </li>

          <li class="nav-item h-100 flex-grow-1 flex-lg-grow-0 text-center" v-if="isAuthenticated">
            <router-link class="nav-link h-100 d-flex align-items-center justify-content-center px-lg-5 position-relative" to="/profile" active-class="active-tab">
              <i class="bi bi-person-circle fs-4 icon-default"></i>
              <div class="active-bar"></div>
            </router-link>
          </li>

        </ul>
      </div>

      <div class="col-3 col-lg-3 d-flex justify-content-end align-items-center gap-2">
        
        <template v-if="isAuthenticated">
          <div class="icon-btn rounded-circle me-1 position-relative" @click="toggleMessenger" title="Đoạn chat">
            <i class="bi bi-chat-dots-fill fs-5 text-dark"></i>
            <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger border border-light" style="font-size: 10px; padding: 3px 6px;">
              5
            </span>
          </div>

          <div class="d-none d-md-flex align-items-center bg-light rounded-pill px-2 py-1 fw-bold small me-1 cursor-pointer border">
             <img :src="getAvatar(userName)" class="rounded-circle me-2" width="28" height="28">
             <span class="me-1 text-dark">{{ userName }}</span>
             <span v-if="userRole === 'admin'" class="badge bg-warning text-dark ms-1" style="font-size: 10px;">ADMIN</span>
          </div>

          <button class="btn btn-light bg-light rounded-circle icon-btn text-danger" @click="handleLogout" title="Đăng xuất">
             <i class="bi bi-box-arrow-right"></i>
          </button>
        </template>

        <template v-else>
          <router-link to="/login" class="btn btn-primary fw-bold rounded-pill px-3 btn-sm">
            Đăng nhập
          </router-link>
        </template>

      </div>

    </div>
  </nav>
</template>

<style scoped>
.brand-logo {
  width: 38px; height: 38px;
  background: linear-gradient(135deg, #1877f2, #00c6ff);
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(24, 119, 242, 0.3);
  transition: transform 0.2s;
}
.brand-logo:hover { transform: scale(1.05); }
.brand-text { color: white; font-weight: 900; font-size: 18px; font-family: sans-serif; letter-spacing: -1px; }

.icon-btn {
  width: 40px; height: 40px;
  display: flex; align-items: center; justify-content: center;
  border: none; background-color: #f0f2f5; transition: 0.2s; flex-shrink: 0;
  cursor: pointer;
}
.icon-btn:hover { background-color: #e4e6eb; }

.nav-link {
  color: #65676b;
  border-radius: 8px;
  transition: all 0.2s;
}
.nav-link:hover {
  background-color: #f0f2f5;
}

.active-tab {
  color: #1877f2 !important;
  background-color: transparent !important;
}
.active-tab .icon-default { transform: scale(1.1); }

.active-bar {
  display: none;
  position: absolute; bottom: 0; left: 0; width: 100%; height: 3px;
  background-color: #1877f2;
  border-top-left-radius: 3px; border-top-right-radius: 3px;
}
.active-tab .active-bar { display: block; }

@media (max-width: 992px) {
  .nav-link { padding-left: 10px !important; padding-right: 10px !important; }
}
</style>