<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useAuth } from '../stores/auth';

const { userName, userRole } = useAuth(); // Lấy thêm userRole

// --- KHAI BÁO BIẾN ---
const posts = ref<any[]>([]);
const isEditing = ref(false);
const editingId = ref<number | null>(null);

const postForm = ref({
  title: '',
  content: '',
  image: 'https://via.placeholder.com/400x200?text=No+Image'
});

// --- LOAD DỮ LIỆU ---
const loadPosts = () => {
  const saved = localStorage.getItem('posts');
  if (saved) posts.value = JSON.parse(saved);
};

onMounted(() => {
  loadPosts();
});

// Lọc bài viết của người đang đăng nhập
const myPosts = computed(() => {
  return posts.value.filter(p => p.author === userName.value);
});

// const handleImageUpload = (event: any) => {
//   const file = event.target.files[0];
//   if (file) postForm.value.image = URL.createObjectURL(file);
// };

// ⭐ HÀM XỬ LÝ ẢNH MỚI (Dùng FileReader) ⭐
const handleImageUpload = (event: any) => {
  const file = event.target.files[0];
  
  if (file) {
    const reader = new FileReader();
    
    // Khi đọc file xong, nó sẽ chạy hàm này
    reader.onload = (e) => {
      // e.target?.result chính là chuỗi Base64 của ảnh
      // Nó trông như này: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUg..."
      if (e.target?.result) {
        postForm.value.image = e.target.result as string;
      }
    };
    
    // Bắt đầu đọc file dưới dạng URL Data (Base64)
    reader.readAsDataURL(file);
  }
};

// --- XỬ LÝ ĐĂNG BÀI / CẬP NHẬT ---
const submitModel = () => {
  if (!postForm.value.title || !postForm.value.content) {
    alert('Vui lòng nhập tiêu đề và nội dung!');
    return;
  }

  // Xác định trạng thái mới:
  // - Nếu là Admin sửa: Luôn là 'approved'
  // - Nếu là User sửa: Phải quay về 'pending' (Chờ duyệt lại)
  const newStatus = userRole.value === 'admin' ? 'approved' : 'pending';

  if (isEditing.value && editingId.value !== null) {
    // --- TRƯỜNG HỢP SỬA (UPDATE) ---
    const index = posts.value.findIndex(p => p.id === editingId.value);
    if (index !== -1) {
      posts.value[index] = {
        ...posts.value[index], // Giữ lại ID, ngày tháng cũ
        title: postForm.value.title,
        content: postForm.value.content,
        summary: postForm.value.content.substring(0, 100) + '...',
        image: postForm.value.image,
        
        // ⭐ CẬP NHẬT TRẠNG THÁI MỚI ⭐
        status: newStatus 
      };

      if (newStatus === 'pending') {
        alert('Cập nhật thành công! Bài viết cần chờ Admin duyệt lại.');
      } else {
        alert('Cập nhật bài viết thành công!');
      }
    }
  } else {
    // --- TRƯỜNG HỢP THÊM MỚI (CREATE) ---
    // (Giữ nguyên code cũ phần này)
    const newPost = {
      id: Date.now(),
      title: postForm.value.title,
      content: postForm.value.content,
      summary: postForm.value.content.substring(0, 100) + '...',
      image: postForm.value.image,
      author: userName.value,
      date: new Date().toISOString().split('T')[0],
      status: newStatus // Dùng luôn biến newStatus đã tính ở trên
    };
    posts.value.unshift(newPost);
    
    if (newStatus === 'pending') {
      alert('Đăng bài thành công! Bài viết đang chờ Admin duyệt.');
    } else {
      alert('Đăng bài thành công (Đã duyệt tự động).');
    }
  }

  saveToLocalStorage();
  resetForm();
};

const deletePost = (id: number) => {
  if (confirm('Bạn muốn xóa bài viết này?')) {
    posts.value = posts.value.filter(p => p.id !== id);
    saveToLocalStorage();
  }
};

const editPost = (post: any) => {
  isEditing.value = true;
  editingId.value = post.id;
  postForm.value = {
    title: post.title,
    content: post.content,
    image: post.image
  };
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const saveToLocalStorage = () => {
  localStorage.setItem('posts', JSON.stringify(posts.value));
};

const resetForm = () => {
  isEditing.value = false;
  editingId.value = null;
  postForm.value = {
    title: '',
    content: '',
    image: 'https://via.placeholder.com/400x200?text=No+Image'
  };
};
</script>

<template>
  <div class="row g-4">
    <div class="col-md-4">
      <div class="card shadow-sm">
        <div class="card-header text-white" :class="isEditing ? 'bg-warning' : 'bg-primary'">
          <h5 class="mb-0">{{ isEditing ? '✏️ Cập Nhật' : '📝 Đăng Bài Mới' }}</h5>
        </div>
        <div class="card-body">
          <form @submit.prevent="submitModel">
            <div class="mb-3">
              <label class="form-label fw-bold">Tiêu đề</label>
              <input type="text" class="form-control" v-model="postForm.title" placeholder="Nhập tiêu đề...">
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Hình ảnh</label>
              <input type="file" class="form-control mb-2" @change="handleImageUpload">
              <img :src="postForm.image" class="img-thumbnail" style="max-height: 100px;">
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Nội dung</label>
              <textarea class="form-control" rows="5" v-model="postForm.content"></textarea>
            </div>
            <div class="d-grid gap-2">
              <button type="submit" class="btn" :class="isEditing ? 'btn-warning' : 'btn-primary'">
                {{ isEditing ? 'Lưu Cập Nhật' : 'Gửi Bài' }}
              </button>
              <button type="button" class="btn btn-secondary" v-if="isEditing" @click="resetForm">Hủy</button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <div class="col-md-8">
      <div class="card shadow-sm">
        <div class="card-header bg-white">
          <h5 class="mb-0 text-primary">📂 Bài Viết Của Tôi</h5>
        </div>
        <div class="card-body p-0">
          <table class="table table-hover table-striped mb-0 align-middle">
            <thead class="table-light">
              <tr>
                <th scope="col">Tiêu đề</th>
                <th scope="col">Ngày</th>
                <th scope="col">Trạng thái</th> <th scope="col" class="text-center">Hành động</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="post in myPosts" :key="post.id">
                <td>
                  <div class="fw-bold text-truncate" style="max-width: 180px;">{{ post.title }}</div>
                </td>
                <td><small>{{ post.date }}</small></td>
                
                <td>
                  <span v-if="post.status === 'approved'" class="badge bg-success">Đã duyệt</span>
                  <span v-else class="badge bg-warning text-dark">Chờ duyệt</span>
                </td>

                <td class="text-center">
                  <button class="btn btn-sm btn-outline-warning me-1" @click="editPost(post)">
                    <i class="bi bi-pencil"></i> Sửa
                  </button>
                  <button class="btn btn-sm btn-outline-danger" @click="deletePost(post.id)">
                    <i class="bi bi-trash"></i> Xóa
                  </button>
                </td>
              </tr>
              <tr v-if="myPosts.length === 0">
                <td colspan="4" class="text-center py-4 text-muted">Chưa có bài viết nào.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card-title { font-weight: 700; }
</style>