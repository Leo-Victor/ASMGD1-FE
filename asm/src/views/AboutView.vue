<script setup lang="ts">
// Không cần logic gì phức tạp, chỉ hiển thị thông tin
</script>

<template>
  <div class="about-container py-5">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-md-8 col-lg-6">
          
          <div class="card shadow-lg border-0 rounded-4 overflow-hidden">
            <div class="card-header bg-primary p-5 text-center position-relative" style="background: linear-gradient(45deg, #1877f2, #00c6ff);">
              <h3 class="text-white fw-bold mb-0">Thông Tin Dự Án</h3>
              <p class="text-white-50">Assignment SOF308 - Vue.js</p>
            </div>

            <div class="position-absolute start-50 translate-middle" style="top: 140px;">
              <img src="https://ui-avatars.com/api/?name=Leo+Dev&background=random&size=128&rounded=true" 
                   class="rounded-circle border border-4 border-white shadow" 
                   width="120" height="120" alt="Avatar">
            </div>

            <div class="card-body pt-5 mt-4 text-center px-4">
              <h4 class="fw-bold text-primary mt-3">Nguyễn Văn Leo</h4>
              <p class="text-muted fw-bold">MSSV: PS123456</p>
              
              <hr class="my-4 opacity-10">

              <div class="text-start">
                <h6 class="fw-bold mb-3"><i class="bi bi-code-slash text-danger me-2"></i>Công nghệ sử dụng:</h6>
                <div class="d-flex flex-wrap gap-2 mb-4">
                  <span class="badge bg-success bg-opacity-10 text-success border border-success px-3 py-2">Vue.js 3</span>
                  <span class="badge bg-primary bg-opacity-10 text-primary border border-primary px-3 py-2">TypeScript</span>
                  <span class="badge bg-warning bg-opacity-10 text-warning border border-warning px-3 py-2">Vite</span>
                  <span class="badge bg-info bg-opacity-10 text-info border border-info px-3 py-2">Bootstrap 5</span>
                  <span class="badge bg-secondary bg-opacity-10 text-secondary border border-secondary px-3 py-2">Pinia Store</span>
                </div>

                <h6 class="fw-bold mb-3"><i class="bi bi-list-check text-primary me-2"></i>Chức năng chính:</h6>
                <ul class="list-group list-group-flush small text-muted">
                  <li class="list-group-item px-0"><i class="bi bi-check-circle-fill text-success me-2"></i>Đăng nhập / Đăng ký (Phân quyền Admin/User).</li>
                  <li class="list-group-item px-0"><i class="bi bi-check-circle-fill text-success me-2"></i>Đăng bài viết mới (Có upload ảnh, xem trước).</li>
                  <li class="list-group-item px-0"><i class="bi bi-check-circle-fill text-success me-2"></i>Admin duyệt bài, xóa bài vi phạm.</li>
                  <li class="list-group-item px-0"><i class="bi bi-check-circle-fill text-success me-2"></i>Tương tác: Thả tim, xem lượt view, bình luận.</li>
                  <li class="list-group-item px-0"><i class="bi bi-check-circle-fill text-success me-2"></i>Giao diện Facebook Feed Responsive.</li>
                </ul>
              </div>

              <div class="mt-4 mb-3">
                <router-link to="/" class="btn btn-primary rounded-pill px-4 fw-bold">
                  <i class="bi bi-arrow-left me-1"></i> Quay về Trang chủ
                </router-link>
              </div>

            </div>
            
            <div class="card-footer bg-light text-center py-3 text-muted small">
              © 2025 FPT Polytechnic - SOF308
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.about-container {
  background-color: #f0f2f5; /* Màu nền giống Facebook */
  min-height: 100vh;
}
</style>