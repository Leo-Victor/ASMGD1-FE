<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useAuth } from '../stores/auth';

const { userRole } = useAuth();
const sortOption = ref('latest');
const posts = ref<any[]>([]); // Sử dụng any[] để tránh lỗi type

// Biến cho Modal xem trước
const showPreviewModal = ref(false);
const selectedPost = ref<any>(null);

const defaultPosts = [
  { id: 1, title: 'Bắt đầu với Vue.js', summary: 'Hướng dẫn cơ bản...', content: 'Nội dung chi tiết...', author: 'Admin', date: '2025-11-20', image: 'https://via.placeholder.com/400x200?text=Vue+JS', status: 'approved' },
  { id: 2, title: 'Bootstrap 5', summary: 'Làm giao diện đẹp...', content: 'Nội dung chi tiết...', author: 'Giảng viên', date: '2025-11-22', image: 'https://via.placeholder.com/400x200?text=Bootstrap', status: 'approved' },
];

onMounted(() => {
  const savedPosts = localStorage.getItem('posts');
  if (savedPosts) {
    posts.value = JSON.parse(savedPosts);
  } else {
    posts.value = defaultPosts;
    localStorage.setItem('posts', JSON.stringify(defaultPosts));
  }
});

// Lọc bài đã duyệt
const publishedPosts = computed(() => {
  let visiblePosts = posts.value.filter(p => p.status === 'approved');
  if (sortOption.value === 'latest') return visiblePosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  else if (sortOption.value === 'oldest') return visiblePosts.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  else if (sortOption.value === 'a-z') return visiblePosts.sort((a, b) => a.title.localeCompare(b.title));
  return visiblePosts;
});

// Lọc bài chờ duyệt (Cho Widget)
const pendingPosts = computed(() => {
  if (userRole.value !== 'admin') return [];
  return posts.value.filter(p => p.status === 'pending');
});

// --- ACTIONS ---
const openPreview = (post: any) => {
  selectedPost.value = post;
  showPreviewModal.value = true;
};

const closePreview = () => {
  showPreviewModal.value = false;
  selectedPost.value = null;
};

const processPost = (id: number, action: 'approve' | 'reject') => {
  const index = posts.value.findIndex(p => p.id === id);
  if (index !== -1) {
    if (action === 'approve') {
      posts.value[index].status = 'approved';
      alert('✅ Đã duyệt bài viết!');
    } else {
      if(confirm('Xóa bài này?')) posts.value.splice(index, 1);
      else return;
    }
    localStorage.setItem('posts', JSON.stringify(posts.value));
    closePreview();
  }
};

const deletePost = (id: number) => {
  if (confirm('Admin: Xóa bài viết này?')) {
    posts.value = posts.value.filter(p => p.id !== id);
    localStorage.setItem('posts', JSON.stringify(posts.value));
  }
};
</script>

<template>
  <div class="home position-relative">

    <div v-if="userRole === 'admin' && pendingPosts.length > 0" class="card border-warning mb-5 shadow">
      <div class="card-header bg-warning text-dark d-flex justify-content-between align-items-center">
        <span class="fw-bold">🔔 Duyệt Nhanh ({{ pendingPosts.length }})</span>
        <router-link to="/admin-approve" class="btn btn-sm btn-dark text-white text-decoration-none">Quản lý kỹ hơn →</router-link>
      </div>
      <div class="card-body p-0">
        <div class="list-group list-group-flush" style="max-height: 300px; overflow-y: auto;">
          <div v-for="post in pendingPosts" :key="post.id" class="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <h6 class="mb-0 text-primary">{{ post.title }}</h6>
              <small class="text-muted">{{ post.author }}</small>
            </div>
            <div>
              <button class="btn btn-sm btn-success me-1" @click="processPost(post.id, 'approve')">✓</button>
              <button class="btn btn-sm btn-danger" @click="processPost(post.id, 'reject')">✕</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="text-primary m-0">📰 Tin Tức Mới Nhất</h1>
      <div class="d-flex align-items-center">
        <label class="me-2 fw-bold text-muted">Sắp xếp:</label>
        <select class="form-select w-auto" v-model="sortOption">
          <option value="latest">Mới nhất</option>
          <option value="oldest">Cũ nhất</option>
          <option value="a-z">A-Z</option>
        </select>
      </div>
    </div>
    
    <div class="row">
      <div class="col-md-4 mb-4" v-for="post in publishedPosts" :key="post.id">
        <div class="card shadow-sm h-100">
          <img :src="post.image" class="card-img-top" alt="Bài viết">
          <div class="card-body">
            <h5 class="card-title text-success text-truncate">{{ post.title }}</h5>
            <p class="card-text small text-muted">📅 {{ post.date }}</p>
            <p class="card-text">{{ post.summary }}</p>
            <router-link :to="`/post/${post.id}`" class="btn btn-sm btn-outline-primary">Xem chi tiết</router-link>
          </div>
          <div class="card-footer d-flex justify-content-between align-items-center small">
            <span class="text-muted">Bởi: {{ post.author }}</span>
            <button v-if="userRole === 'admin'" class="btn btn-sm btn-outline-danger border-0" @click="deletePost(post.id)">🗑️</button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="publishedPosts.length === 0" class="alert alert-info text-center mt-5">
      Hiện tại chưa có bài viết nào được hiển thị.
    </div>

  </div>
</template>

<style scoped>
.card-img-top { height: 200px; object-fit: cover; }
</style>