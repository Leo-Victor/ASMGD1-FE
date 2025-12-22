<template>
  <div v-if="authStore.isAuthenticated" class="messenger-wrapper">
    
    <div v-if="isOpen" class="chat-container">
      <div class="chat-main">
        <div class="chat-header">
          <span>Đang chat với: Hỗ trợ viên</span>
          <button @click="isOpen = false" class="close-x">×</button>
        </div>

        <div class="messages-box" ref="msgBoxRef">
          <div 
            v-for="msg in currentMessages" 
            :key="msg.id" 
            class="message-wrapper"
            :class="{ 
              'my-message': msg.senderId === authStore.user.value.email, 
              'other-message': msg.senderId !== authStore.user.value.email 
            }"
          >
            <div v-if="msg.senderId !== authStore.user.value.email" class="mini-avatar">AD</div>
            <div class="bubble">{{ msg.text }}</div>
          </div>
        </div>

        <div class="input-area">
          <input 
            v-model="inputText" 
            @keyup.enter="handleSend"
            placeholder="Nhập tin nhắn..." 
          />
          <button @click="handleSend" class="send-icon">➤</button>
        </div>
      </div>
    </div>

    <div class="chat-icon-button" @click="isOpen = !isOpen">
      <span v-if="!isOpen">💬</span>
      <span v-else>▼</span>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useChatStore } from '../stores/chatStore';
import { useAuth } from '../stores/auth';

const chatStore = useChatStore();
const authStore = useAuth();
const router = useRouter();

const isOpen = ref(false);
const inputText = ref('');
const msgBoxRef = ref<HTMLElement | null>(null);

const receiverId = 'admin_01';

const currentMessages = computed(() => {
  return chatStore.conversations[receiverId] || [];
});

const handleSend = async () => {
  // Giữ nguyên logic kiểm tra và gửi tin nhắn của bạn
  if (!inputText.value.trim() || !authStore.user.value.email) return;

  chatStore.sendMessage(receiverId, inputText.value, authStore.user.value.email);
  inputText.value = '';

  // Cuộn xuống đáy sau khi gửi
  await nextTick();
  if (msgBoxRef.value) {
    msgBoxRef.value.scrollTop = msgBoxRef.value.scrollHeight;
  }
};

// Tự động cuộn xuống khi có tin nhắn mới hoặc khi mở hộp chat
watch(currentMessages, async () => {
  await nextTick();
  if (msgBoxRef.value) {
    msgBoxRef.value.scrollTop = msgBoxRef.value.scrollHeight;
  }
}, { deep: true });

watch(isOpen, async (newVal) => {
  if (newVal) {
    await nextTick();
    if (msgBoxRef.value) {
      msgBoxRef.value.scrollTop = msgBoxRef.value.scrollHeight;
    }
  }
});

onMounted(() => {
  chatStore.loadMessages();

  window.addEventListener('storage', (e) => {
    if (e.key === 'asm_conversations') {
      chatStore.loadMessages();
    }
  });
});
</script>

<style scoped>
/* Toàn bộ giao diện cố định ở góc phải */
.messenger-wrapper {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 9999;
  font-family: sans-serif;
}

/* Hộp chứa Chat */
.chat-container {
  width: 320px;
  height: 450px; /* Chiều cao cố định không đổi */
  background: white;
  border-radius: 12px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-bottom: 10px;
}

.chat-main {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.chat-header {
  background: #0084ff;
  color: white;
  padding: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
  flex-shrink: 0; /* Header không bị co lại */
}

.close-x {
  background: none;
  border: none;
  color: white;
  font-size: 20px;
  cursor: pointer;
}

/* Khu vực tin nhắn - Nơi xử lý thanh cuộn */
.messages-box {
  flex: 1; /* Tự động chiếm khoảng trống ở giữa */
  padding: 15px;
  overflow-y: auto; /* Hiện thanh cuộn khi tin nhắn vượt quá chiều cao */
  background: #f0f2f5;
  display: flex;
  flex-direction: column;
}

.message-wrapper {
  display: flex;
  margin-bottom: 8px;
  align-items: flex-end;
  flex-shrink: 0;
}

.bubble {
  max-width: 75%;
  padding: 8px 12px;
  border-radius: 18px;
  font-size: 14px;
  line-height: 1.4;
  word-wrap: break-word; /* Chống tràn chữ dài */
}

.my-message { justify-content: flex-end; }
.my-message .bubble {
  background: #0084ff;
  color: white;
  border-bottom-right-radius: 4px;
}

.other-message { justify-content: flex-start; }
.other-message .bubble {
  background: #e4e6eb;
  color: black;
  border-bottom-left-radius: 4px;
}

.mini-avatar {
  width: 24px;
  height: 24px;
  min-width: 24px;
  background: #ccc;
  border-radius: 50%;
  font-size: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 5px;
}

/* Khu vực nhập liệu cố định ở đáy */
.input-area {
  padding: 10px;
  border-top: 1px solid #eee;
  display: flex;
  align-items: center;
  background: white;
  flex-shrink: 0; /* Ô nhập liệu không bị đẩy mất */
}

.input-area input {
  flex: 1;
  border: 1px solid #ddd;
  border-radius: 20px;
  padding: 8px 12px;
  outline: none;
}

.send-icon {
  border: none;
  background: none;
  color: #0084ff;
  font-size: 20px;
  cursor: pointer;
  margin-left: 5px;
  display: flex;
  align-items: center;
}

/* Nút tròn biểu tượng Chat */
.chat-icon-button {
  width: 50px;
  height: 50px;
  background: #0084ff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  cursor: pointer;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  font-size: 24px;
  margin-left: auto;
}
</style>    