<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const showContent = ref(false)

onMounted(() => {
  requestAnimationFrame(() => {
    showContent.value = true
  })
})

function startGrading() {
  router.push('/report')
}

function retakePhoto() {
  router.push('/')
}
</script>

<template>
  <div class="min-h-screen bg-background text-on-surface">
    <!-- SideNavBar -->
    <aside class="hidden lg:flex h-screen w-64 fixed left-0 top-0 bg-surface-container-low border-r border-outline-variant/30 flex-col p-md gap-xs z-50">
      <div class="flex items-center gap-sm mb-xl px-xs">
        <div class="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-on-primary">
          <span class="material-symbols-outlined">menu_book</span>
        </div>
        <div>
          <h1 class="font-headline-md text-headline-md font-bold text-primary">英文寫作批改</h1>
          <p class="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold">AI Writing Partner</p>
        </div>
      </div>
      <nav class="flex-1 space-y-xs">
        <a class="flex items-center gap-md px-md py-sm rounded-lg cursor-pointer bg-primary-container text-on-primary-container font-bold transition-all duration-200" @click="router.push('/')">
          <span class="material-symbols-outlined">home</span>
          <span class="font-label-md text-label-md">首頁</span>
        </a>
        <a class="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant cursor-not-allowed opacity-60 transition-all duration-200">
          <span class="material-symbols-outlined">history</span>
          <span class="font-label-md text-label-md">歷史紀錄</span>
        </a>
        <a class="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant cursor-not-allowed opacity-60 transition-all duration-200">
          <span class="material-symbols-outlined">settings</span>
          <span class="font-label-md text-label-md">設定</span>
        </a>
      </nav>
      <div class="mt-auto pt-md border-t border-outline-variant/30">
        <button disabled class="w-full bg-surface-container-highest text-on-surface-variant/50 py-sm rounded-lg font-label-md text-label-md flex items-center justify-center gap-xs cursor-not-allowed">
          <span class="material-symbols-outlined text-[20px]">add</span>
          新草稿
        </button>
      </div>
    </aside>

    <!-- TopNavBar -->
    <header class="sticky top-0 z-40 hidden lg:flex justify-between items-center w-full px-xl py-sm bg-surface shadow-sm border-b border-outline-variant/20" style="margin-left: 0;">
      <div class="flex items-center gap-md flex-1">
        <div class="relative w-full max-w-md">
          <span class="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
          <input class="w-full pl-xl pr-md py-xs bg-surface-container-low border-none rounded-full text-body-md focus:ring-2 focus:ring-primary/20 text-on-surface placeholder:text-outline/60" placeholder="搜尋您的草稿..." disabled />
        </div>
      </div>
      <div class="flex items-center gap-lg">
        <div class="flex items-center gap-md">
          <button class="p-xs text-on-surface-variant rounded-full cursor-not-allowed opacity-60">
            <span class="material-symbols-outlined">notifications</span>
          </button>
          <button class="p-xs text-on-surface-variant rounded-full cursor-not-allowed opacity-60">
            <span class="material-symbols-outlined">help</span>
          </button>
        </div>
        <div class="h-8 w-[1px] bg-outline-variant"></div>
        <div class="flex items-center gap-md">
          <button class="px-md py-xs text-on-surface-variant/50 font-label-md text-label-md rounded-lg cursor-not-allowed">Upgrade</button>
          <div class="w-10 h-10 rounded-full overflow-hidden border-2 border-surface-container-high">
            <img class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlFffxqe1D7BmtZcD3oge2L_9HPUp4nWmw981R1oHo678Nsyd3brFACd25f74aUQ94igKh2tWULUblroGVZOr0t83U9RarCIW-avr5goWklA64r6yEabk5sSQwDPL3LFRhPcysXDUWI3T-omLIaTSsfbEelB5Ll7Ds26fyJmd3Aq-hIGrKag0vQGoGUJJ7NqYn1dirU_iUgGXur_8vPom1QSy6kosX-RV884pJ-spAAHhOdbm_nVJXyRmDmlMsJSYEaidvyWgX87Q" alt="User" />
          </div>
        </div>
      </div>
    </header>

    <!-- Mobile header -->
    <header class="lg:hidden sticky top-0 z-40 bg-surface/80 backdrop-blur-md border-b border-outline-variant/20 px-5 h-14 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <button class="p-1 -ml-1 text-on-surface-variant rounded-lg" @click="router.push('/')">
          <span class="material-symbols-outlined">arrow_back</span>
        </button>
        <div class="font-headline-md text-headline-md font-bold text-primary">英文寫作批改</div>
      </div>
      <div class="w-7 h-7 rounded-full bg-surface-container-highest flex items-center justify-center overflow-hidden border border-outline-variant">
        <img class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlFffxqe1D7BmtZcD3oge2L_9HPUp4nWmw981R1oHo678Nsyd3brFACd25f74aUQ94igKh2tWULUblroGVZOr0t83U9RarCIW-avr5goWklA64r6yEabk5sSQwDPL3LFRhPcysXDUWI3T-omLIaTSsfbEelB5Ll7Ds26fyJmd3Aq-hIGrKag0vQGoGUJJ7NqYn1dirU_iUgGXur_8vPom1QSy6kosX-RV884pJ-spAAHhOdbm_nVJXyRmDmlMsJSYEaidvyWgX87Q" alt="User" />
      </div>
    </header>

    <!-- Main Content -->
    <main
      class="lg:ml-64 p-5 lg:p-xl max-w-7xl mx-auto"
      :class="showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
      style="transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);"
    >
      <!-- Header Section -->
      <div class="mb-xl">
        <h2 class="font-headline-lg text-headline-lg text-on-surface mb-xs">編輯與確認</h2>
        <p class="text-body-lg font-body-lg text-on-surface-variant">請查看下方辨識出的文字，並在評分前進行必要的修正。</p>
      </div>

      <div class="grid grid-cols-12 gap-xl">
        <!-- Left Column: Image Preview -->
        <div class="col-span-12 lg:col-span-4 space-y-lg">
          <div class="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden shadow-sm">
            <div class="p-md border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
              <div class="flex items-center gap-xs">
                <span class="material-symbols-outlined text-primary">image</span>
                <span class="font-label-md text-label-md">原始影像</span>
              </div>
              <a class="text-primary font-label-sm text-label-sm hover:underline cursor-pointer">查看全圖</a>
            </div>
            <div class="aspect-[3/4] relative group">
              <img class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjrdZfvdiorsvFHZjqjq6EoWbW9flRgf8GNEKiG7-ZzTUI0hPhPltW9UuQYHRV-XhZJWVWO8DmAuySzt_G5mF5JHL2j_gsvFfy6TyweT0wwuPc0HHcOySCupdr_xbRF3q4FboLI-zTOdb9z0XdSBit0tZR3O4zT_srEijXAmSP3y6GuYAuh_F9wZ0ZB83g0R3w2Sd25VM5b6AwN8wq0uATtFE7mCwxF0lwbrqvqQ1LHOlQRMpmcUg_lyakItjPuhBf-38saFGb7ls" alt="Essay Capture" />
              <div class="absolute inset-0 bg-on-background/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button class="bg-surface/90 backdrop-blur px-md py-xs rounded-full flex items-center gap-xs font-label-md text-label-md shadow-lg">
                  <span class="material-symbols-outlined text-[18px]">zoom_in</span>
                  點擊放大
                </button>
              </div>
            </div>
            <div class="p-md">
              <p class="font-label-md text-label-md text-on-surface truncate">Essay_Capture_01.jpg</p>
              <p class="font-label-sm text-label-sm text-on-surface-variant mt-1">於今日 10:45 AM 拍攝</p>
            </div>
          </div>
          <div class="p-lg bg-primary-fixed text-on-primary-fixed rounded-xl flex gap-md items-start">
            <span class="material-symbols-outlined mt-1">info</span>
            <div>
              <p class="font-label-md text-label-md font-bold mb-1">小提示</p>
              <p class="font-label-sm text-label-sm leading-relaxed">手動修正上方的任何拼寫錯誤或辨識錯誤，這將有助於 AI 提供更精確的評分與建議。</p>
            </div>
          </div>
        </div>

        <!-- Right Column: OCR Editor -->
        <div class="col-span-12 lg:col-span-8">
          <div class="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm flex flex-col h-full transition-all duration-300">
            <div class="p-md border-b border-outline-variant flex justify-between items-center">
              <div class="flex items-center gap-sm">
                <div class="flex items-center gap-xs px-md py-xs bg-secondary-container text-on-secondary-container rounded-full">
                  <span class="material-symbols-outlined text-[18px]">edit_note</span>
                  <span class="font-label-sm text-label-sm">辨識文字內容</span>
                </div>
              </div>
              <div class="flex items-center gap-md">
                <div class="flex items-center gap-xs text-on-surface-variant">
                  <span class="material-symbols-outlined text-[18px]">spellcheck</span>
                  <span class="font-label-sm text-label-sm">已自動校正</span>
                </div>
                <div class="h-4 w-[1px] bg-outline-variant"></div>
                <span class="font-label-sm text-label-sm text-on-surface-variant">342 字</span>
              </div>
            </div>
            <div class="relative flex-1 p-xl">
              <textarea class="w-full h-[500px] border-none p-0 focus:ring-0 bg-transparent font-body-lg text-body-lg leading-loose text-on-surface resize-none custom-scrollbar" placeholder="在這裡開始輸入...">The importance of education can not be understated. In today's society, students face many challanges when it comes to balancing study and work. Many young people find it difficult to manage their time effectively, leading to stress and exhaustion. However, education remains the key to unlocking future opportunities and achieving professional success. It is essential for governments to invest more in schools and universities to ensure everyone has access to quality learning environments. Furthermore, teachers should be encouraged to use modern technology in their classrooms to engage students more effectively.</textarea>
              <div class="absolute bottom-md right-md flex gap-sm">
                <button class="p-sm bg-surface-container-high hover:bg-surface-variant text-on-surface-variant rounded-full shadow-sm transition-all">
                  <span class="material-symbols-outlined">undo</span>
                </button>
                <button class="p-sm bg-surface-container-high hover:bg-surface-variant text-on-surface-variant rounded-full shadow-sm transition-all">
                  <span class="material-symbols-outlined">redo</span>
                </button>
              </div>
            </div>
            <div class="p-lg bg-surface-container-low border-t border-outline-variant flex items-center justify-between">
              <div class="flex items-center gap-xs text-on-surface-variant">
                <span class="material-symbols-outlined text-[20px]">sync</span>
                <span class="text-label-sm font-label-sm italic">所有更改已自動儲存於雲端</span>
              </div>
              <button class="group px-xl py-sm bg-primary text-on-primary rounded-lg font-label-md text-label-md flex items-center gap-md hover:shadow-lg hover:shadow-primary/30 transition-all active:scale-95 h-[56px] min-w-[200px]" @click="startGrading">
                <span>開始批改</span>
                <span class="material-symbols-outlined transition-transform group-hover:rotate-12">auto_fix_high</span>
              </button>
            </div>
          </div>
          <!-- Secondary Actions -->
          <div class="mt-lg flex justify-end gap-md">
            <button class="px-lg py-md border border-outline text-on-surface-variant font-label-md text-label-md rounded-lg hover:bg-surface-container-high transition-colors" @click="retakePhoto">
              重新上傳
            </button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #c2c6d6;
  border-radius: 10px;
}
</style>
