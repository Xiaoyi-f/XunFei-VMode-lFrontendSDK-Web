<script setup lang="ts">
/*
 * AI智能体页面
 *
 * 展示AI智能体的功能介绍和入口
 */
</script>

<template>
  <div class="ai-agent">
    <div class="ai-agent_header">
      <h2>AI智能体</h2>
      <p>智能体为您提供专业的AI服务</p>
    </div>

    <div class="ai-agent_features">
      <div class="ai-agent_card">
        <div class="ai-agent_card-icon">🤖</div>
        <h4 class="ai-agent_card-title">智能对话</h4>
        <p class="ai-agent_card-desc">基于先进AI技术的智能对话服务</p>
      </div>

      <div class="ai-agent_card">
        <div class="ai-agent_card-icon">📊</div>
        <h4 class="ai-agent_card-title">数据分析</h4>
        <p class="ai-agent_card-desc">专业的数据分析和可视化服务</p>
      </div>

      <div class="ai-agent_card">
        <div class="ai-agent_card-icon">🔧</div>
        <h4 class="ai-agent_card-title">智能助手</h4>
        <p class="ai-agent_card-desc">全方位的智能助手功能</p>
      </div>

      <div class="ai-agent_card">
        <div class="ai-agent_card-icon">🏞️</div>
        <h4 class="ai-agent_card-title">景区导览</h4>
        <p class="ai-agent_card-desc">元阳梯田智能导览与讲解服务</p>
      </div>
    </div>

    <div class="ai-agent_action">
      <el-button type="primary" size="large" round>
        <el-icon><Promotion /></el-icon>
        打开AI智能体应用
      </el-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.ai-agent {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 40px;
  overflow-y: auto;
}

.ai-agent_header {
  text-align: center;
  margin-bottom: 48px;

  h2 {
    font-size: 28px;
    font-weight: 600;
    color: #333;
    margin: 0 0 12px;
  }

  p {
    font-size: 16px;
    color: #666;
    margin: 0;
  }
}

.ai-agent_features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 24px;
  width: 100%;
  max-width: 900px;
  margin-bottom: 48px;
}

.ai-agent_card {
  background: #fff;
  border-radius: 16px;
  padding: 28px 24px;
  text-align: center;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  border: 1px solid #f0f0f0;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  }

  .ai-agent_card-icon {
    font-size: 40px;
    margin-bottom: 16px;
  }

  .ai-agent_card-title {
    font-size: 18px;
    font-weight: 600;
    color: #333;
    margin: 0 0 8px;
  }

  .ai-agent_card-desc {
    font-size: 14px;
    color: #666;
    line-height: 1.6;
    margin: 0;
  }
}

.ai-agent_action {
  .el-button {
    padding: 16px 40px;
    font-size: 16px;
    font-weight: 600;
  }
}
</style>
