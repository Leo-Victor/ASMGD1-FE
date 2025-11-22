<template>
  <div class="row justify-content-center">
    <div class="col-md-8">
      <div class="card shadow-lg p-4 mt-4">
        <h3 class="card-title text-center text-info mb-4">✍️ Đăng Bài Viết Mới</h3>
        
        <form @submit.prevent="submitPost">
          
          <div class="mb-3">
            <label for="title" class="form-label">Tiêu đề bài viết</label>
            <input 
              type="text" 
              class="form-control" 
              id="title" 
              v-model="post.title"
              required
            >
          </div>

          <div class="mb-3">
            <label for="content" class="form-label">Nội dung</label>
            <textarea 
              class="form-control" 
              id="content" 
              rows="8" 
              v-model="post.content"
              required
            ></textarea>
          </div>

          <div class="mb-4">
            <label for="image" class="form-label">Hình ảnh minh họa</label>
            <input 
              type="file" 
              class="form-control" 
              id="image" 
              @change="handleImageUpload"
            >
            <small class="form-text text-muted">Tùy chọn: Chọn một hình ảnh cho bài viết.</small>
          </div>

          <button type="submit" class="btn btn-info w-100 text-white">Đăng Bài</button>
          
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue';

export default {
  name: 'NewPost',
  setup() {
    // Biến Reactive để lưu trữ dữ liệu bài viết
    const post = ref({
      title: '',
      content: '',
      imageFile: null, // Dùng để lưu trữ đối tượng File
    });

    // Xử lý sự kiện khi người dùng chọn file
    const handleImageUpload = (event) => {
      // Chỉ lấy file đầu tiên
      post.value.imageFile = event.target.files[0];
      console.log('File ảnh đã chọn:', post.value.imageFile?.name);
    };

    // Hàm xử lý khi submit form (Event Handling)
    const submitPost = () => {
      console.log('Dữ liệu bài viết cần gửi:', {
        title: post.value.title,
        content: post.value.content,
        // Khi gửi đi, bạn sẽ cần dùng FormData để đóng gói cả text và file
        imageName: post.value.imageFile ? post.value.imageFile.name : 'Không có ảnh',
      });
      
      // TODO: Thêm logic gọi API để gửi bài viết lên Backend (sẽ cần Authentication)
      alert(`Bài viết "${post.value.title}" đã được đăng thành công (Giả lập)!`);

      // Reset form
      post.value.title = '';
      post.value.content = '';
      post.value.imageFile = null;
      // Cần reset cả trường input type="file" trong DOM (phức tạp hơn, tạm bỏ qua)
    };

    return {
      post,
      submitPost,
      handleImageUpload,
    };
  },
}
</script>

<style scoped>
.card-title {
  font-weight: 700;
}
</style>