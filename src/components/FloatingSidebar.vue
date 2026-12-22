<script setup>
import { Briefcase, FolderKanban, GraduationCap, User } from '@lucide/vue'

const props = defineProps({
  activeSection: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['navigate'])

const navItems = [
  { id: 'summary', label: 'Summary', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'education', label: 'Education', icon: GraduationCap }
]

function handleClick(id) {
  emit('navigate', id)
}
</script>

<template>
  <aside class="floating-sidebar" aria-label="Section navigation">
    <nav class="sidebar-dock">
      <button
        v-for="item in navItems"
        :key="item.id"
        :id="`nav-btn-${item.id}`"
        type="button"
        class="sidebar-btn"
        :class="{ 'is-active': props.activeSection === item.id }"
        :aria-label="`Jump to ${item.label}`"
        :aria-current="props.activeSection === item.id ? 'location' : undefined"
        @click="handleClick(item.id)"
      >
        <component :is="item.icon" :size="17" :stroke-width="1.75" class="sidebar-icon" />
        <span class="sidebar-tooltip" role="tooltip">
          {{ item.label }}
        </span>
      </button>
    </nav>
  </aside>
</template>

<style scoped>
.floating-sidebar {
  position: fixed;
  right: 24px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 40;
}

.sidebar-dock {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding: 0.35rem;
  border-radius: var(--radius-md);
  background: var(--bg-glass);
  border: 1px solid var(--border-medium);
  box-shadow: var(--shadow-sidebar);
}

.sidebar-btn {
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: var(--radius-sm);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  transition:
    color 0.18s ease,
    background-color 0.18s ease,
    transform 0.12s var(--ease-out);
}

.sidebar-btn:active {
  transform: scale(0.95);
}

.sidebar-btn:hover {
  color: var(--text-primary);
  background-color: var(--bg-elevated);
}

.sidebar-btn.is-active {
  color: var(--text-primary);
  background-color: var(--bg-hover);
}

.sidebar-btn.is-active::after {
  content: '';
  position: absolute;
  right: -6px;
  top: 50%;
  transform: translateY(-50%);
  width: 2px;
  height: 16px;
  border-radius: var(--radius-pill);
  background-color: var(--accent);
}

/* Minimal tooltip appearing to the left of the dock */
.sidebar-tooltip {
  position: absolute;
  right: calc(100% + 12px);
  top: 50%;
  transform: translateY(-50%) translateX(4px);
  padding: 0.32rem 0.62rem;
  border-radius: var(--radius-sm);
  background-color: var(--bg-elevated);
  border: 1px solid var(--border-medium);
  font-size: 0.76rem;
  font-weight: 500;
  color: var(--text-primary);
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition:
    opacity 0.15s ease,
    transform 0.18s var(--ease-out);
}

.sidebar-btn:hover .sidebar-tooltip,
.sidebar-btn:focus-visible .sidebar-tooltip {
  opacity: 1;
  transform: translateY(-50%) translateX(0);
}

/* Mobile bottom dock */
@media (max-width: 768px) {
  .floating-sidebar {
    right: 50%;
    top: auto;
    bottom: 16px;
    transform: translateX(50%);
  }

  .sidebar-dock {
    flex-direction: row;
    padding: 0.35rem 0.45rem;
    gap: 0.35rem;
  }

  .sidebar-btn {
    width: 44px;
    height: 44px;
  }

  .sidebar-btn.is-active::after {
    right: 50%;
    top: auto;
    bottom: -5px;
    transform: translateX(50%);
    width: 16px;
    height: 2px;
  }

  .sidebar-tooltip {
    right: 50%;
    top: auto;
    bottom: calc(100% + 10px);
    transform: translateX(50%) translateY(4px);
  }

  .sidebar-btn:hover .sidebar-tooltip,
  .sidebar-btn:focus-visible .sidebar-tooltip {
    transform: translateX(50%) translateY(0);
  }
}
</style>
