import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { 
  getAuth, 
  setPersistence, 
  browserSessionPersistence 
} from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAfm-Js_SXahMzOOTdsQdR4aj-HhMYFuco",
  authDomain: "socialblog-chat.firebaseapp.com",
  databaseURL: "https://socialblog-chat-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "socialblog-chat",
  storageBucket: "socialblog-chat.firebasestorage.app",
  messagingSenderId: "803925986966",
  appId: "1:803925986966:web:f24ac750fda5e8e613bcb7",
  measurementId: "G-TTTGGD4CBC"
};

// 1. Khởi tạo Firebase App
const app = initializeApp(firebaseConfig);

// 2. Khởi tạo Realtime Database
export const db = getDatabase(app);

// 3. Khởi tạo Firebase Auth
export const auth = getAuth(app);

/**
 * CẤU HÌNH QUAN TRỌNG: 
 * setPersistence với browserSessionPersistence sẽ giúp:
 * - Khi tắt tab hoặc tắt trình duyệt: Tự động đăng xuất (Session kết thúc).
 * - Khi F5 (Reload) trang: Vẫn giữ đăng nhập.
 * Điều này giải quyết lỗi "vào lại web vẫn thấy tài khoản cũ" mà bạn đang gặp.
 */
setPersistence(auth, browserSessionPersistence)
  .then(() => {
    console.log("Firebase Auth: Đã cấu hình lưu trữ theo phiên (Session only).");
  })
  .catch((error) => {
    console.error("Firebase Auth: Lỗi cấu hình Persistence:", error);
  });

// 4. Các hàm tiện ích bổ sung
/**
 * Hàm đổi email thành chuỗi hợp lệ cho Firebase key (thay . bằng ,)
 * Firebase Database không cho phép dấu chấm (.) trong key.
 */
export const escapeEmail = (email: string) => {
  return email ? email.replace(/\./g, ',') : '';
};

/**
 * Hàm ngược lại: Đổi từ key Firebase về email chuẩn (thay , bằng .)
 */
export const unescapeEmail = (key: string) => {
  return key ? key.replace(/,/g, '.') : '';
};

export default app;