<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '../stores/auth';
import { auth, db } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { ref as dbRef, get, query, orderByChild, equalTo } from 'firebase/database';

const router = useRouter();
const authStore = useAuth();

const credentials = ref({ identifier: '', password: '' });
const isLoading = ref(false);

const handleLogin = async () => {
  if (isLoading.value) return;
  isLoading.value = true;
  
  const input = credentials.value.identifier.trim();
  const password = credentials.value.password.trim();

  try {
    let emailToLogin = input;
    let finalUserData: any = null;

    // 1. Tìm thông tin từ Database nếu người dùng nhập Name thay vì Email
    const usersRef = dbRef(db, 'users');
    if (!input.includes('@')) {
      const nameQuery = query(usersRef, orderByChild('name'), equalTo(input));
      const snapshot = await get(nameQuery);
      if (snapshot.exists()) {
        const usersList = Object.values(snapshot.val()) as any[];
        finalUserData = usersList[0];
        emailToLogin = finalUserData.email;
      } else {
        throw new Error("Tên người dùng không tồn tại.");
      }
    }

    // 2. Thực hiện đăng nhập Firebase Auth
    const userCredential = await signInWithEmailAndPassword(auth, emailToLogin, password);
    const firebaseUser = userCredential.user;

    // 3. Lấy dữ liệu chi tiết (role, avatar...) từ Database nếu chưa có
    if (!finalUserData) {
      const safeEmail = emailToLogin.replace(/\./g, ',');
      const userSnap = await get(dbRef(db, `users/${safeEmail}`));
      if (userSnap.exists()) {
        finalUserData = userSnap.val();
      }
    }

    // 4. Chuẩn bị dữ liệu để lưu vào Store
    const userDataForStore = {
      id: firebaseUser.uid,
      email: firebaseUser.email || emailToLogin, 
      name: finalUserData?.name || firebaseUser.email?.split('@')[0] || 'Thành viên',
      avatar: finalUserData?.avatar || '',
      role: finalUserData?.role || 'user', 
      color: finalUserData?.color || '#0d6efd'
    };

    // 5. Cập nhật trạng thái đăng nhập vào Auth Store
    authStore.login(userDataForStore as any);

    alert(`✅ Chào mừng ${userDataForStore.name} quay trở lại!`);
    
    /**
     * 6. LOGIC CHUYỂN HƯỚNG (ĐÃ SỬA THEO YÊU CẦU)
     * Tất cả người dùng và Admin đều được đưa về trang chủ để xem tin tức.
     * Admin sẽ chủ động nhấn vào nút "Khiên" hoặc khung "Quản trị viên" để duyệt bài.
     */
    router.push({ name: 'Home' }); 

  } catch (error: any) {
    console.error("Lỗi đăng nhập:", error);
    let message = "Sai thông tin đăng nhập!";
    if (error.code === 'auth/invalid-credential') message = "Email hoặc mật khẩu không chính xác!";
    if (error.code === 'auth/api-key-not-valid') message = "API Key không hợp lệ!";
    if (error.message.includes("Permission denied")) message = "Lỗi quyền truy cập Database!";
    alert(`❌ ${message}`);
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="container">
    <div class="row justify-content-center min-vh-100 align-items-center">
      <div class="col-md-5 col-lg-4">
        <div class="card shadow-lg p-4 border-0 rounded-4">
          <div class="text-center mb-4">
            <h3 class="text-primary fw-bold">Đăng Nhập</h3>
            <p class="text-muted small">Chào mừng bạn quay trở lại!</p>
          </div>

          <form @submit.prevent="handleLogin">
            <div class="mb-3">
              <label class="form-label fw-bold small">Tên người dùng hoặc Email</label>
              <input 
                type="text" 
                class="form-control form-control-lg bg-light border-0 fs-6" 
                v-model="credentials.identifier" 
                required 
                placeholder="admin@blog.com"
                :disabled="isLoading"
              >
            </div>

            <div class="mb-4">
              <label class="form-label fw-bold small">Mật khẩu</label>
              <input 
                type="password" 
                class="form-control form-control-lg bg-light border-0 fs-6" 
                v-model="credentials.password" 
                required 
                placeholder="******"
                :disabled="isLoading"
              >
            </div>

            <button 
              type="submit" 
              class="btn btn-primary w-100 rounded-pill fw-bold py-2 shadow-sm d-flex align-items-center justify-content-center"
              :disabled="isLoading"
            >
              <span v-if="isLoading" class="spinner-border spinner-border-sm me-2"></span>
              {{ isLoading ? 'Đang xử lý...' : 'Đăng Nhập' }}
            </button>

            <div class="text-center mt-4">
              <span class="small text-muted">Chưa có tài khoản? </span>
              <router-link to="/register" class="small fw-bold text-decoration-none">Đăng ký ngay</router-link>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card { transition: all 0.3s ease; background: white; }
.card:hover { transform: translateY(-5px); }
input:focus {
  box-shadow: none;
  background-color: #fff !important;
  border: 1px solid #0d6efd !important;
}
</style>