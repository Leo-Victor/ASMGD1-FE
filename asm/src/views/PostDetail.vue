<template>
  <div class="row justify-content-center">
    <div class="col-md-9">
      <div class="card shadow-lg p-4 mt-4">
        
        <h2 class="text-primary mb-3">{{ post.title }}</h2>
        <p class="text-muted small">Đăng bởi: {{ post.author }} | Ngày: {{ post.date }}</p>
        <img :src="post.image" class="img-fluid rounded mb-4" alt="Hình ảnh minh họa">
        <div class="lead mb-5" style="white-space: pre-wrap;">{{ post.content }}</div>
        
        <hr>
        
        <h4 class="mb-3">💬 Bình luận ({{ comments.length }})</h4>
        
        <div class="list-group mb-4">
          <div 
            v-for="comment in comments" 
            :key="comment.id" 
            class="list-group-item list-group-item-action flex-column align-items-start"
          >
            <div class="d-flex w-100 justify-content-between">
              <h6 class="mb-1 text-success">{{ comment.user }}</h6>
              <small class="text-muted">{{ comment.time }}</small>
            </div>
            <p class="mb-1">{{ comment.text }}</p>
          </div>
          <div v-if="comments.length === 0" class="alert alert-light text-center">
            Chưa có bình luận nào. Hãy là người đầu tiên!
          </div>
        </div>

        <div class="card p-3 bg-light">
            <h5>Thêm bình luận của bạn</h5>
            <form @submit.prevent="submitComment">
              <div class="mb-3">
                <textarea 
                  class="form-control" 
                  rows="3" 
                  placeholder="Viết bình luận của bạn tại đây..."
                  v-model="newCommentText"
                  required
                ></textarea>
              </div>
              <button type="submit" class="btn btn-sm btn-success">Gửi Bình luận</button>
            </form>
        </div>

      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue';
import { useRoute } from 'vue-router'; // Dùng để lấy ID bài viết

export default {
  name: 'PostDetail',
  setup() {
    const route = useRoute();
    
    // ⭐ Dữ liệu giả lập cho bài viết ⭐
    const post = ref({
      id: route.params.id,
      title: 'Bắt đầu với Vue.js và Bootstrap',
      author: 'Admin',
      date: '2025-11-22',
      image: 'https://via.placeholder.com/800x300?text=Blog+Image',
      content: 'Đây là nội dung chi tiết của bài viết số ' + route.params.id + '.\nBài viết giới thiệu các bước cơ bản để khởi tạo một dự án Vue 3 và tích hợp Bootstrap, hoàn thành yêu cầu Y1 trong Assignment. Đây là nơi thực hiện các yêu cầu kỹ thuật: template syntax, data binding và list rendering.'
    });

    // ⭐ Dữ liệu giả lập cho bình luận (Yêu cầu: list rendering) ⭐
    const comments = ref([
      { id: 1, user: 'Minh A', text: 'Bài viết rất hữu ích!', time: '1 giờ trước' },
      { id: 2, user: 'Thảo B', text: 'Cảm ơn admin đã chia sẻ.', time: '30 phút trước' },
    ]);

    // Biến Reactive cho nội dung bình luận mới (Yêu cầu: form binding)
    const newCommentText = ref('');

    // Xử lý sự kiện gửi bình luận (Event Handling)
    const submitComment = () => {
      if (!newCommentText.value.trim()) return;

      const newComment = {
        id: comments.value.length + 1,
        user: 'Người dùng hiện tại', // TODO: Thay bằng tên người dùng đã đăng nhập
        text: newCommentText.value,
        time: 'Vừa xong',
      };

      // Thêm bình luận mới vào danh sách
      comments.value.push(newComment);
      
      // Reset form
      newCommentText.value = '';
      
      console.log('Bình luận đã được gửi:', newComment);
      // TODO: Thêm logic gọi API để lưu bình luận (sẽ cần Authentication)
    };

    return {
      post,
      comments,
      newCommentText,
      submitComment,
    };
  },
}
</script>

<style scoped>
.img-fluid {
  max-height: 300px;
  object-fit: cover;
  width: 100%;
}
</style>