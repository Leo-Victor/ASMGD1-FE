import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from "./router"
import { createPinia } from 'pinia'


import"bootstrap/dist/css/bootstrap.min.css"
import"bootstrap/dist/js/bootstrap.bundle.min.js"

// createApp(App).mount('#app')
const app = createApp(App)  


app.use(createPinia())


app.use(router)
app.mount('#app')
// Sử dụng Promise để đợi file router được import thành công
// import('./router/index.js').then((module) => {
//     // module.default chứa đối tượng router đã được export default
//     app.use(module.default)
//     app.mount('#app')
// }).catch((error) => {
//     console.error("Lỗi khi tải Vue Router:", error)
// })

// File: src/main.ts (Phiên bản sạch)

// import { createApp } from 'vue'
// import './style.css'
// import App from './App.vue'

// // Xóa hoàn toàn các dòng lỗi import router tĩnh cũ ở đây!
// // (Ví dụ: Dòng 4, 7, 8 trong ảnh của bạn)

// // Import Bootstrap CSS và JS
// import 'bootstrap/dist/css/bootstrap.min.css' 
// import 'bootstrap/dist/js/bootstrap.bundle.min.js'

// // 1. Khởi tạo ứng dụng
// const app = createApp(App)

// // 2. Sử dụng Dynamic Import để tránh lỗi kiểu TS7016
// import('./router/index.js').then((module) => {
//     // module.default chứa đối tượng router đã được export default từ index.js
//     app.use(module.default)
    
//     // 3. Mount ứng dụng sau khi router đã được thêm
//     app.mount('#app')
// }).catch((error) => {
//     console.error("Lỗi khi tải Vue Router:", error)
// })