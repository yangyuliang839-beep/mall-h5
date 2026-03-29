<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getProductById } from '../data/products'

const route = useRoute()
const router = useRouter()

const id = computed(() => route.params.id as string)
const product = computed(() => getProductById(id.value))

function back() {
  router.back()
}
</script>

<template>
  <div v-if="product" class="detail">
    <header class="nav">
      <button type="button" class="back" aria-label="返回" @click="back">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 6 9 12l6 6" />
        </svg>
      </button>
      <span class="nav-title">商品详情</span>
      <span class="nav-placeholder" aria-hidden="true" />
    </header>

    <div class="hero">
      <img :src="product.image" :alt="product.title" width="800" height="800" />
      <span v-if="product.tag" class="tag">{{ product.tag }}</span>
    </div>

    <div class="panel">
      <h1 class="title">{{ product.title }}</h1>
      <p class="sub">{{ product.subtitle }}</p>
      <div class="price-row">
        <span class="price">¥{{ product.price }}</span>
        <span v-if="product.originPrice" class="origin">¥{{ product.originPrice }}</span>
      </div>
    </div>

    <section v-if="product.detail" class="block">
      <h2 class="block-title">商品介绍</h2>
      <p class="block-text">{{ product.detail }}</p>
    </section>

    <footer class="bar">
      <button type="button" class="ghost">客服</button>
      <button type="button" class="primary">加入购物车</button>
    </footer>
  </div>

  <div v-else class="empty">
    <p>商品不存在或已下架</p>
    <button type="button" class="link" @click="back">返回上一页</button>
  </div>
</template>

<style scoped>
.detail {
  min-height: 100%;
  padding-bottom: calc(56px + var(--safe-bottom));
  background: var(--bg-page);
}

.nav {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 8px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
}

.back {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-primary);
  border-radius: 10px;
}

.back svg {
  width: 22px;
  height: 22px;
}

.nav-title {
  font-size: 16px;
  font-weight: 600;
}

.nav-placeholder {
  width: 40px;
}

.hero {
  position: relative;
  background: #fff;
}

.hero img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  display: block;
}

.hero .tag {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  background: var(--accent);
  color: #fff;
}

.panel {
  margin-top: 0;
  padding: 16px;
  background: #fff;
  border-radius: 0 0 16px 16px;
  margin-bottom: 10px;
}

.title {
  margin: 0 0 8px;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.35;
}

.sub {
  margin: 0 0 12px;
  font-size: 14px;
  color: var(--text-secondary);
}

.price-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.price {
  font-size: 26px;
  font-weight: 700;
  color: var(--danger);
}

.origin {
  font-size: 14px;
  color: var(--text-secondary);
  text-decoration: line-through;
}

.block {
  margin: 0 12px 16px;
  padding: 16px;
  background: #fff;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.block-title {
  margin: 0 0 10px;
  font-size: 15px;
  font-weight: 600;
}

.block-text {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  color: var(--text-primary);
}

.bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 20;
  max-width: 480px;
  margin: 0 auto;
  display: flex;
  gap: 10px;
  padding: 10px 14px calc(10px + var(--safe-bottom));
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(8px);
  border-top: 1px solid rgba(15, 23, 42, 0.06);
}

.ghost {
  flex: 0 0 auto;
  padding: 12px 18px;
  border-radius: 999px;
  background: var(--bg-page);
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
}

.primary {
  flex: 1;
  padding: 12px 20px;
  border-radius: 999px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: #fff;
  font-size: 15px;
  font-weight: 600;
}

.empty {
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 24px;
  color: var(--text-secondary);
}

.link {
  color: var(--accent);
  font-size: 15px;
  font-weight: 500;
}
</style>
