<template>
  <div class="chat-system-architecture">
    <div class="split-layout-container">
      <div class="contacts-sidebar-panel">
        <div class="search-box-wrapper">
          <input v-model="contactSearchQuery" type="text" placeholder="Kontaktlarni qidirish..." />
        </div>
        <div class="contacts-stack">
          <div v-for="chat in filteredChats" :key="chat.id" class="contact-card-node" :class="{ active: selectedRoomId === chat.id }" @click="selectedRoomId = chat.id">
            <div class="node-avatar">💬</div>
            <div class="node-details">
              <h4>{{ chat.participant }}</h4>
              <p>{{ chat.snippet }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="chat-messaging-engine">
        <header class="engine-header">
          <div class="meta">
            <h4>{{ activeRoomContext.participant }}</h4>
            <p>Roli: Interfaol guruh</p>
          </div>
        </header>

        <div class="dialogue-scroll-viewport">
          <div v-for="(message, idx) in activeRoomContext.messages" :key="idx" class="message-wrapper-bubble" :class="{ 'align-right': message.sender === 'me' }">
            <div class="message-body-bubble">
              <p>{{ message.payload }}</p>
              <span class="timestamp">2026-06-12</span>
            </div>
          </div>
        </div>

        <form @submit.prevent="dispatchMessage" class="messaging-input-footer-form">
          <input v-model="messageInputField" type="text" placeholder="Xabarni formatlash va yuborish..." required />
          <button type="submit">Yuborish 🚀</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const selectedRoomId = ref(1)
const messageInputField = ref('')
const contactSearchQuery = ref('')

const chatDatabase = ref([
  { id: 1, participant: 'Malika Olimova (Sinf Rahbari)', snippet: 'Ertaga hamma darsda bo\'lsin.', messages: [{ sender: 'teacher', payload: 'Ertaga dars jadvali bo\'yicha nazorat ishi kutilmoqda.' }, { sender: 'me', payload: 'Tushundim ustoz, tayyorgarlik ko\'rib boramiz.' }] },
  { id: 2, participant: 'Ota-onalar Qo\'mitasi Kengashi', snippet: 'Yig\'ilish bayonnomasi yuklandi.', messages: [{ sender: 'parent', payload: 'Maktab formasi tartibiga rioya qilinishi so\'raladi.' }] }
])

const filteredChats = computed(() => {
  return chatDatabase.value.filter(c => c.participant.toLowerCase().includes(contactSearchQuery.value.toLowerCase()))
})

const activeRoomContext = computed(() => {
  return chatDatabase.value.find(c => c.id === selectedRoomId.value) || chatDatabase.value[0]
})

const dispatchMessage = () => {
  if (!messageInputField.value.trim()) return
  activeRoomContext.value.messages.push({
    sender: 'me',
    payload: messageInputField.value
  })
  activeRoomContext.value.snippet = messageInputField.value
  messageInputField.value = ''
}
</script>

<style scoped>
/* Asosiy fon va umumiy ranglar */
.chat-system-architecture { 
  background: #064e3b !important; /* To'q yashil fon */
  border: 1px solid #065f46 !important; 
  border-radius: 16px; 
  height: calc(100vh - 120px); 
  overflow: hidden; 
}

.split-layout-container { display: grid; grid-template-columns: 320px 1fr; height: 100%; }

/* Sidebar (Kontaktlar) */
.contacts-sidebar-panel { background: #065f46 !important; border-right: 1px solid #10b981; display: flex; flex-direction: column; }
.search-box-wrapper { padding: 16px; border-bottom: 1px solid #10b981; }
.search-box-wrapper input { 
  width: 100%; padding: 10px 12px; background: #064e3b; border: 1px solid #10b981; 
  border-radius: 8px; font-size: 13px; outline: none; color: white; 
}
.contact-card-node { display: flex; align-items: center; gap: 12px; padding: 12px; border-radius: 10px; cursor: pointer; color: white; }
.contact-card-node:hover { background: #059669; }
.contact-card-node.active { background: #10b981; }
.node-avatar { font-size: 20px; background: #064e3b; padding: 8px; border-radius: 50%; }
.node-details h4 { color: white !important; }
.node-details p { color: #d1fae5 !important; }

/* Chat oynasi */
.chat-messaging-engine { display: flex; flex-direction: column; background: #064e3b; }
.engine-header { padding: 16px 20px; border-bottom: 1px solid #10b981; background: #065f46; }
.engine-header h4 { color: white !important; }
.engine-header p { color: #34d399 !important; }

/* Xabarlar oynasi */
.dialogue-scroll-viewport { flex: 1; padding: 24px; background: #064e3b; overflow-y: auto; display: flex; flex-direction: column; gap: 14px; }
.message-body-bubble { max-width: 60%; background: #065f46; padding: 12px 16px; border-radius: 14px; color: white; }
.message-wrapper-bubble.align-right .message-body-bubble { background: #10b981; color: white; }
.message-body-bubble .timestamp { color: #a7f3d0; }

/* Yuborish qismi */
.messaging-input-footer-form { padding: 16px; background: #065f46; border-top: 1px solid #10b981; display: flex; gap: 12px; }
.messaging-input-footer-form input { 
  flex: 1; padding: 12px; background: #064e3b; border: 1px solid #10b981; 
  border-radius: 8px; font-size: 14px; color: white; outline: none; 
}
.messaging-input-footer-form button { background: #10b981; color: white; border: none; padding: 0 20px; border-radius: 8px; font-weight: 700; cursor: pointer; }
</style>