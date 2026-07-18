<script setup lang="ts">
import { onMounted } from 'vue'
import { session } from './stores/session'

onMounted(() => {
  // TODO: useAuth — liff.init() / LINE QR Login
  // For now, mock user
  session.user = {
    userId: 'U12345',
    displayName: 'Alex',
    pictureUrl: undefined,
    source: 'liff',
  }
})
</script>

<template>
  <div class="min-h-screen bg-background">
    <router-view v-slot="{ Component, route }">
      <Transition
        name="page"
        mode="out-in"
        :duration="300"
      >
        <component :is="Component" :key="route.path" />
      </Transition>
    </router-view>
  </div>
</template>

<style>
.page-enter-active,
.page-leave-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.page-enter-from {
  opacity: 0;
  transform: translateY(12px);
}
.page-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}
</style>
