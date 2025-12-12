<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useAuth } from '../stores/auth';

const posts = ref<any[]>([]);
const selectedPost = ref<any>(null); 

onMounted(() => {
  const saved = localStorage.getItem('posts');
  if (saved) posts.value = JSON.parse(saved);
});

const pendingPosts = computed(() => {
  return posts.value.filter(p => p.status === 'pending');
});

const openPreview = (post: any) => {
  selectedPost.value = post;
  document.body.style.overflow = 'hidden'; // Khóa cuộn nền
}

const closePreview = () => {
  selectedPost.value = null;
  document.body.style.overflow = 'auto'; // Mở lại cuộn nền
}

const processPost = (id: number, action: 'approve' | 'reject') => {
  const index = posts.value.findIndex(p => p.id === id);
  if (index !== -1) {
    if (action === 'approve') {
      posts.value[index].status = 'approved';
      alert('Đã duyệt bài viết!');
    } else {
      if(confirm('Xóa bài viết này vĩnh viễn?')) {
        posts.value.splice(index, 1);
      } else return;
    }
    localStorage.setItem('posts', JSON.stringify(posts.value));
    closePreview();
  }
};
</script>

<template>
  <div class="container">
    <h2 class="text-primary mb-4">🛡️ Trang Quản Trị: Phê Duyệt Bài Viết</h2>

    <div v-if="pendingPosts.length === 0" class="alert alert-success text-center py-5">
      <h5>Tuyệt vời! Không còn bài viết nào cần duyệt.</h5>
      <router-link to="/" class="btn btn-primary mt-3">Về Trang Chủ</router-link>
    </div>

    <div v-else class="row">
      <div class="col-12">
        <div class="card shadow">
          <div class="card-header bg-primary text-white">
            Danh sách chờ duyệt ({{ pendingPosts.length }})
          </div>
          <div class="card-body p-0">
            <table class="table table-hover align-middle mb-0">
              <thead class="table-light">
                <tr>
                  <th>Ảnh</th>
                  <th>Thông tin bài viết</th>
                  <th>Tác giả</th>
                  <th class="text-end">Hành động</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="post in pendingPosts" :key="post.id">
                  <td>
                    <img :src="post.image" class="rounded" style="width: 80px; height: 50px; object-fit: cover;">
                  </td>
                  <td>
                    <div class="fw-bold">{{ post.title }}</div>
                    <small class="text-muted">{{ post.date }}</small>
                    <div class="mt-1">
                      <button class="btn btn-sm btn-link p-0 text-decoration-none fw-bold" @click="openPreview(post)">
                        👁️ Xem nội dung chi tiết
                      </button>
                    </div>
                  </td>
                  <td>
                    <span class="badge bg-secondary">{{ post.author }}</span>
                  </td>
                  <td class="text-end">
                    <button class="btn btn-success me-2" @click="processPost(post.id, 'approve')">Duyệt Đăng</button>
                    <button class="btn btn-outline-danger" @click="processPost(post.id, 'reject')">Từ chối</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <div v-if="selectedPost" class="modal-backdrop-custom" @click.self="closePreview">
      <div class="modal-content-custom animate-pop">
        
        <div class="modal-header-custom bg-light border-bottom">
          <h5 class="text-primary m-0">{{ selectedPost.title }}</h5>
          <button type="button" class="btn-close" @click="closePreview"></button>
        </div>
        
        <div class="modal-body-custom">
           <img :src="selectedPost.image" class="w-100 rounded mb-3 shadow-sm">
           <p class="content-text">{{ selectedPost.content }}</p>
        </div>

        <div class="modal-footer-custom bg-light border-top">
          <button class="btn btn-secondary" @click="closePreview">Đóng</button>
          <button class="btn btn-danger" @click="processPost(selectedPost.id, 'reject')">Từ chối</button>
          <button class="btn btn-success" @click="processPost(selectedPost.id, 'approve')">✅ Duyệt ngay</button>
        </div>

      </div>
    </div>

  </div>
</template>

<style scoped>
/* COPY NGUYÊN CSS TỪ FILE HOME QUA ĐÂY */
.modal-backdrop-custom {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.6); z-index: 1050;
  display: flex; justify-content: center; align-items: center;
}

.modal-content-custom {
  background: white; width: 90%; max-width: 800px;
  height: 90vh; /* Cố định chiều cao */
  border-radius: 8px;
  display: flex; flex-direction: column; /* Chia bố cục dọc */
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}

.modal-header-custom { padding: 15px; display: flex; justify-content: space-between; align-items: center; }

.modal-body-custom {
  flex: 1; /* Chiếm hết chỗ trống */
  padding: 20px;
  overflow-y: auto; /* ⭐ CUỘN Ở ĐÂY ⭐ */
}

.modal-footer-custom { padding: 15px; display: flex; justify-content: flex-end; gap: 10px; }
.content-text { white-space: pre-wrap; font-size: 1.1rem; line-height: 1.6; }
.animate-pop { animation: popIn 0.3s ease; }
@keyframes popIn { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }
</style>