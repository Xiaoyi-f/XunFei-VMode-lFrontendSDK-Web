<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { computed } from 'vue'
import { ChatDotRound, UserFilled, Cpu } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()

const tabs = [
  { name: 'assistant', label: 'AI智能助手', icon: ChatDotRound, route: '/assistant' },
  { name: 'digitalHuman', label: 'AI数字人', icon: UserFilled, route: '/digital-human' },
  { name: 'agent', label: 'AI智能体', icon: Cpu, route: '/agent' }
]

const activeTab = computed(() => {
  const path = route.path
  if (path.includes('digital-human')) return 'digitalHuman'
  if (path.includes('agent')) return 'agent'
  return 'assistant'
})

function onTabClick(tab: typeof tabs[0]) {
  router.push(tab.route)
}
</script>

<template>
  <div class="app-layout">
    <!-- 顶部导航 -->
    <header class="app-layout_header">
      <div class="app-layout_logo">
        <span class="app-layout_logo-icon">🤖</span>
        <h1 class="app-layout_logo-title">讯飞数字人</h1>
      </div>
      <nav class="app-layout_nav">
        <button
          v-for="tab in tabs"
          :key="tab.name"
          class="app-layout_nav-btn"
          :class="{ 'app-layout_nav-btn--active': activeTab === tab.name }"
          @click="onTabClick(tab)"
        >
          <el-icon><component :is="tab.icon" /></el-icon>
          <span>{{ tab.label }}</span>
        </button>
      </nav>
    </header>

    <!-- 主内容区 -->
    <main class="app-layout_main">
      <router-view />
    </main>
  </div>
</template>

<style lang="scss" scoped>
.app-layout {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100vh;
  background: #f5f5f5;
  overflow: hidden;
  overscroll-behavior: none;
}

.app-layout_header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  height: 56px;
  background: #fff;
  border-bottom: 1px solid #e0e0e0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  flex-shrink: 0;
  z-index: 100;
}

.app-layout_logo {
  display: flex;
  align-items: center;
  gap: 8px;

  .app-layout_logo-icon {
    font-size: 24px;
  }

  .app-layout_logo-title {
    font-size: 18px;
    font-weight: 600;
    color: #333;
  }
}

.app-layout_nav {
  display: flex;
  gap: 4px;
}

.app-layout_nav-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 16px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: #666;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #f0f0f0;
    color: #333;
  }

  &--active {
    background: #409eff;
    color: #fff;

    &:hover {
      background: #337ecc;
      color: #fff;
    }
  }
}

.app-layout_main {
  flex: 1;
  display: flex;
  min-height: 0;
  overflow: hidden;
}
</style>
