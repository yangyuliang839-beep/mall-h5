<script setup lang="ts">
import { computed, ref } from 'vue'
import { products } from '../data/products'

const items = ref(
  products.slice(0, 2).map((p) => ({
    ...p,
    qty: 1,
    checked: true,
  })),
)

const total = computed(() =>
  items.value.filter((i) => i.checked).reduce((s, i) => s + i.price * i.qty, 0),
)

const count = computed(() => items.value.filter((i) => i.checked).reduce((s, i) => s + i.qty, 0))

function toggle(i: number) {
  items.value[i].checked = !items.value[i].checked
}

function step(i: number, delta: number) {
  const n = items.value[i].qty + delta
  if (n < 1) return
  items.value[i].qty = n
}
</script>

<template>
  <div class="page cart">
    <header class="page-head">购物车 <span class="sub">({{ items.length }} 件商品)</span></header>
    <div v-if="items.length" class="list">
      <div v-for="(it, i) in items" :key="it.id" class="row">
        <button type="button" class="chk" :class="{ on: it.checked }" aria-label="选中" @click="toggle(i)" />
        <img :src="it.image" :alt="it.title" width="88" height="88" />
        <div class="detail">
          <h4>{{ it.title }}</h4>
          <p class="subt">{{ it.subtitle }}</p>
          <div class="bottom">
            <span class="price">¥{{ it.price }}</span>
            <div class="stepper">
              <button type="button" @click="step(i, -1)">−</button>
              <span>{{ it.qty }}</span>
              <button type="button" @click="step(i, 1)">+</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="empty">购物车是空的，去首页逛逛吧</div>

    <footer class="bar">
      <div class="sum">
        合计 <strong>¥{{ total }}</strong>
        <span class="c">已选 {{ count }} 件</span>
      </div>
      <button type="button" class="checkout" :disabled="count === 0">结算</button>
    </footer>
  </div>
</template>

<style scoped>
.page {
  min-height: 100%;
  padding-bottom: 72px;
}

.page-head {
  padding: 14px 16px;
  font-size: 18px;
  font-weight: 700;
  background: #fff;
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
}

.page-head .sub {
  font-size: 13px;
  font-weight: 400;
  color: var(--text-secondary);
}

.list {
  padding: 12px;
}

.row {
  display: flex;
  gap: 10px;
  padding: 12px;
  margin-bottom: 10px;
  background: #fff;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.chk {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 2px solid #cbd5e1;
  align-self: center;
  flex-shrink: 0;
}

.chk.on {
  border-color: var(--accent);
  background: var(--accent);
  box-shadow: inset 0 0 0 3px #fff;
}

.row img {
  width: 88px;
  height: 88px;
  border-radius: 10px;
  object-fit: cover;
  flex-shrink: 0;
}

.detail {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.detail h4 {
  margin: 0 0 4px;
  font-size: 15px;
  font-weight: 600;
}

.subt {
  margin: 0 0 auto;
  font-size: 12px;
  color: var(--text-secondary);
}

.bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
}

.price {
  font-size: 17px;
  font-weight: 700;
  color: var(--danger);
}

.stepper {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--bg-page);
  border-radius: 8px;
  padding: 4px 8px;
}

.stepper button {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: #fff;
  font-size: 18px;
  line-height: 1;
  color: var(--text-primary);
  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.08);
}

.stepper span {
  min-width: 24px;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
}

.empty {
  padding: 48px 24px;
  text-align: center;
  color: var(--text-secondary);
  font-size: 14px;
}

.bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: calc(56px + var(--safe-bottom));
  z-index: 40;
  max-width: 480px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  padding-bottom: calc(10px + var(--safe-bottom));
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(8px);
  border-top: 1px solid rgba(15, 23, 42, 0.06);
}

.sum {
  font-size: 14px;
}

.sum strong {
  font-size: 20px;
  color: var(--danger);
}

.c {
  display: block;
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 2px;
}

.checkout {
  padding: 12px 28px;
  border-radius: 999px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: #fff;
  font-weight: 600;
  font-size: 15px;
}

.checkout:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
</style>
