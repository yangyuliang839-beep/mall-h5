<template>
  <div class="page profile">
    <div class="hero">
      <div class="avatar">用</div>
      <div class="who">
        <div class="name">访客用户</div>
        <div class="id">ID · 88001234</div>
      </div>
      <button type="button" class="settings" aria-label="设置">⚙</button>
    </div>

    <div class="stats">
      <div class="stat">
        <span class="n">0</span>
        <span class="l">优惠券</span>
      </div>
      <div class="stat">
        <span class="n">12</span>
        <span class="l">收藏</span>
      </div>
      <div class="stat">
        <span class="n">3</span>
        <span class="l">足迹</span>
      </div>
    </div>

    <div class="menu">
      <div class="menu-item">
        <span class="ico">📦</span>
        <span>全部订单</span>
        <span class="arrow">›</span>
      </div>
      <div class="menu-item">
        <span class="ico">📍</span>
        <span>收货地址</span>
        <span class="arrow">›</span>
      </div>
      <div class="menu-item">
        <span class="ico">🎧</span>
        <span>客服与帮助</span>
        <span class="arrow">›</span>
      </div>
    </div>

    <p class="ver">Vue 3 · Vite · H5 演示</p>
  </div>
</template>

<style scoped>
.page {
  min-height: 100%;
  background: var(--bg-page);
}

.hero {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 28px 16px 24px;
  background: linear-gradient(145deg, #312e81, #6366f1 55%, #7c3aed);
  color: #fff;
}

.avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 700;
  border: 2px solid rgba(255, 255, 255, 0.35);
}

.who {
  flex: 1;
}

.name {
  font-size: 20px;
  font-weight: 700;
}

.id {
  margin-top: 4px;
  font-size: 13px;
  opacity: 0.85;
}

.settings {
  font-size: 22px;
  opacity: 0.9;
  padding: 8px;
}

.stats {
  display: flex;
  margin: -16px 12px 12px;
  padding: 16px;
  border-radius: var(--radius);
  background: #fff;
  box-shadow: var(--shadow);
  position: relative;
  z-index: 1;
}

.stat {
  flex: 1;
  text-align: center;
}

.stat .n {
  display: block;
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
}

.stat .l {
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 4px;
}

.menu {
  margin: 0 12px;
  border-radius: var(--radius);
  background: #fff;
  overflow: hidden;
  box-shadow: var(--shadow);
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 14px;
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
  font-size: 15px;
}

.menu-item:last-child {
  border-bottom: none;
}

.ico {
  font-size: 18px;
}

.arrow {
  margin-left: auto;
  color: var(--text-secondary);
  font-size: 18px;
}

.ver {
  text-align: center;
  font-size: 12px;
  color: var(--text-secondary);
  padding: 24px;
  margin: 0;
}
</style>
