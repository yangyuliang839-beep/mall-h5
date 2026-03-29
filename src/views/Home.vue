<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { banners, categories, products } from '../data/products'

const currentBanner = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

onMounted(() => {
  timer = setInterval(() => {
    currentBanner.value = (currentBanner.value + 1) % banners.length
  }, 4500)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})

function setBanner(i: number) {
  currentBanner.value = i
}
</script>

<template>
  <div class="home">
    <header class="top-bar">
      <div class="brand">优选商城</div>
      <button type="button" class="search-pill" aria-label="搜索商品">
        <svg class="search-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3-3" />
        </svg>
        <span>搜索好物、品牌、分类</span>
      </button>
    </header>

    <section class="banner-wrap">
      <div class="banner-track" :style="{ transform: `translateX(-${currentBanner * 100}%)` }">
        <article v-for="b in banners" :key="b.id" class="banner-card">
          <img :src="b.image" :alt="b.title" loading="lazy" width="800" height="360" />
          <div class="banner-text">
            <h2>{{ b.title }}</h2>
            <p>{{ b.subtitle }}</p>
          </div>
        </article>
      </div>
      <div class="dots" role="tablist" aria-label="轮播指示">
        <button
          v-for="(_, i) in banners"
          :key="i"
          type="button"
          class="dot"
          :class="{ on: i === currentBanner }"
          :aria-selected="i === currentBanner"
          @click="setBanner(i)"
        />
      </div>
    </section>

    <section class="quick-row" aria-label="快捷入口">
      <div v-for="c in categories" :key="c.id" class="quick-item">
        <div class="quick-ico">{{ c.icon }}</div>
        <span>{{ c.name }}</span>
      </div>
    </section>

    <section class="flash">
      <div class="flash-head">
        <div class="flash-title">
          <span class="bolt">⚡</span>
          限时抢购
        </div>
        <span class="flash-more">更多</span>
      </div>
      <div class="flash-list">
        <RouterLink
          v-for="p in products.slice(0, 3)"
          :key="p.id"
          :to="{ name: 'product', params: { id: p.id } }"
          class="flash-item"
        >
          <img :src="p.image" :alt="p.title" loading="lazy" width="120" height="120" />
          <div class="flash-price">¥{{ p.price }}</div>
        </RouterLink>
      </div>
    </section>

    <section class="section-head">
      <h3>猜你喜欢</h3>
      <span class="hint">根据浏览推荐</span>
    </section>

    <div class="product-grid">
      <RouterLink
        v-for="p in products"
        :key="p.id"
        :to="{ name: 'product', params: { id: p.id } }"
        class="product-card"
      >
        <div class="thumb">
          <img :src="p.image" :alt="p.title" loading="lazy" width="400" height="400" />
          <span v-if="p.tag" class="tag">{{ p.tag }}</span>
        </div>
        <div class="info">
          <h4>{{ p.title }}</h4>
          <p class="sub">{{ p.subtitle }}</p>
          <div class="price-row">
            <span class="price">¥{{ p.price }}</span>
            <span v-if="p.originPrice" class="origin">¥{{ p.originPrice }}</span>
          </div>
        </div>
      </RouterLink>
    </div>

    <p class="end-tip">— 已经到底啦 —</p>
  </div>
</template>

<style scoped>
.home {
  padding-bottom: 8px;
}

.top-bar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px 12px;
  background: linear-gradient(180deg, #eef0ff 0%, var(--bg-page) 100%);
}

.brand {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  flex-shrink: 0;
}

.search-pill {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 999px;
  background: #fff;
  box-shadow: var(--shadow);
  color: var(--text-secondary);
  font-size: 13px;
  text-align: left;
}

.search-ico {
  width: 18px;
  height: 18px;
  opacity: 0.6;
  flex-shrink: 0;
}

.banner-wrap {
  margin: 0 12px 16px;
  border-radius: 16px;
  overflow: hidden;
  position: relative;
  box-shadow: var(--shadow);
}

.banner-track {
  display: flex;
  width: 100%;
  transition: transform 0.45s cubic-bezier(0.4, 0, 0.2, 1);
}

.banner-card {
  position: relative;
  flex: 0 0 100%;
  aspect-ratio: 800 / 360;
  background: #e2e8f0;
}

.banner-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.banner-text {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 16px 18px;
  background: linear-gradient(transparent, rgba(15, 23, 42, 0.65));
  color: #fff;
}

.banner-text h2 {
  margin: 0 0 4px;
  font-size: 20px;
  font-weight: 700;
}

.banner-text p {
  margin: 0;
  font-size: 13px;
  opacity: 0.95;
}

.dots {
  position: absolute;
  bottom: 10px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  gap: 6px;
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.45);
  padding: 0;
  transition: transform 0.2s, background 0.2s;
}

.dot.on {
  background: #fff;
  transform: scale(1.15);
}

.quick-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px 8px;
  padding: 0 14px 18px;
}

.quick-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--text-primary);
}

.quick-ico {
  width: 48px;
  height: 48px;
  border-radius: 16px;
  background: linear-gradient(145deg, #fff, #eef0ff);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  box-shadow: 0 2px 12px rgba(99, 102, 241, 0.12);
}

.flash {
  margin: 0 12px 18px;
  padding: 14px;
  border-radius: var(--radius);
  background: var(--bg-card);
  box-shadow: var(--shadow);
}

.flash-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.flash-title {
  font-weight: 700;
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.bolt {
  filter: drop-shadow(0 1px 2px rgba(234, 179, 8, 0.4));
}

.flash-more {
  font-size: 13px;
  color: var(--text-secondary);
}

.flash-list {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 4px;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.flash-list::-webkit-scrollbar {
  display: none;
}

.flash-item {
  flex: 0 0 31%;
  min-width: 100px;
  border-radius: 10px;
  overflow: hidden;
  background: var(--bg-page);
  text-decoration: none;
  color: inherit;
  -webkit-tap-highlight-color: transparent;
}

.flash-item img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

.flash-price {
  padding: 8px;
  font-size: 14px;
  font-weight: 700;
  color: var(--danger);
  text-align: center;
}

.section-head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 0 14px 10px;
}

.section-head h3 {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
}

.hint {
  font-size: 12px;
  color: var(--text-secondary);
}

.product-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  padding: 0 12px;
}

.product-card {
  display: block;
  background: var(--bg-card);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: 0 2px 16px rgba(15, 23, 42, 0.06);
  text-decoration: none;
  color: inherit;
  -webkit-tap-highlight-color: transparent;
}

.thumb {
  position: relative;
  aspect-ratio: 1;
  background: #f1f5f9;
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.tag {
  position: absolute;
  top: 8px;
  left: 8px;
  padding: 2px 8px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  background: var(--accent);
  color: #fff;
}

.info {
  padding: 10px 10px 12px;
}

.info h4 {
  margin: 0 0 4px;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.sub {
  margin: 0 0 8px;
  font-size: 12px;
  color: var(--text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.price-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.price {
  font-size: 17px;
  font-weight: 700;
  color: var(--danger);
}

.origin {
  font-size: 12px;
  color: var(--text-secondary);
  text-decoration: line-through;
}

.end-tip {
  text-align: center;
  font-size: 12px;
  color: var(--text-secondary);
  padding: 20px 0 8px;
  margin: 0;
}
</style>
