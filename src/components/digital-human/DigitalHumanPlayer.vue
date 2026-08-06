<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useDigitalHuman } from '@/composables/useDigitalHuman'
import { useDigitalHumanStore } from '@/stores/useDigitalHumanStore'

/*
 * 数字人播放器组件
 *
 * 职责: 渲染数字人画面，暴露SDK控制接口
 * 遵循"自动初始化 + 按序执行"原则
 */
const store = useDigitalHumanStore()
const {
  containerRef,
  autoStart,
  speak,
  interrupt,
  stop,
  destroy
} = useDigitalHuman()

// 文本驱动输入
const textInput = ref('')

// 背景图片URL（默认空，使用CSS浅绿色背景）
const url = new URL("/test.jpg", import.meta.url).href 
const backgroundUrl = ref(url)

async function handleStart() {
  if (store.isConnected) return
  await autoStart()
}

async function handleSpeak() {
  if (!textInput.value.trim()) return
  await speak(textInput.value)
}

async function handleInterrupt() {
  await interrupt()
}

function handleStop() {
  stop()
}

function handleDestroy() {
  destroy()
}

onMounted(async () => {
  // 等待DOM完全渲染后自动启动数字人
  await nextTick()
  await autoStart()
})

onUnmounted(() => {
  destroy()
})

defineExpose({ speak, interrupt, stop })
</script>

<template>
  <div class="dh-player">
    <!-- 数字人渲染容器（支持图片背景切换） -->
    <div
      class="dh-player_container"
      :style="backgroundUrl ? { backgroundImage: `url(${backgroundUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}"
    >
      <div ref="containerRef" class="dh-player_canvas" />
      <!-- 未连接时显示的占位 -->
      <div v-if="!store.isConnected && !store.isConnecting" class="dh-player_placeholder">
        <span class="dh-player_placeholder-icon">🤖</span>
      </div>
      <!-- 连接中 -->
      <div v-if="store.isConnecting" class="dh-player_placeholder">
        <span class="dh-player_spinner" />
      </div>
    </div>

    <!-- 控制栏 -->
    <div class="dh-player_toolbar">
      <div class="dh-player_info">
        <span class="dh-player_status" :class="{ 'dh-player_status--online': store.isConnected }">
          {{ store.isConnected ? '🟢 已连接' : store.isConnecting ? '🟡 连接中...' : '🔴 未连接' }}
        </span>
      </div>

      <div class="dh-player_actions">
        <el-button
          :type="store.isConnected ? 'success' : 'primary'"
          :loading="store.isConnecting"
          :disabled="store.isConnected"
          size="small"
          @click="handleStart"
        >
          {{ store.isConnected ? '已连接' : '启动数字人' }}
        </el-button>
        <el-button
          :disabled="!store.isConnected"
          size="small"
          @click="handleStop"
        >
          断开
        </el-button>
        <el-button
          :disabled="!store.isConnected"
          size="small"
          type="danger"
          @click="handleDestroy"
        >
          销毁
        </el-button>
      </div>
    </div>

    <!-- 文本驱动区 -->
    <div class="dh-player_driver">
      <el-input
        v-model="textInput"
        type="textarea"
        :rows="3"
        placeholder="请输入要让数字人播报的文本..."
        resize="none"
        :disabled="!store.isConnected"
      />
      <div class="dh-player_driver-btns">
        <el-button
          type="primary"
          size="small"
          :disabled="!textInput.trim() || !store.isConnected"
          @click="handleSpeak"
        >
          文本驱动
        </el-button>
        <el-button
          type="warning"
          size="small"
          :disabled="!store.isConnected"
          @click="handleInterrupt"
        >
          打断播报
        </el-button>
      </div>
    </div>

    <!-- 形象与声音设置 -->
    <div class="dh-player_settings">
      <div class="dh-player_setting-item">
        <label>数字人形象</label>
        <el-select
          v-model="store.selectedCharacter"
          size="small"
          class="dh-player_select"
        >
          <el-option
            v-for="opt in store.characterOptions"
            :key="opt.value"
            :label="opt.label"
            :value="opt.value"
          />
        </el-select>
      </div>

      <div class="dh-player_setting-item">
        <label>背景图片URL</label>
        <el-input
          v-model="backgroundUrl"
          size="small"
          placeholder="输入图片URL，留空则使用默认浅绿色背景"
          clearable
          class="dh-player_select"
        />
      </div>

      <div class="dh-player_setting-row">
        <el-switch v-model="store.enableSpeak" active-text="数字人播报" size="small" />
        <el-switch v-model="store.isMuted" active-text="静音" size="small" />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.dh-player {
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: 100%;
  overflow: hidden;
  padding: 16px;
}

.dh-player_container {
  position: relative;
  width: 100%;
  aspect-ratio: 9 / 16;
  max-height: 60vh;
  background: #e8f5e9;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
}

.dh-player_canvas {
  width: 100%;
  height: 100%;
}

.dh-player_placeholder {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #888;
  font-size: 14px;

  .dh-player_placeholder-icon {
    font-size: 48px;
  }

  .dh-player_spinner {
    width: 32px;
    height: 32px;
    border: 3px solid rgba(255, 255, 255, 0.2);
    border-top-color: #409eff;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.dh-player_toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
}

.dh-player_status {
  font-size: 13px;
  color: #999;

  &--online {
    color: #67c23a;
    font-weight: 500;
  }
}

.dh-player_actions {
  display: flex;
  gap: 6px;
}

.dh-player_driver {
  flex-shrink: 0;

  .dh-player_driver-btns {
    display: flex;
    gap: 8px;
    margin-top: 8px;
  }
}

.dh-player_settings {
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex-shrink: 0;
  padding-top: 8px;
  border-top: 1px solid #f0f0f0;
}

.dh-player_setting-item {
  label {
    display: block;
    font-size: 13px;
    color: #666;
    margin-bottom: 4px;
  }
}

.dh-player_select {
  width: 100%;
}

.dh-player_setting-row {
  display: flex;
  gap: 24px;
}
</style>
