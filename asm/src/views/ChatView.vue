<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { connectSocket } from '../services/socket'
import { useChatStore } from '../stores/chatStore'
import { useAuth } from '../stores/auth' // GIẢ SỬ file store của bạn là auth.ts

const chatStore = useChatStore()
const authStore = useAuth() // KHAI BÁO authStore để lấy thông tin đăng nhập

const myId = 'user1' 
const toUser = ref('user_02') // Sửa lại cho khớp với ID trong contacts
const message = ref('')

// Lấy tin nhắn của cuộc trò chuyện hiện tại
const currentMessages = computed(() => {
  return chatStore.conversations[toUser.value] || []
})

onMounted(() => {
  connectSocket(myId)
  chatStore.initSocket()
})

const send = () => {
  if (!message.value.trim()) return
  
  // Lấy email của người đang đăng nhập (Sửa lỗi image_c139e9.png)
  const senderEmail = authStore.user.value.email || 'guest@blog.com'

  // Truyền đủ 3 tham số theo đúng định nghĩa trong Store
  chatStore.sendMessage(toUser.value, message.value, senderEmail)
  
  message.value = ''
}
</script>

<template>
  <div style="display:flex; height:100vh">
    <div style="width:250px; border-right:1px solid #ddd; padding:10px">
      <h3>Online Users</h3>
      <ul>
        <li v-for="u in chatStore.onlineUsers" :key="u">
          {{ u }}
        </li>
      </ul>
    </div>

    <div style="flex:1; padding:10px; display: flex; flex-direction: column;">
      <div style="flex: 1; overflow:auto; border:1px solid #ccc; margin-bottom: 10px; padding: 10px;">
        <div v-for="m in currentMessages" :key="m.id" style="margin-bottom: 5px;">
          <b>{{ m.senderId === authStore.user.value.email ? 'Bạn' : m.senderId }}:</b> 
          {{ m.text }}
        </div>
      </div>

      <div style="display: flex; gap: 10px;">
        <input v-model="message" @keyup.enter="send" style="flex: 1; padding: 5px;" placeholder="Nhập tin nhắn..." />
        <button @click="send" style="padding: 5px 20px;">Gửi</button>
      </div>
    </div>
  </div>
</template>