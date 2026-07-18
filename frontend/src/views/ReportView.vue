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

function newAttempt() {
  session.reset()
  router.push('/')
}
</script>

<template>
  <div class="min-h-screen bg-background text-on-surface">
    <!-- SideNavBar -->
    <aside class="hidden lg:flex h-screen w-64 fixed left-0 top-0 bg-surface-container-low border-r border-outline-variant/30 flex-col p-md gap-sm z-50">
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
        <a class="flex items-center gap-md px-md py-sm rounded-lg cursor-pointer text-on-surface-variant hover:bg-surface-container-high transition-all duration-200" @click="router.push('/')">
          <span class="material-symbols-outlined">home</span>
          <span class="font-label-md text-label-md">首頁</span>
        </a>
        <a class="flex items-center gap-md px-md py-sm rounded-lg bg-primary-container text-on-primary-container font-bold cursor-pointer transition-all duration-200" @click="router.push('/report')">
          <span class="material-symbols-outlined fill">history</span>
          <span class="font-label-md text-label-md">最新批改</span>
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
    <header class="sticky top-0 z-40 hidden lg:flex justify-between items-center w-full px-xl py-sm bg-surface shadow-sm border-b border-outline-variant/20">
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
        <button class="p-1 -ml-1 text-on-surface-variant rounded-lg" @click="router.push('/upload')">
          <span class="material-symbols-outlined">arrow_back</span>
        </button>
        <div class="font-headline-md text-headline-md font-bold text-primary">批改報告</div>
      </div>
      <div class="w-7 h-7 rounded-full bg-surface-container-highest flex items-center justify-center overflow-hidden border border-outline-variant">
        <img class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlFffxqe1D7BmtZcD3oge2L_9HPUp4nWmw981R1oHo678Nsyd3brFACd25f74aUQ94igKh2tWULUblroGVZOr0t83U9RarCIW-avr5goWklA64r6yEabk5sSQwDPL3LFRhPcysXDUWI3T-omLIaTSsfbEelB5Ll7Ds26fyJmd3Aq-hIGrKag0vQGoGUJJ7NqYn1dirU_iUgGXur_8vPom1QSy6kosX-RV884pJ-spAAHhOdbm_nVJXyRmDmlMsJSYEaidvyWgX87Q" alt="User" />
      </div>
    </header>

    <!-- Main Content Canvas -->
    <main
      class="lg:ml-64 min-h-screen p-5 lg:p-xl max-w-[1400px] mx-auto"
      :class="showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
      style="transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);"
    >
      <!-- Top Header -->
      <header class="flex justify-between items-end mb-xl">
        <div>
          <nav class="flex gap-md text-label-sm font-label-sm text-outline mb-xs">
            <span>報告</span>
            <span>/</span>
            <span class="text-primary font-bold">批改 #4829</span>
          </nav>
          <h1 class="font-headline-lg text-headline-lg text-on-background">批改報告</h1>
        </div>
        <button class="flex items-center gap-xs bg-primary text-on-primary px-lg h-[56px] font-label-md text-label-md rounded-lg shadow-sm hover:shadow-lg transition-all active:scale-[0.98]" @click="newAttempt">
          <span class="material-symbols-outlined">add</span>
          再批改一篇
        </button>
      </header>

      <!-- Bento Grid Overview -->
      <div class="grid grid-cols-12 gap-lg mb-xl">
        <!-- Left: Overall Score -->
        <div class="col-span-12 lg:col-span-3 bg-surface-container-lowest p-lg rounded-xl shadow-sm flex flex-col items-center justify-center border border-outline-variant/30">
          <h3 class="font-label-md text-label-md text-outline uppercase tracking-widest mb-md">總體評分</h3>
          <div class="relative w-40 h-40 flex items-center justify-center mb-md">
            <svg class="w-full h-full -rotate-90" viewBox="0 0 160 160">
              <circle class="text-surface-container-highest" cx="80" cy="80" fill="transparent" r="70" stroke="currentColor" stroke-width="12"></circle>
              <circle class="text-primary" cx="80" cy="80" fill="transparent" r="70" stroke="currentColor" stroke-dasharray="440" stroke-dashoffset="66" stroke-linecap="round" stroke-width="12"></circle>
            </svg>
            <div class="absolute inset-0 flex flex-col items-center justify-center">
              <span class="text-[40px] font-extrabold text-primary leading-none">85</span>
              <span class="text-label-sm font-label-sm text-outline">/100</span>
            </div>
          </div>
          <div class="text-center">
            <span class="inline-block px-md py-xs bg-secondary-container text-on-secondary-container rounded-full text-label-sm font-bold uppercase tracking-widest mb-xs">中高級 (Intermediate High)</span>
            <p class="text-body-md font-body-md text-on-surface-variant">結構基礎紮實，僅有細微修辭缺口。</p>
          </div>
        </div>

        <!-- Middle: Writing Dimensions -->
        <div class="col-span-12 lg:col-span-5 bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant/30">
          <h3 class="font-label-md text-label-md text-outline uppercase tracking-widest mb-lg flex items-center gap-sm">
            <span class="material-symbols-outlined text-[18px]">analytics</span>
            寫作面向
          </h3>
          <div class="flex gap-xl items-center">
            <div class="w-1/2 relative h-40">
              <svg class="w-full h-full" viewBox="0 0 100 100">
                <polygon fill="none" points="50,10 90,50 50,90 10,50" stroke="#dce2f3" stroke-width="0.5"></polygon>
                <polygon fill="none" points="50,25 75,50 50,75 25,50" stroke="#dce2f3" stroke-width="0.5"></polygon>
                <polygon fill="#0058be" fill-opacity="0.1" points="50,10 86,46 45,85 14,50" stroke="#0058be" stroke-width="2"></polygon>
                <line stroke="#dce2f3" stroke-width="0.5" x1="50" x2="50" y1="10" y2="90"></line>
                <line stroke="#dce2f3" stroke-width="0.5" x1="10" x2="90" y1="50" y2="50"></line>
              </svg>
            </div>
            <div class="w-1/2 space-y-md">
              <div class="space-y-xs">
                <div class="flex justify-between items-center text-label-sm font-label-sm">
                  <span class="flex items-center gap-xs"><span class="w-2 h-2 rounded-full bg-primary"></span> 詞彙</span>
                  <span class="text-on-surface font-bold">92%</span>
                </div>
                <div class="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                  <div class="h-full bg-primary w-[92%]"></div>
                </div>
              </div>
              <div class="space-y-xs">
                <div class="flex justify-between items-center text-label-sm font-label-sm">
                  <span class="flex items-center gap-xs"><span class="w-2 h-2 rounded-full bg-secondary"></span> 文法</span>
                  <span class="text-on-surface font-bold">78%</span>
                </div>
                <div class="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                  <div class="h-full bg-secondary w-[78%]"></div>
                </div>
              </div>
              <div class="space-y-xs">
                <div class="flex justify-between items-center text-label-sm font-label-sm">
                  <span class="flex items-center gap-xs"><span class="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span> 組織結構</span>
                  <span class="text-on-surface font-bold">85%</span>
                </div>
                <div class="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                  <div class="h-full bg-tertiary-fixed-dim w-[85%]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Executive Summary -->
        <div class="col-span-12 lg:col-span-4 bg-primary text-on-primary p-lg rounded-xl shadow-sm relative overflow-hidden">
          <div class="absolute top-0 right-0 p-lg opacity-10">
            <span class="material-symbols-outlined text-[120px]">format_quote</span>
          </div>
          <h3 class="font-label-md text-label-md text-primary-fixed uppercase tracking-widest mb-md">重點摘要</h3>
          <p class="font-body-md text-body-md leading-relaxed relative z-10">
            提交的文本展現了高度的詞彙多樣性與清晰的主題進展。然而，在主詞與動詞一致性以及介係詞的使用上，仍有待精進。整體語氣專業，但部分段落若能增加更具影響力的轉折語句，將有助於強化論點間的邏輯流動。
          </p>
          <div class="mt-lg flex items-center gap-sm">
            <span class="material-symbols-outlined text-primary-fixed">info</span>
            <span class="text-label-sm font-label-sm text-primary-fixed">下一稿請專注於介係詞的使用。</span>
          </div>
        </div>
      </div>

      <!-- Detailed Corrections Section -->
      <section class="space-y-lg">
        <div class="flex justify-between items-center border-b border-outline-variant pb-md">
          <h2 class="font-headline-md text-headline-md">詳細修正</h2>
          <div class="flex gap-md">
            <button class="flex items-center gap-xs text-label-sm font-label-sm text-outline hover:text-primary transition-colors cursor-pointer">
              <span class="material-symbols-outlined text-[18px]">filter_list</span>
              所有問題 (2)
            </button>
            <button class="flex items-center gap-xs text-label-sm font-label-sm text-outline cursor-not-allowed opacity-60 transition-colors">
              <span class="material-symbols-outlined text-[18px]">download</span>
              匯出 PDF
            </button>
          </div>
        </div>

        <!-- Card 1: Grammar Correction -->
        <div class="bg-surface-container-lowest rounded-xl shadow-sm border-l-4 border-error overflow-hidden transition-all hover:translate-x-1">
          <div class="p-lg grid grid-cols-12 gap-lg">
            <div class="col-span-12 md:col-span-5 space-y-md">
              <div class="text-label-sm font-label-sm text-outline uppercase tracking-widest">原文</div>
              <div class="p-md bg-error-container/20 rounded-lg text-body-md text-on-surface leading-relaxed">
                She <span class="bg-error/10 text-error border-b-2 border-error">don't</span> like to go <span class="bg-error/10 text-error border-b-2 border-error">for</span> the park when it is raining.
              </div>
            </div>
            <div class="col-span-12 md:col-span-2 flex items-center justify-center">
              <span class="material-symbols-outlined text-outline text-[32px]">arrow_forward</span>
            </div>
            <div class="col-span-12 md:col-span-5 space-y-md">
              <div class="text-label-sm font-label-sm text-outline uppercase tracking-widest">修正</div>
              <div class="p-md bg-secondary-container/20 rounded-lg text-body-md text-on-surface leading-relaxed border border-secondary/30">
                She <span class="font-bold text-secondary">doesn't</span> like to go <span class="font-bold text-secondary">to</span> the park when it is raining.
              </div>
            </div>
          </div>
          <div class="px-lg pb-lg">
            <div class="bg-background p-md rounded-lg flex gap-md items-start">
              <span class="material-symbols-outlined text-primary mt-1">lightbulb</span>
              <div class="space-y-xs">
                <div class="font-label-md text-label-md text-on-surface">解析</div>
                <p class="text-body-md font-body-md text-on-surface-variant">
                  1. 主詞與動詞一致性："She" 為第三人稱單數主詞，需搭配 "doesn't" (does not) 而非 "don't" (do not)。<br/>
                  2. 介係詞：在英文中，前往某個目的地（公園）應使用 "to"，而非此處語境下的 "for"。
                </p>
              </div>
            </div>
            <div class="mt-md flex justify-end">
              <button class="bg-primary text-on-primary px-lg py-sm rounded-lg font-label-md text-label-md hover:opacity-90 active:scale-95 transition-all">接受修正</button>
            </div>
          </div>
        </div>

        <!-- Card 2: Style Refinement -->
        <div class="bg-surface-container-lowest rounded-xl shadow-sm border-l-4 border-primary overflow-hidden transition-all hover:translate-x-1">
          <div class="p-lg grid grid-cols-12 gap-lg">
            <div class="col-span-12 md:col-span-5 space-y-md">
              <div class="text-label-sm font-label-sm text-outline uppercase tracking-widest">原文</div>
              <div class="p-md bg-primary-container/10 rounded-lg text-body-md text-on-surface leading-relaxed">
                The conclusion was <span class="bg-primary/10 text-primary border-b-2 border-primary">very great</span> because the results were <span class="bg-primary/10 text-primary border-b-2 border-primary">good</span>.
              </div>
            </div>
            <div class="col-span-12 md:col-span-2 flex items-center justify-center">
              <span class="material-symbols-outlined text-outline text-[32px]">auto_fix_high</span>
            </div>
            <div class="col-span-12 md:col-span-5 space-y-md">
              <div class="text-label-sm font-label-sm text-outline uppercase tracking-widest">精煉</div>
              <div class="p-md bg-secondary-container/20 rounded-lg text-body-md text-on-surface leading-relaxed border border-secondary/30">
                The conclusion was <span class="font-bold text-secondary">compelling</span> because the results were <span class="font-bold text-secondary">significant</span>.
              </div>
            </div>
          </div>
          <div class="px-lg pb-lg">
            <div class="bg-background p-md rounded-lg flex gap-md items-start">
              <span class="material-symbols-outlined text-primary mt-1">tips_and_updates</span>
              <div class="space-y-xs">
                <div class="font-label-md text-label-md text-on-surface">建議</div>
                <p class="text-body-md font-body-md text-on-surface-variant">
                  學術寫作應避免使用 "very great" 或 "good" 等較模糊的形容詞。改用 "compelling"（引人入勝/具說服力的）與 "significant"（顯著的）等精確詞彙，能提升專業語氣並更清晰地傳達研究發現的價值。
                </p>
              </div>
            </div>
            <div class="mt-md flex justify-end">
              <button class="bg-primary text-on-primary px-lg py-sm rounded-lg font-label-md text-label-md hover:opacity-90 active:scale-95 transition-all">接受精煉</button>
            </div>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="mt-xl py-lg border-t border-outline-variant/30 flex justify-between items-center">
        <div class="text-label-sm font-label-sm text-outline">
          © 2024 英文寫作批改助手。保留所有權利。
        </div>
        <div class="flex gap-lg">
          <a class="text-label-sm font-label-sm text-outline hover:text-primary transition-colors cursor-pointer">隱私權政策</a>
          <a class="text-label-sm font-label-sm text-outline hover:text-primary transition-colors cursor-pointer">支援中心</a>
          <a class="text-label-sm font-label-sm text-outline hover:text-primary transition-colors cursor-pointer">提供回饋</a>
        </div>
      </footer>
    </main>
  </div>
</template>

<style scoped>
.shadow-soft {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
}
</style>
