<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useAuth } from '../stores/auth';

const route = useRoute();
const { isAuthenticated, userName } = useAuth();

// Biến chứa thông tin bài viết
const post = ref<any>(null);

// Biến chứa bình luận
const comments = ref<Array<any>>([]);
const newCommentText = ref('');

// Lấy ID từ URL
const postId = Number(route.params.id);
const storageKey = `comments_post_${postId}`;

onMounted(() => {
  // 1. TÌM BÀI VIẾT TRONG LOCALSTORAGE
  const savedPosts = localStorage.getItem('posts');
  if (savedPosts) {
    const posts = JSON.parse(savedPosts);
    // Tìm bài viết có ID trùng với ID trên URL
    post.value = posts.find((p: any) => p.id === postId);
  }

  // Nếu không tìm thấy trong localStorage (ví dụ bài mẫu hardcode), tạo dữ liệu giả lập fallback
  if (!post.value) {
    post.value = {
      id: postId,
      title: 'Không tìm thấy bài viết',
      content: 'Bài viết này có thể đã bị xóa hoặc không tồn tại.',
      author: 'System',
      date: 'N/A',
      image: 'https://via.placeholder.com/800x300?text=Not+Found'
    };
  }

  // 2. LOAD BÌNH LUẬN
  const savedComments = localStorage.getItem(storageKey);
  if (savedComments) {
    comments.value = JSON.parse(savedComments);
  }
});

const submitComment = () => {
  if (!newCommentText.value.trim()) return;

  const newComment = {
    id: Date.now(),
    user: userName.value || 'Ẩn danh',
    text: newCommentText.value,
    time: new Date().toLocaleString(),
  };

  comments.value.push(newComment);
  localStorage.setItem(storageKey, JSON.stringify(comments.value));
  newCommentText.value = '';
};
</script>

<template>
  <div class="row justify-content-center">
    <div class="col-md-9">
      <div class="card shadow-lg p-4 mt-4">
        
        <div v-if="post">
          <h2 class="text-primary mb-3">{{ post.title }}</h2>
          
          <div class="d-flex align-items-center text-muted small mb-3">
            <span class="me-3">✍️ Đăng bởi: <strong>{{ post.author }}</strong></span>
            <span>📅 Ngày: {{ post.date }}</span>
          </div>

          <img :src="post.image" class="img-fluid rounded mb-4 w-100" style="max-height: 400px; object-fit: cover;" alt="Ảnh bài viết">
          
          <div class="lead mb-5" style="white-space: pre-wrap;">{{ post.content }}</div>
        </div>

        <hr>
        
        <h4 class="mb-3">💬 Bình luận ({{ comments.length }})</h4>
        
        <div class="list-group mb-4">
          <div v-for="comment in comments" :key="comment.id" class="list-group-item list-group-item-action">
            <div class="d-flex w-100 justify-content-between">
              <h6 class="mb-1 text-success fw-bold">{{ comment.user }}</h6>
              <small class="text-muted">{{ comment.time }}</small>
            </div>
            <p class="mb-1">{{ comment.text }}</p>
          </div>
          <div v-if="comments.length === 0" class="text-center text-muted py-3">
            Chưa có bình luận nào.
          </div>
        </div>

        <div v-if="isAuthenticated" class="card p-3 bg-light border-0">
            <h6 class="mb-3">Viết bình luận của bạn:</h6>
            <form @submit.prevent="submitComment">
              <div class="mb-2">
                <textarea class="form-control" rows="3" v-model="newCommentText" required></textarea>
              </div>
              <button type="submit" class="btn btn-primary btn-sm px-4">Gửi</button>
            </form>
        </div>

        <div v-else class="alert alert-warning text-center">
            Vui lòng <router-link to="/login">Đăng nhập</router-link> để bình luận.
        </div>

      </div>
    </div>
  </div>
</template>