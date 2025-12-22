<script setup lang="ts">
import { ref as vueRef, onMounted, nextTick } from 'vue';
import { db } from '../firebase';
import { ref, push, onValue } from "firebase/database";
import { useAuth } from '../stores/auth';

const props = defineProps<{
  friend: {
    id: string; 
    name: string;
    avatar: string;
    color: string;
  }
}>();

const emit = defineEmits(['close']);
const authStore = useAuth();

/** * Lấy currentUser từ authStore. 
 * Theo hình ảnh lỗi bạn gửi, currentUser là một đối tượng chứa dữ liệu trực tiếp, 
 * không cần dùng .value trong phần Script nếu Pinia đã giải nén (unwrap) nó.
 */
const currentUser = authStore.user; 

const newMessage = vueRef('');
const messages = vueRef<any[]>([]);
const chatBodyRef = vueRef<HTMLElement | null>(null);

// Hàm tự động cuộn xuống tin nhắn cuối cùng
const scrollToBottom = () => {
  nextTick(() => {
    if (chatBodyRef.value) {
      chatBodyRef.value.scrollTop = chatBodyRef.value.scrollHeight;
    }
  });
};

onMounted(() => {
  const messagesRef = ref(db, 'chats');
  onValue(messagesRef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
      const allMsgs = Object.values(data);

      // FIX: Truy cập an toàn vào email tùy theo cấu trúc store của bạn
      const myEmail = currentUser.value.email?.trim();
      const targetEmail = props.friend.id?.trim();

      if (!myEmail || !targetEmail) return;

      // Lọc tin nhắn của cuộc hội thoại giữa 2 người
      messages.value = allMsgs.filter((m: any) => {
        const sId = String(m.senderId).trim();
        const rId = String(m.receiverId).trim();

        return (sId === myEmail && rId === targetEmail) ||
               (sId === targetEmail && rId === myEmail);
      }).sort((a: any, b: any) => a.timestamp - b.timestamp);

      scrollToBottom();
    }
  });
});

const sendMessage = async () => {
  const myEmail = currentUser.value.email;
  if (newMessage.value.trim() === '' || !myEmail) return;

  const msgData = {
    text: newMessage.value,
    senderId: myEmail, 
    receiverId: props.friend.id,      
    timestamp: Date.now()
  };

  try {
    const messagesRef = ref(db, 'chats');
    await push(messagesRef, msgData);
    newMessage.value = ''; // Xóa ô nhập liệu sau khi gửi thành công
    scrollToBottom();
  } catch (error) {
    console.error("Lỗi khi gửi tin nhắn:", error);
  }
};
</script>

<template>
  <div class="chat-window shadow-lg border d-flex flex-column">
    
    <div class="chat-header p-2 border-bottom d-flex align-items-center justify-content-between bg-white sticky-top">
      <div class="d-flex align-items-center overflow-hidden flex-grow-1">
        <div class="avatar-circle me-2 flex-shrink-0" :style="{ backgroundColor: props.friend.color || '#0d6efd' }">
          <img v-if="props.friend.avatar && props.friend.avatar.startsWith('data:image')" 
               :src="props.friend.avatar" 
               class="avatar-img"
               alt="avatar">
          <span v-else class="avatar-text">
            {{ String(friend.name || 'U').charAt(0).toUpperCase() }}
          </span>
        </div>
        
        <div class="header-info overflow-hidden">
          <div class="fw-bold text-dark text-truncate" style="max-width: 150px;">
            {{ props.friend.name }}
          </div>
          <div class="small text-muted text-truncate">
            Đang hoạt động
          </div>
        </div>
      </div>

      <div class="header-actions flex-shrink-0">
        <i class="bi bi-x-lg cursor-pointer p-2 hover-bg rounded-circle" @click="$emit('close')"></i>
      </div>
    </div>

    <div class="chat-messages p-3 flex-grow-1 custom-scrollbar" ref="chatBodyRef">
      <div v-for="msg in messages" :key="msg.timestamp" 
           :class="['message-wrapper d-flex mb-3', msg.senderId === currentUser?.email ? 'justify-content-end' : 'justify-content-start']">
        
        <div :class="['message-bubble p-2 px-3 shadow-sm', msg.senderId === currentUser?.email ? 'bg-primary text-white my-msg' : 'bg-light text-dark friend-msg']">
          {{ msg.text }}
        </div>
      </div>
    </div>

    <div class="chat-input p-2 border-top bg-white">
      <div class="input-group">
        <input 
          v-model="newMessage" 
          type="text" 
          class="form-control border-0 bg-light rounded-pill ps-3 shadow-none" 
          placeholder="Aa"
          @keyup.enter="sendMessage"
        >
        <button class="btn text-primary shadow-none" @click="sendMessage">
          <i class="bi bi-send-fill"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.chat-window {
  width: 330px;
  height: 450px;
  background: white;
  border-radius: 12px 12px 0 0;
  position: fixed;
  bottom: 0;
  right: 80px;
  z-index: 1000;
  box-shadow: 0 -5px 15px rgba(0,0,0,0.1) !important;
}

.chat-header {
  height: 60px;
}

.avatar-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden; /* CẮT BỎ tất cả những gì tràn ra ngoài (như dòng chữ dài) */
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #0d6efd;
  color: white;
  flex-shrink: 0;
}
.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover; /* Giúp ảnh không bị méo */
}

.avatar-text {
  font-size: 1.1rem;
}

.chat-messages {
  overflow-y: auto;
  background-color: #f0f2f5;
  display: flex;
  flex-direction: column;
}

.message-bubble {
  max-width: 75%;
  border-radius: 18px;
  font-size: 0.95rem;
  word-wrap: break-word;
}

.my-msg { 
  border-bottom-right-radius: 4px; 
}

.friend-msg { 
  border-bottom-left-radius: 4px; 
}

.custom-scrollbar::-webkit-scrollbar { width: 4px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #ccc; border-radius: 10px; }

.cursor-pointer { cursor: pointer; }
.hover-bg:hover { background-color: #f0f2f5; }
</style>