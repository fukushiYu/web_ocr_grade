<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { session } from '../stores/session'

const router = useRouter()
const showContent = ref(false)

onMounted(() => {
  requestAnimationFrame(() => {
    showContent.value = true
  })
})

function startCapture() {
  router.push('/upload')
}
</script>

<template>
  <div class="min-h-screen bg-background text-on-surface">
    <!-- SideNavBar -->
    <aside class="hidden lg:flex h-screen w-64 fixed left-0 top-0 bg-surface-container-low flex-col p-md gap-xs z-50 border-r border-outline-variant/30">
      <div class="flex items-center gap-sm mb-lg px-xs">
        <div class="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-on-primary">
          <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">auto_stories</span>
        </div>
        <div>
          <h1 class="font-headline-md text-headline-md font-bold text-primary">英文寫作批改</h1>
          <p class="text-[10px] uppercase tracking-wider text-outline font-medium">AI Writing Partner</p>
        </div>
      </div>
      <nav class="flex-grow space-y-1">
        <a class="flex items-center gap-md p-md bg-primary-container text-on-primary-container rounded-lg font-bold transition-all duration-200 ease-in-out">
          <span class="material-symbols-outlined">home</span>
          <span class="font-label-md text-label-md">首頁</span>
        </a>
        <a class="flex items-center gap-md p-md text-on-surface-variant rounded-lg cursor-not-allowed opacity-60">
          <span class="material-symbols-outlined">history</span>
          <span class="font-label-md text-label-md">歷史紀錄</span>
        </a>
        <a class="flex items-center gap-md p-md text-on-surface-variant rounded-lg cursor-not-allowed opacity-60">
          <span class="material-symbols-outlined">settings</span>
          <span class="font-label-md text-label-md">設定</span>
        </a>
      </nav>
      <button disabled class="mt-auto w-full py-md bg-surface-container-highest text-on-surface-variant/50 rounded-xl font-bold flex items-center justify-center gap-xs cursor-not-allowed">
        <span class="material-symbols-outlined">add</span>
        <span>新草稿</span>
      </button>
    </aside>

    <!-- Main Content Wrapper -->
    <main class="lg:ml-64 min-h-screen flex flex-col">
      <!-- TopNavBar -->
      <header class="sticky top-0 z-40 hidden lg:flex justify-between items-center w-full px-lg py-sm bg-surface shadow-sm h-16 border-b border-outline-variant/20">
        <div class="flex items-center gap-lg flex-1">
          <div class="relative w-full max-w-md">
            <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
            <input
              class="w-full pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-full text-sm focus:ring-2 focus:ring-primary/20 text-on-surface placeholder:text-outline/60"
              placeholder="搜尋你的草稿..."
              disabled
            />
          </div>
        </div>
        <div class="flex items-center gap-md">
          <button class="p-2 text-on-surface-variant rounded-full cursor-not-allowed opacity-60">
            <span class="material-symbols-outlined">notifications</span>
          </button>
          <button class="p-2 text-on-surface-variant rounded-full cursor-not-allowed opacity-60">
            <span class="material-symbols-outlined">help</span>
          </button>
          <div class="h-8 w-[1px] bg-outline-variant mx-xs"></div>
          <button class="px-md py-2 text-on-surface-variant/50 font-bold rounded-lg cursor-not-allowed">Upgrade</button>
          <div class="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center overflow-hidden border border-outline-variant">
            <img
              class="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlFffxqe1D7BmtZcD3oge2L_9HPUp4nWmw981R1oHo678Nsyd3brFACd25f74aUQ94igKh2tWULUblroGVZOr0t83U9RarCIW-avr5goWklA64r6yEabk5sSQwDPL3LFRhPcysXDUWI3T-omLIaTSsfbEelB5Ll7Ds26fyJmd3Aq-hIGrKag0vQGoGUJJ7NqYn1dirU_iUgGXur_8vPom1QSy6kosX-RV884pJ-spAAHhOdbm_nVJXyRmDmlMsJSYEaidvyWgX87Q"
              alt="User Profile"
            />
          </div>
        </div>
      </header>

      <!-- Mobile header -->
      <header class="lg:hidden sticky top-0 z-40 bg-surface/80 backdrop-blur-md border-b border-outline-variant/20 px-5 h-14 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-on-primary">
            <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">auto_stories</span>
          </div>
          <div class="font-headline-md text-headline-md font-bold text-primary">英文寫作批改</div>
        </div>
        <div class="flex items-center gap-2">
          <button class="p-2 text-on-surface-variant rounded-full">
            <span class="material-symbols-outlined">notifications</span>
          </button>
          <div class="w-7 h-7 rounded-full bg-surface-container-highest flex items-center justify-center overflow-hidden border border-outline-variant">
            <img
              class="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlFffxqe1D7BmtZcD3oge2L_9HPUp4nWmw981R1oHo678Nsyd3brFACd25f74aUQ94igKh2tWULUblroGVZOr0t83U9RarCIW-avr5goWklA64r6yEabk5sSQwDPL3LFRhPcysXDUWI3T-omLIaTSsfbEelB5Ll7Ds26fyJmd3Aq-hIGrKag0vQGoGUJJ7NqYn1dirU_iUgGXur_8vPom1QSy6kosX-RV884pJ-spAAHhOdbm_nVJXyRmDmlMsJSYEaidvyWgX87Q"
              alt="User Profile"
            />
          </div>
        </div>
      </header>

      <!-- Canvas Area -->
      <section
        class="flex-grow p-5 lg:p-xl hero-gradient overflow-y-auto"
        :class="showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
        style="transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);"
      >
        <div class="max-w-6xl mx-auto grid grid-cols-12 gap-xl items-center">
          <!-- Left Content: Welcome Message -->
          <div class="col-span-12 lg:col-span-5 space-y-lg">
            <div class="space-y-xs">
              <span
                class="inline-flex px-3 py-1 bg-primary/10 text-primary rounded-full text-[12px] font-bold tracking-wider"
                :class="showContent ? 'opacity-100' : 'opacity-0'"
                style="transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s;"
              >
                WELCOME BACK
              </span>
              <h2
                class="font-headline-lg text-headline-lg text-on-surface"
                :class="showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
                style="transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.3s;"
              >
                {{ session.user?.displayName ?? '蔻蔻' }}，你好！
              </h2>
              <p
                class="font-body-lg text-body-lg text-on-surface-variant leading-relaxed"
                :class="showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
                style="transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.4s;"
              >
                準備好提升你的英文寫作了嗎？<br/>拍張作文的照片即可開始。
              </p>
            </div>

            <div
              class="flex flex-col gap-md pt-md"
              :class="showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
              style="transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.5s;"
            >
              <button
                class="h-14 w-full md:w-auto px-xl bg-primary text-on-primary rounded-lg font-bold flex items-center justify-center gap-md shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all duration-300"
                @click="startCapture"
              >
                <span class="material-symbols-outlined text-[28px]" style="font-variation-settings: 'FILL' 1;">photo_camera</span>
                <span class="text-lg">拍照開始批改</span>
              </button>
              <div class="flex items-center gap-xs text-outline">
                <span class="material-symbols-outlined text-sm">verified_user</span>
                <span class="text-sm">由高級語言學 AI 提供技術支援</span>
              </div>
            </div>

            <!-- Quick Stats Bento-lite -->
            <div
              class="grid grid-cols-2 gap-md"
              :class="showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
              style="transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.6s;"
            >
              <div class="p-lg bg-surface border border-outline-variant/30 rounded-xl shadow-sm">
                <p class="text-outline text-xs mb-1 font-medium">本週分析</p>
                <p class="text-2xl font-bold text-primary">—</p>
              </div>
              <div class="p-lg bg-surface border border-outline-variant/30 rounded-xl shadow-sm">
                <p class="text-outline text-xs mb-1 font-medium">平均得分</p>
                <p class="text-2xl font-bold text-secondary">—</p>
              </div>
            </div>
          </div>

          <!-- Right Content: Hero Image / Interactive Card -->
          <div class="col-span-12 lg:col-span-7 relative">
            <!-- Decorative back elements -->
            <div class="absolute -top-12 -right-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
            <div class="absolute -bottom-8 -left-8 w-48 h-48 bg-secondary/5 rounded-full blur-2xl"></div>

            <div
              class="relative rounded-2xl overflow-hidden shadow-2xl border border-white/50 aspect-[4/3] group"
              :class="showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
              style="transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s;"
            >
              <img
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLjYXnD6rUX0gZfGsBsAIqyAbS-vQUU2-4nxFC4wYnXc7_YPmjET5UKjsO1S_M7FcD3dRlWFg0pSccQ6nRSiWRS8Kn7EaDVdSqBa5-68SA3D553XeOQIe0SNz4cTZ_SabprA3HeabYbc9Ilr9zfLR4FNv_nzYZNNK9NG00zQ6breva2rk4PSJymPyX3y6ZDKKFkYkMoVMxv2fcZldUSX66o6q6ljxwOdEaJWj0vFKrI6B_TkwTeatwBY0ED7twrHR31iZpQ98QQbg"
                alt="LexisAssist Hero"
              />
              <!-- Floating Feedback Overlay -->
              <div class="absolute bottom-6 left-6 right-6 glass-card p-lg rounded-xl shadow-xl flex items-center justify-between">
                <div class="flex items-center gap-md">
                  <div class="w-12 h-12 rounded-full border-4 border-primary/20 flex items-center justify-center">
                    <span class="text-primary font-bold">A+</span>
                  </div>
                  <div>
                    <p class="font-bold text-on-surface">文法優化建議</p>
                    <p class="text-xs text-on-surface-variant">我們發現了 3 個可以改進的語句結構</p>
                  </div>
                </div>
                <span class="material-symbols-outlined text-primary">auto_fix_high</span>
              </div>
            </div>

            <!-- Floating Widget -->
            <div
              class="absolute -top-6 -left-6 p-md bg-white rounded-lg shadow-lg border border-outline-variant/20 flex items-center gap-sm"
              :class="showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
              style="transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.7s;"
            >
              <span class="material-symbols-outlined text-on-secondary-fixed-variant bg-secondary-container p-2 rounded-lg">spellcheck</span>
              <div>
                <p class="text-[10px] text-outline uppercase font-bold tracking-tighter">Real-time Grammar</p>
                <p class="text-sm font-bold text-on-surface">逐句修正</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Section: Features Grid -->
        <div
          class="max-w-6xl mx-auto mt-xl pt-xl border-t border-outline-variant/30"
          :class="showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
          style="transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.8s;"
        >
          <div class="grid grid-cols-1 md:grid-cols-3 gap-lg">
            <div class="flex gap-md">
              <div class="w-12 h-12 shrink-0 rounded-full bg-surface-container flex items-center justify-center text-primary">
                <span class="material-symbols-outlined">scan</span>
              </div>
              <div>
                <h4 class="font-bold text-on-surface">精準識別</h4>
                <p class="text-sm text-on-surface-variant">業界領先的 OCR 技術，即使是手寫筆跡也能精確捕捉。</p>
              </div>
            </div>
            <div class="flex gap-md">
              <div class="w-12 h-12 shrink-0 rounded-full bg-surface-container flex items-center justify-center text-primary">
                <span class="material-symbols-outlined">psychology</span>
              </div>
              <div>
                <h4 class="font-bold text-on-surface">深度分析</h4>
                <p class="text-sm text-on-surface-variant">不僅是糾錯，更提供語境分析與進階詞彙建議。</p>
              </div>
            </div>
            <div class="flex gap-md">
              <div class="w-12 h-12 shrink-0 rounded-full bg-surface-container flex items-center justify-center text-primary">
                <span class="material-symbols-outlined">trending_up</span>
              </div>
              <div>
                <h4 class="font-bold text-on-surface">進度追蹤</h4>
                <p class="text-sm text-on-surface-variant">透過數據圖表可視化你的寫作成長曲線。</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.glass-card {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}
.hero-gradient {
  background: radial-gradient(circle at top right, rgba(33, 112, 228, 0.05), transparent);
}
</style>
