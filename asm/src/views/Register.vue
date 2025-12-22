<script setup lang="ts">
import { ref } from 'vue';
import { auth, db } from '../firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { ref as dbRef, set } from 'firebase/database';
import { useRouter } from 'vue-router';

const router = useRouter();
const isLoading = ref(false);
const form = ref({
  name: '',
  email: '',
  password: '',
  role: 'user' // Mặc định là người dùng
});

const handleRegister = async () => {
  isLoading.value = true;
  try {
    // BƯỚC 1: Tạo tài khoản trong Authentication
    const userCredential = await createUserWithEmailAndPassword(
      auth, 
      form.value.email, 
      form.value.password
    );
    const user = userCredential.user;

    // BƯỚC 2: Lưu thông tin chi tiết vào Realtime Database
    // Chuyển dấu '.' trong email thành ',' để làm Key
    const safeEmail = form.value.email.replace(/\./g, ',');
    
    await set(dbRef(db, `users/${safeEmail}`), {
      uid: user.uid,
      name: form.value.name,
      email: form.value.email,
      role: form.value.role,
      avatar: form.value.name.charAt(0).toUpperCase(),
      color: '#' + Math.floor(Math.random()*16777215).toString(16) // Màu ngẫu nhiên
    });

    alert("✅ Đăng ký tài khoản thành công!");
    router.push('/login');
  } catch (error: any) {
    console.error(error);
    alert("❌ Lỗi đăng ký: " + error.message);
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="container py-5">
    <div class="row justify-content-center">
      <div class="col-md-5">
        <div class="card p-4 shadow border-0">
          <h3 class="text-center text-primary fw-bold mb-4">Đăng Ký Tài Khoản</h3>
          <form @submit.prevent="handleRegister">
            <div class="mb-3">
              <label class="form-label small fw-bold">Tên người dùng</label>
              <input v-model="form.name" type="text" class="form-control" placeholder="Nhập tên của bạn" required>
            </div>
            <div class="mb-3">
              <label class="form-label small fw-bold">Email</label>
              <input v-model="form.email" type="email" class="form-control" placeholder="name@example.com" required>
            </div>
            <div class="mb-3">
              <label class="form-label small fw-bold">Mật khẩu</label>
              <input v-model="form.password" type="password" class="form-control" placeholder="******" required>
            </div>
            <div class="mb-4">
              <label class="form-label small fw-bold">Vai trò đăng ký</label>
              <select v-model="form.role" class="form-select">
                <option value="user">Người dùng (User)</option>
                <option value="admin">Quản trị viên (Admin)</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary w-100 rounded-pill" :disabled="isLoading">
              {{ isLoading ? 'Đang xử lý...' : 'Đăng Ký Ngay' }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>