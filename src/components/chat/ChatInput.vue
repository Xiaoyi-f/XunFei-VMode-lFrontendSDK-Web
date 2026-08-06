<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  send: [text: string]
}>()

interface Props {
  disabled?: boolean
  placeholder?: string
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  placeholder: '请输入您的问题，按Enter发送...'
})

const inputText = ref('')

function handleSend() {
  const text = inputText.value.trim()
  if (!text || props.disabled) return
  emit('send', text)
  inputText.value = ''
}

function handleKeyup(event: KeyboardEvent) {
  if (event.key === 'Enter' && !event.shiftKey) {
    handleSend()
  }
}
</script>

<template>
  <div class="chat-input">
    <div class="chat-input_row">
      <el-input
        v-model="inputText"
        type="textarea"
        :rows="2"
        :placeholder="placeholder"
        :disabled="disabled"
        resize="none"
        class="chat-input_textarea"
        @keyup="handleKeyup"
      />
      <el-button
        type="primary"
        :disabled="!inputText.trim() || disabled"
        class="chat-input_btn"
        @click="handleSend"
      >
        发送
      </el-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.chat-input {
  padding: 12px 16px;
  border-top: 1px solid #e8e8e8;
  background: #fff;
  flex-shrink: 0;
}

.chat-input_row {
  display: flex;
  align-items: flex-end;
  gap: 10px;
}

.chat-input_textarea {
  flex: 1;
}

.chat-input_btn {
  flex-shrink: 0;
  height: 40px;
}
</style>
