<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useAuth } from '../stores/auth';

const posts = ref<any[]>([]);
const selectedPost = ref<any>(null); // Để hiện Modal

// Load dữ liệu
onMounted(() => {
  const saved = localStorage.getItem('posts');
  if (saved) posts.value = JSON.parse(saved);
});

// Chỉ lấy bài Pending
const pendingPosts = computed(() => {
  return posts.value.filter(p => p.status === 'pending');
});

// Xử lý duyệt/xóa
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
    selectedPost.value = null; // Đóng modal nếu đang mở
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
                      <button class="btn btn-sm btn-link p-0 text-decoration-none" @click="selectedPost = post">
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

    <div v-if="selectedPost" class="modal-overlay" @click.self="selectedPost = null">
      <div class="modal-dialog modal-lg bg-white rounded shadow p-4">
        <div class="d-flex justify-content-between border-bottom pb-2 mb-3">
          <h4>{{ selectedPost.title }}</h4>
          <button class="btn-close" @click="selectedPost = null"></button>
        </div>
        <div style="max-height: 60vh; overflow-y: auto;">
          <img :src="selectedPost.image" class="w-100 rounded mb-3">
          <p style="white-space: pre-wrap;">{{ selectedPost.content }}</p>
        </div>
        <div class="d-flex justify-content-end gap-2 mt-3 pt-3 border-top">
          <button class="btn btn-secondary" @click="selectedPost = null">Đóng</button>
          <button class="btn btn-success" @click="processPost(selectedPost.id, 'approve')">✅ Duyệt ngay</button>
        </div>
      </div>
    </div>

  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1050;
}
.modal-dialog { width: 90%; max-width: 800px; }
</style>