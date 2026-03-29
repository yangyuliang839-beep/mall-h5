<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const tabs = [
  { name: 'home' as const, path: '/', label: '首页', icon: 'home' },
  { name: 'category' as const, path: '/category', label: '分类', icon: 'grid' },
  { name: 'cart' as const, path: '/cart', label: '购物车', icon: 'cart' },
  { name: 'profile' as const, path: '/profile', label: '我的', icon: 'user' },
]

const activeTab = computed(() => (route.meta.tab as string) || 'home')
const showTabBar = computed(() => !route.meta.hideTab)

function go(path: string) {
  if (route.path !== path) router.push(path)
}
</script>

<template>
  <div class="app-shell" :class="{ 'no-tab': !showTabBar }">
    <main class="app-main">
      <RouterView />
    </main>
    <nav v-if="showTabBar" class="tab-bar" aria-label="主导航">
      <button
        v-for="t in tabs"
        :key="t.name"
        type="button"
        class="tab"
        :class="{ active: activeTab === t.name }"
        @click="go(t.path)"
      >
        <span class="tab-icon" aria-hidden="true">
          <svg v-if="t.icon === 'home'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z" />
          </svg>
          <svg v-else-if="t.icon === 'grid'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
          </svg>
          <svg v-else-if="t.icon === 'cart'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="9" cy="20" r="1.5" fill="currentColor" stroke="none" />
            <circle cx="18" cy="20" r="1.5" fill="currentColor" stroke="none" />
            <path d="M3 4h2l1 12h12l2-9H7" />
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c1.5-4 6-6 8-6s6.5 2 8 6" />
          </svg>
        </span>
        <span class="tab-label">{{ t.label }}</span>
      </button>
    </nav>
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  padding-bottom: calc(56px + var(--safe-bottom));
}

.app-shell.no-tab {
  padding-bottom: 0;
}

.app-main {
  flex: 1;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
}

.tab-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 50;
  display: flex;
  justify-content: space-around;
  align-items: stretch;
  height: calc(56px + var(--safe-bottom));
  padding: 0 8px var(--safe-bottom);
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  border-top: 1px solid rgba(15, 23, 42, 0.06);
  max-width: 480px;
  margin: 0 auto;
}

.tab {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  color: var(--text-secondary);
  padding: 6px 4px;
  transition: color 0.2s;
}

.tab.active {
  color: var(--accent);
}

.tab-icon {
  width: 24px;
  height: 24px;
}

.tab-icon svg {
  width: 100%;
  height: 100%;
}

.tab-label {
  font-size: 11px;
  font-weight: 500;
}
</style>
