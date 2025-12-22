import { defineStore } from 'pinia';
import { ref } from 'vue';

// Định nghĩa cấu trúc tin nhắn
interface Message {
  id: number;
  senderId: string; // Email người gửi
  text: string;
  timestamp: number;
}

// Định nghĩa cấu trúc người dùng/liên hệ
interface User {
  id: string;
  name: string;
  avatar: string;
  email: string;
  color?: string; // Màu sắc dự phòng nếu không có ảnh
}

export const useChatStore = defineStore('chat', () => {
  // 1. State: Dữ liệu tin nhắn (Lưu theo key là email người nhận)
  const conversations = ref<Record<string, Message[]>>({});
  
  // 2. State: Danh sách người dùng đang online
  const onlineUsers = ref<string[]>([]); 

  // 3. State: Danh sách liên hệ (Contacts)
  const contacts = ref<User[]>([
    { id: 'admin_01', name: 'Hỗ trợ viên', avatar: '', email: 'admin@blog.com', color: '#0d6efd' },
    { id: 'user_02', name: 'Nguyễn Văn A', avatar: '', email: 'userA@gmail.com', color: '#198754' }
  ]);

  // 4. Hàm Khởi tạo (Init) - Sửa lỗi báo đỏ ở ChatView.vue
  const initSocket = () => {
    console.log("Chat Store: Hệ thống chat đang khởi động...");
    loadMessages(); // Tải tin nhắn cũ từ LocalStorage ngay khi vào web
  };

  // 5. Hàm Gửi tin nhắn - Sửa lỗi 3 tham số
  const sendMessage = (receiverId: string, text: string, senderEmail: string) => {
    // Chống gửi tin nhắn rỗng hoặc thiếu thông tin người gửi
    if (!text?.trim() || !senderEmail) return;

    // Nếu chưa từng nhắn tin với người này, tạo một ngăn chứa mới
    if (!conversations.value[receiverId]) {
      conversations.value[receiverId] = [];
    }

    const newMessage: Message = {
      id: Date.now(),
      senderId: senderEmail,
      text: text.trim(),
      timestamp: Date.now()
    };

    // Thêm tin nhắn vào mảng
    conversations.value[receiverId].push(newMessage);

    // Lưu lại vào LocalStorage để không bị mất khi F5 trang
    saveMessages();
  };

  // 6. Hàm lưu dữ liệu vào LocalStorage
  const saveMessages = () => {
    localStorage.setItem('asm_conversations', JSON.stringify(conversations.value));
  };

  // 7. Hàm tải dữ liệu từ LocalStorage (Tránh lỗi Crash web)
  const loadMessages = () => {
    try {
      const saved = localStorage.getItem('asm_conversations');
      if (saved) {
        conversations.value = JSON.parse(saved);
      }
    } catch (error) {
      console.error("Lỗi đọc tin nhắn từ LocalStorage:", error);
      conversations.value = {}; // Reset nếu dữ liệu bị lỗi
    }
  };

  // 8. Hàm xóa lịch sử chat (Nếu cần dùng)
  const clearChat = (contactId: string) => {
    if (conversations.value[contactId]) {
      delete conversations.value[contactId];
      saveMessages();
    }
  };

  // Trả về tất cả để các file .vue có thể sử dụng
  return { 
    contacts, 
    conversations, 
    onlineUsers, 
    initSocket, 
    sendMessage, 
    loadMessages,
    clearChat
  };
});