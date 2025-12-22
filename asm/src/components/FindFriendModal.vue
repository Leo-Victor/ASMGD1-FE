<script setup lang="ts">
import { ref as vueRef } from 'vue';
import { db } from '../firebase';
import { ref, get, set, child } from "firebase/database";
import { useAuth } from '../stores/auth';

const emit = defineEmits(['close']);
const authStore = useAuth();

const searchEmail = vueRef('');
const searchResult = vueRef<any>(null);
const message = vueRef('');
const loading = vueRef(false);

// Chuyển email thành key hợp lệ cho Firebase (thay . bằng ,)
const escapeEmail = (email: string) => email.replace(/\./g, ',');

const handleSearch = async () => {
  if (!searchEmail.value.trim()) return;
  
  loading.value = true;
  message.value = '';
  searchResult.value = null;

  try {
    const emailKey = escapeEmail(searchEmail.value.trim());
    const snapshot = await get(child(ref(db), `users/${emailKey}`));
    
    if (snapshot.exists()) {
      const userData = snapshot.val();
      
      // Sửa lỗi: Truy cập trực tiếp authStore.user để tránh lỗi ComputedRef
      const currentUser = authStore.user;
      
      if (userData.email === currentUser.value.email) {
        message.value = "Đây là tài khoản của chính bạn!";
      } else {
        searchResult.value = userData;
      }
    } else {
      message.value = "Không tìm thấy người dùng này.";
    }
  } catch (error: any) {
    console.error("Lỗi tìm kiếm:", error);
    message.value = "Lỗi kết nối hoặc quyền truy cập!";
  } finally {
    loading.value = false;
  }
};

const addFriend = async () => {
  const currentUser = authStore.user.value; // ✅ LẤY VALUE

  if (!searchResult.value || !currentUser?.email) {
    alert("Không tìm thấy thông tin phiên đăng nhập!");
    return;
  }

  const myEmailKey = escapeEmail(currentUser.email);
  const friendEmailKey = escapeEmail(searchResult.value.email);

  try {
    // 1. Lưu bạn vào danh sách của BẠN
    await set(ref(db, `friends/${myEmailKey}/${friendEmailKey}`), {
      email: searchResult.value.email,
      name: searchResult.value.name,
      avatar: searchResult.value.avatar || 'U',
      color: searchResult.value.color || '#0d6efd',
      id: searchResult.value.email
    });

    // 2. Lưu bạn vào danh sách của NGƯỜI ĐÓ
    await set(ref(db, `friends/${friendEmailKey}/${myEmailKey}`), {
      email: currentUser.email,
      name: currentUser.name,
      avatar: currentUser.avatar || 'U',
      color: currentUser.color || '#0d6efd', // 👈 KHÔNG CẦN any
      id: currentUser.email
    });

    alert(`✅ Đã kết bạn với ${searchResult.value.name}!`);
    emit('close');
  } catch (error) {
    console.error("Lỗi kết bạn:", error);
    alert("Lỗi: Không thể ghi dữ liệu. Kiểm tra Firebase Rules!");
  }
};

</script>

<template>
  <Teleport to="body">
    <div class="modal-overlay" @click.self="$emit('close')">
      <div class="modal-container shadow-lg">
        <div class="modal-header-custom">
          <h5 class="fw-bold m-0 text-dark">Thêm bạn mới</h5>
          <button class="btn-close shadow-none" @click="$emit('close')"></button>
        </div>

        <div class="modal-body-custom">
          <div class="input-group mb-3">
            <input 
              v-model="searchEmail" 
              type="text" 
              class="form-control shadow-none border-secondary" 
              placeholder="Nhập email bạn bè..."
              @keyup.enter="handleSearch"
            >
            <button class="btn btn-primary px-4 fw-bold" @click="handleSearch" :disabled="loading">
              <span v-if="loading" class="spinner-border spinner-border-sm me-1"></span>
              Tìm
            </button>
          </div>

          <div v-if="message" class="alert alert-warning py-2 small text-center">
            <i class="bi bi-exclamation-circle me-1"></i> {{ message }}
          </div>

          <div v-if="searchResult" class="result-card d-flex align-items-center justify-content-between p-3">
            <div class="d-flex align-items-center gap-3">
              <div class="avatar-box" :style="{ backgroundColor: searchResult.color || '#0d6efd' }">
                {{ searchResult.avatar || 'U' }}
              </div>
              <div class="info overflow-hidden">
                <div class="fw-bold text-dark text-truncate">{{ searchResult.name }}</div>
                <div class="small text-muted text-truncate">{{ searchResult.email }}</div>
              </div>
            </div>
            <button class="btn btn-success btn-sm rounded-pill px-3 fw-bold flex-shrink-0" @click="addFriend">
              Kết bạn
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
}

.modal-container {
  background: white;
  width: 95%;
  max-width: 420px;
  border-radius: 16px;
  overflow: hidden;
  animation: zoomIn 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

@keyframes zoomIn {
  from { transform: scale(0.8); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.modal-header-custom {
  padding: 15px 20px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-body-custom {
  padding: 20px;
}

.avatar-box {
  width: 48px; height: 48px;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  color: white; font-weight: bold; font-size: 1.2rem;
  flex-shrink: 0;
}

.result-card {
  background: #f8f9fa;
  border-radius: 12px;
  border: 1px solid #eee;
}

.btn-primary { background-color: #0084ff; border: none; transition: 0.2s; }
.btn-primary:hover { background-color: #0073e6; }
.btn-success { background-color: #28a745; border: none; }
</style>