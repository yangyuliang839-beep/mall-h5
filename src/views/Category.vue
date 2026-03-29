<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { products } from '../data/products'

const active = ref('数码')

const groups = [
  { name: '推荐', ids: [] as string[] },
  { name: '数码', ids: ['p1', 'p3', 'p5'] },
  { name: '生活', ids: ['p2', 'p4', 'p6'] },
  { name: '服饰', ids: [] },
]

const list = computed(() => {
  const g = groups.find((x) => x.name === active.value)
  if (!g || g.ids.length === 0) return products
  return products.filter((p) => g.ids.includes(p.id))
})
</script>

<template>
  <div class="page category">
    <header class="page-head">分类</header>
    <div class="layout">
      <aside class="side">
        <button
          v-for="g in groups"
          :key="g.name"
          type="button"
          class="side-item"
          :class="{ on: active === g.name }"
          @click="active = g.name"
        >
          {{ g.name }}
        </button>
      </aside>
      <div class="main">
        <p class="tip">当前：{{ active }}</p>
        <div class="grid">
          <RouterLink
            v-for="p in list"
            :key="p.id"
            :to="{ name: 'product', params: { id: p.id } }"
            class="card"
          >
            <img :src="p.image" :alt="p.title" loading="lazy" width="200" height="200" />
            <div class="meta">
              <span class="t">{{ p.title }}</span>
              <span class="p">¥{{ p.price }}</span>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  min-height: 100%;
  background: var(--bg-page);
}

.page-head {
  padding: 14px 16px;
  font-size: 18px;
  font-weight: 700;
  background: #fff;
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
}

.layout {
  display: flex;
  min-height: calc(100dvh - 120px);
}

.side {
  width: 88px;
  flex-shrink: 0;
  background: #f1f5f9;
  padding: 8px 0;
}

.side-item {
  width: 100%;
  padding: 14px 8px;
  font-size: 13px;
  color: var(--text-secondary);
  text-align: center;
  border-left: 3px solid transparent;
}

.side-item.on {
  background: #fff;
  color: var(--accent);
  font-weight: 600;
  border-left-color: var(--accent);
}

.main {
  flex: 1;
  padding: 12px;
  background: #fff;
}

.tip {
  margin: 0 0 10px;
  font-size: 12px;
  color: var(--text-secondary);
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.card {
  display: block;
  border-radius: 10px;
  overflow: hidden;
  background: var(--bg-page);
  text-decoration: none;
  color: inherit;
  -webkit-tap-highlight-color: transparent;
}

.card img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

.meta {
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.meta .t {
  font-size: 13px;
  font-weight: 500;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.meta .p {
  font-size: 15px;
  font-weight: 700;
  color: var(--danger);
}
</style>
