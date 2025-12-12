<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useAuth } from '../stores/auth';
import { useRouter } from 'vue-router'; // ⭐ Import Router

// Lấy isAuthenticated để kiểm tra
const { userRole, userName, isAuthenticated } = useAuth();
const router = useRouter(); 

const sortOption = ref('latest');
const searchQuery = ref('');
const posts = ref<any[]>([]);

// Biến cho Modal xem trước
const showPreviewModal = ref(false);
const selectedPost = ref<any>(null);

// Hàm tạo Avatar giả
const getAvatar = (name: string) => {
  const initial = name ? name.charAt(0).toUpperCase() : 'U';
  return `https://ui-avatars.com/api/?name=${initial}&background=random&color=fff&rounded=true&bold=true`;
};

// Dữ liệu mẫu
const defaultPosts = [
  { 
    id: 1, title: 'Góc thắc mắc', summary: 'Mọi người cho mình hỏi về Vue Router với ạ?', content: 'Mình đang bị lỗi redirect...', author: 'Thành viên mới', date: '2025-12-09', image: '/img/Vue_img.jpg', status: 'approved', views: 125, likes: 12, isLiked: false 
  },
  { 
    id: 2, title: 'Chia sẻ tài liệu', summary: 'Tổng hợp bộ tài liệu Bootstrap 5 cực hay.', content: 'Link tải ở dưới nhé...', author: 'Giảng viên', date: '2025-12-10', image: 'https://via.placeholder.com/600x300?text=Bootstrap+Docs', status: 'approved', views: 300, likes: 56, isLiked: false 
  },
];

const handleImageError = (event: any) => {
  event.target.src = 'https://placehold.co/600x400?text=No+Image';
};

onMounted(() => {
  const savedPosts = localStorage.getItem('posts');
  if (savedPosts) {
    const parsed = JSON.parse(savedPosts);
    posts.value = parsed.map((p: any) => ({
      ...p,
      views: p.views || 100, likes: p.likes || 0, isLiked: !!p.isLiked
    }));
  } else {
    posts.value = defaultPosts;
    localStorage.setItem('posts', JSON.stringify(defaultPosts));
  }
});

const publishedPosts = computed(() => {
  let visible = posts.value.filter(p => p.status === 'approved');
  if (searchQuery.value) {
    visible = visible.filter(p => p.title.toLowerCase().includes(searchQuery.value.toLowerCase()) || p.summary.toLowerCase().includes(searchQuery.value.toLowerCase()));
  }
  if (sortOption.value === 'latest') return visible.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return visible;
});

const pendingPosts = computed(() => {
  if (userRole.value !== 'admin') return [];
  return posts.value.filter(p => p.status === 'pending');
});

// --- ACTIONS ---
const openPreview = (post: any) => { selectedPost.value = post; document.body.style.overflow = 'hidden'; };
const closePreview = () => { showPreviewModal.value = false; selectedPost.value = null; document.body.style.overflow = 'auto'; };

const processPost = (id: number, action: 'approve' | 'reject') => {
  const index = posts.value.findIndex(p => p.id === id);
  if (index !== -1) {
    if (action === 'approve') {
      posts.value[index].status = 'approved';
      posts.value[index].views = 100; posts.value[index].likes = 0;
      alert('✅ Đã duyệt bài!');
    } else {
      if(confirm('Xóa bài này?')) posts.value.splice(index, 1); else return;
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

// ⭐ HÀM LIKE ĐÃ CẬP NHẬT LOGIC ⭐
const toggleLike = (post: any) => {
  // 1. Kiểm tra đăng nhập
  if (!isAuthenticated.value) {
    if (confirm('⚠️ Bạn cần đăng nhập để thích bài viết.\nChuyển đến trang đăng nhập ngay?')) {
      router.push({ name: 'Login' });
    }
    return; // Dừng lại, không like
  }

  // 2. Xử lý like nếu đã đăng nhập
  const index = posts.value.findIndex(p => p.id === post.id);
  if (index !== -1) {
    if (typeof posts.value[index].likes !== 'number') posts.value[index].likes = 0;

    if (!posts.value[index].isLiked) {
      posts.value[index].likes++; posts.value[index].isLiked = true;
    } else {
      posts.value[index].likes--; if(posts.value[index].likes < 0) posts.value[index].likes = 0;
      posts.value[index].isLiked = false;
    }
    localStorage.setItem('posts', JSON.stringify(posts.value));
  }
};
</script>

<template>
  <div class="fb-container min-vh-100 py-4">
    <div class="container">
      <div class="row g-4 justify-content-center">
        
        <div class="col-lg-8">
          
          <div class="card shadow-sm border-0 mb-3 rounded-3">
             <div class="card-body d-flex align-items-center">
                <img :src="getAvatar(userName || 'User')" class="rounded-circle me-2" width="40" height="40">
                
                <router-link :to="isAuthenticated ? '/new-post' : '/login'" class="btn btn-light bg-light rounded-pill flex-grow-1 text-start text-muted px-3 py-2 border-0">
                    {{ userName ? userName : 'Bạn' }} ơi, bạn đang nghĩ gì thế?
                </router-link>
             </div>
             <div class="card-footer bg-white border-top-0 d-flex justify-content-around py-2">
                 <button class="btn btn-sm fw-bold text-danger"><i class="bi bi-camera-video-fill"></i> Video</button>
                 <button class="btn btn-sm fw-bold text-success"><i class="bi bi-images"></i> Ảnh</button>
                 <button class="btn btn-sm fw-bold text-warning"><i class="bi bi-emoji-smile-fill"></i> Cảm xúc</button>
             </div>
          </div>

          <div class="card shadow-sm border-0 mb-3 p-2 rounded-3">
             <div class="input-group">
                <span class="input-group-text bg-white border-0"><i class="bi bi-search"></i></span>
                <input type="text" class="form-control border-0" placeholder="Tìm bài viết..." v-model="searchQuery">
             </div>
          </div>

          <TransitionGroup name="list">
             <div v-for="post in publishedPosts" :key="post.id" class="card shadow-sm border-0 mb-3 rounded-3">
                
                <div class="card-header bg-white border-0 d-flex align-items-center pt-3 pb-0">
                   <img :src="getAvatar(post.author)" class="rounded-circle me-2 border" width="40" height="40">
                   <div class="flex-grow-1">
                      <h6 class="mb-0 fw-bold text-dark">{{ post.author }}</h6>
                      <small class="text-muted" style="font-size: 12px;">{{ post.date }} · <i class="bi bi-globe-americas"></i></small>
                   </div>
                   <div class="dropdown">
                      <button class="btn btn-light rounded-circle btn-sm" data-bs-toggle="dropdown"><i class="bi bi-three-dots"></i></button>
                      <ul class="dropdown-menu dropdown-menu-end">
                         <li><router-link :to="`/post/${post.id}`" class="dropdown-item">Xem chi tiết</router-link></li>
                         <li v-if="userRole === 'admin'"><button class="dropdown-item text-danger" @click="deletePost(post.id)">Xóa bài viết</button></li>
                      </ul>
                   </div>
                </div>

                <div class="card-body pb-2">
                   <p class="card-text mb-2 fw-normal fs-5">{{ post.title }}</p>
                   <p class="card-text text-muted mb-2">{{ post.summary }}</p>
                </div>

                <div class="bg-light text-center cursor-pointer" @click="openPreview(post)" v-if="post.image">
                   <img :src="post.image" @error="handleImageError" class="img-fluid w-100" style="max-height: 500px; object-fit: cover;">
                </div>

                <div class="card-footer bg-white border-0 pt-2">
                   <div class="d-flex justify-content-between text-muted small mb-2 border-bottom pb-2">
                      <span><i class="bi bi-hand-thumbs-up-fill text-primary"></i> {{ post.likes }}</span>
                      <span>{{ post.views }} lượt xem</span>
                   </div>
                   <div class="d-flex justify-content-between gap-1">
                      
                      <button class="btn btn-light flex-grow-1 fw-bold text-secondary" :class="{'text-primary': post.isLiked}" @click="toggleLike(post)">
                         <i :class="post.isLiked ? 'bi bi-hand-thumbs-up-fill' : 'bi bi-hand-thumbs-up'"></i> Thích
                      </button>
                      
                      <router-link :to="`/post/${post.id}`" class="btn btn-light flex-grow-1 fw-bold text-secondary">
                         <i class="bi bi-chat-left"></i> Bình luận
                      </router-link>
                      
                      <button class="btn btn-light flex-grow-1 fw-bold text-secondary"><i class="bi bi-share"></i> Chia sẻ</button>
                   </div>
                </div>
             </div>
          </TransitionGroup>

          <div v-if="publishedPosts.length === 0" class="text-center text-muted py-5">
             <i class="bi bi-newspaper fs-1"></i>
             <p>Chưa có bài viết nào.</p>
          </div>

        </div>

        <div class="col-lg-4">
           
           <div v-if="userRole === 'admin'" class="card shadow-sm border-warning mb-3 rounded-3">
              <div class="card-header bg-warning text-dark fw-bold border-0">
                 🛡️ Quản trị viên
              </div>
              <div class="card-body p-2">
                 <div class="d-flex justify-content-between align-items-center mb-2 px-2">
                    <span class="fw-bold small">Cần duyệt</span>
                    <span class="badge bg-danger rounded-pill">{{ pendingPosts.length }}</span>
                 </div>
                 
                 <div v-if="pendingPosts.length > 0" class="list-group list-group-flush mb-2">
                    <div v-for="post in pendingPosts" :key="post.id" class="list-group-item d-flex justify-content-between align-items-center px-2">
                       <div class="text-truncate me-2" style="max-width: 150px;">
                          <small class="fw-bold d-block">{{ post.author }}</small>
                          <small class="text-muted">{{ post.title }}</small>
                       </div>
                       <div>
                          <button class="btn btn-sm btn-success me-1" @click="processPost(post.id, 'approve')">✓</button>
                          <button class="btn btn-sm btn-danger" @click="processPost(post.id, 'reject')">✕</button>
                       </div>
                    </div>
                 </div>
                 <div v-else class="text-center text-muted small py-2">Không có yêu cầu nào.</div>

                 <router-link to="/admin-approve" class="btn btn-light w-100 fw-bold border text-primary btn-sm">
                    Xem tất cả
                 </router-link>
              </div>
           </div>

           <div class="card shadow-sm border-0 mb-3 rounded-3">
              <div class="card-header bg-white fw-bold border-0 pt-3">Giới thiệu</div>
              <div class="card-body">
                 <p class="small text-muted">Chào mừng đến với Blog Công nghệ. Nơi chia sẻ kiến thức về lập trình.</p>
                 <div class="d-flex align-items-center mb-2"><i class="bi bi-globe me-2 fs-5"></i> <div><strong>Công khai</strong></div></div>
                 <div class="d-flex align-items-center mb-2"><i class="bi bi-eye me-2 fs-5"></i> <div><strong>Hiển thị</strong></div></div>
              </div>
           </div>

        </div> 
      </div>
    </div>

    <div v-if="showPreviewModal && selectedPost" class="modal-backdrop-custom" @click.self="closePreview">
      <div class="modal-content-custom animate-pop">
        <div class="modal-header-custom bg-white border-bottom">
           <div class="d-flex align-items-center">
             <img :src="getAvatar(selectedPost.author)" class="rounded-circle me-2" width="30">
             <div>
                <strong class="d-block lh-1">{{ selectedPost.author }}</strong>
                <small class="text-muted" style="font-size: 11px;">{{ selectedPost.date }}</small>
             </div>
           </div>
           <button type="button" class="btn-close" @click="closePreview"></button>
        </div>
        <div class="modal-body-custom bg-black d-flex align-items-center justify-content-center" style="background: black;">
           <img :src="selectedPost.image" @error="handleImageError" class="img-fluid" style="max-height: 100%;">
        </div>
        <div class="modal-footer-custom bg-white">
            <p class="mb-0 small">{{ selectedPost.title }}</p>
        </div>
      </div>
    </div>

  </div>
</template>

<style scoped>
.fb-container { background-color: #f0f2f5; }
.btn-light { background: transparent; border: none; }
.btn-light:hover { background-color: #f2f2f2; }
.cursor-pointer { cursor: pointer; }

/* CSS Modal */
.modal-backdrop-custom { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 1050; display: flex; justify-content: center; align-items: center; }
.modal-content-custom { background: white; width: 90%; max-width: 900px; height: 90vh; border-radius: 8px; display: flex; flex-direction: column; overflow: hidden; }
.modal-header-custom { padding: 10px 15px; display: flex; justify-content: space-between; align-items: center; }
.modal-body-custom { flex: 1; overflow: hidden; }
.modal-footer-custom { padding: 15px; }
.animate-pop { animation: popIn 0.2s ease; }
@keyframes popIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
.list-enter-active, .list-leave-active { transition: all 0.5s ease; }
.list-enter-from, .list-leave-to { opacity: 0; transform: translateY(20px); }
</style>