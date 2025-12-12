<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuth } from '../stores/auth';

const route = useRoute();
const router = useRouter(); 
const { isAuthenticated, userName } = useAuth();

const post = ref<any>(null);
const comments = ref<Array<any>>([]);
const newCommentText = ref('');

const postId = Number(route.params.id);
const storageKey = `comments_post_${postId}`;

const handleImageError = (event: any) => {
  event.target.src = 'https://placehold.co/800x400?text=No+Image';
};

// ⭐ HÀM QUAY LẠI (ĐÓNG) ⭐
const closePost = () => {
  // Nếu có lịch sử lướt web -> Quay lại vị trí cũ
  if (window.history.length > 1) {
    router.back();
  } else {
    // Nếu mở link trực tiếp -> Về trang chủ
    router.push('/');
  }
};

onMounted(() => {
  // Logic lấy dữ liệu (Giữ nguyên)
  const savedPosts = localStorage.getItem('posts');
  if (savedPosts) {
    const posts = JSON.parse(savedPosts);
    const index = posts.findIndex((p: any) => p.id === postId);

    if (index !== -1) {
      if (!posts[index].views) posts[index].views = 0;
      posts[index].views++; 
      localStorage.setItem('posts', JSON.stringify(posts));
      post.value = posts[index];
    }
  }

  if (!post.value) {
    post.value = {
      id: postId, title: 'Lỗi', content: 'Không tìm thấy bài viết.', author: 'System', date: 'N/A', image: '', views: 0
    };
  }

  const savedComments = localStorage.getItem(storageKey);
  if (savedComments) {
    comments.value = JSON.parse(savedComments);
  }
});

const submitComment = () => {
  if (!newCommentText.value.trim()) return;
  const newComment = { id: Date.now(), user: userName.value || 'Ẩn danh', text: newCommentText.value, time: new Date().toLocaleString() };
  comments.value.push(newComment);
  localStorage.setItem(storageKey, JSON.stringify(comments.value));
  newCommentText.value = '';
};
</script>

<template>
  <div class="container py-4 position-relative">
    <div class="row justify-content-center">
      <div class="col-md-8">
        
        <div class="card shadow-sm border-0 rounded-4 overflow-hidden position-relative">
          
          <button @click="closePost" class="btn-close-fb" title="Đóng / Quay lại">
            <i class="bi bi-x-lg"></i>
          </button>

          <div v-if="post">
            <div class="p-4 pb-2">
              <h3 class="fw-bold mb-2">{{ post.title }}</h3>
              <div class="d-flex align-items-center text-muted small">
                 <span class="fw-bold me-2">
                   <i class="bi bi-person-circle"></i> {{ post.author }}
                 </span>
                 <span class="me-2">•</span>
                 <span>{{ post.date }}</span>
                 <span class="ms-auto badge bg-light text-dark border">
                   <i class="bi bi-eye-fill"></i> {{ post.views }}
                 </span>
              </div>
            </div>

            <div class="bg-light text-center">
               <img :src="post.image" @error="handleImageError" class="img-fluid w-100" style="max-height: 600px; object-fit: contain;">
            </div>
            
            <div class="p-4">
              <div class="mb-4" style="white-space: pre-wrap; font-size: 1.05rem;">{{ post.content }}</div>
              
              <hr class="my-4">
              
              <h6 class="mb-3 fw-bold">Bình luận ({{ comments.length }})</h6>
              
              <div class="comments-list mb-4">
                <div v-for="comment in comments" :key="comment.id" class="d-flex mb-3">
                  <div class="bg-light rounded-4 px-3 py-2 w-100">
                    <div class="d-flex justify-content-between">
                       <span class="fw-bold small">{{ comment.user }}</span>
                       <span class="text-muted small" style="font-size: 10px;">{{ comment.time }}</span>
                    </div>
                    <p class="mb-0 small text-secondary">{{ comment.text }}</p>
                  </div>
                </div>
                <div v-if="comments.length === 0" class="text-muted small text-center">Chưa có bình luận nào.</div>
              </div>

              <div v-if="isAuthenticated" class="position-relative">
                  <input type="text" class="form-control rounded-pill pe-5 bg-light border-0" v-model="newCommentText" placeholder="Viết bình luận công khai..." @keyup.enter="submitComment">
                  <button @click="submitComment" class="btn btn-link position-absolute end-0 top-50 translate-middle-y text-decoration-none">
                    <i class="bi bi-send-fill text-primary"></i>
                  </button>
              </div>
              <div v-else class="text-center p-3 bg-light rounded small">
                  <router-link :to="{ name: 'Login', query: { redirect: route.fullPath } }">Đăng nhập</router-link> để bình luận.
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ⭐ CSS CHO NÚT ĐÓNG (X) ⭐ */
.btn-close-fb {
  position: absolute; /* Trôi nổi trên card */
  top: 15px;
  right: 15px;
  width: 36px;
  height: 36px;
  border-radius: 50%; /* Hình tròn */
  background-color: #e4e6eb; /* Màu xám nhạt giống FB */
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10; /* Luôn nằm trên cùng */
  transition: background-color 0.2s;
  color: #050505;
  font-size: 20px;
}

.btn-close-fb:hover {
  background-color: #d8dadf; /* Đậm hơn khi di chuột */
}

.comments-list {
  max-height: 400px;
  overflow-y: auto;
}
</style>