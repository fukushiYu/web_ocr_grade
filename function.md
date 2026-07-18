# LIFF 英文寫作批改助手 — 開發準則

## 1. 專案概述

LINE 內嵌網頁（LIFF）+ FastAPI 後端，讓用戶拍照上傳英文作文，經 Gemini OCR 辨識後進行批改評分，回饋逐句修正、五大面向評分與總級分。

---

## 2. 技術棧與版本

| 層 | 技術 | 備註 |
|---|---|---|
| 前端框架 | Vue 3 (Composition API + `<script setup>`) | SFC 模式 |
| UI 函式庫 | Vant 4 | 行動端元件 |
| 樣式 | Tailwind CSS 3 | utility-first |
| LIFF | `@line/liff` v2 | LINE 內嵌環境 |
| LINE Login | LINE Login v2 (PKCE) | 非 LIFF 環境時 QR 碼登入 |
| 建構工具 | Vite | HMR, proxy |
| 後端 | Python FastAPI | 非同步 |
| LLM API | Gemini 2.5 Flash | OCR + 批改 |
| 設定 | `settings.yaml` | 金鑰輪換、prompt 模板 |

---

## 3. 目錄結構

```
liff/
├── function.md                  # 本文件（開發準則）
├── frontend/                    # Vue 3 前端 SPA（3 畫面，vue-router）
│   ├── index.html
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── tsconfig.json
│   ├── src/
│   │   ├── main.ts
│   │   ├── App.vue              # 根容器 + auth guard
│   │   ├── router/
│   │   │   └── index.ts         # 3 條路由 + 轉場動畫
│   │   ├── views/
│   │   │   ├── WelcomeView.vue       # Page 1：打招呼 + 拍照
│   │   │   ├── UploadView.vue        # Page 2：上傳 + OCR 編輯 + 批改（含 loading）
│   │   │   └── ReportView.vue        # Page 3：批改報告全文
│   │   ├── components/
│   │   │   ├── AuthGate.vue          # 認證分流（LIFF / QR）
│   │   │   ├── OcrEditor.vue         # 可編輯 OCR 文字區塊
│   │   │   ├── LoadingOverlay.vue    # 全頁 Loading 動畫
│   │   │   ├── SentenceCard.vue      # 逐句批改卡片（左邊框色標）
│   │   │   ├── RadarChart.vue        # 五大面向雷達圖
│   │   │   └── ScoreGauge.vue        # 總分儀表板
│   │   ├── composables/
│   │   │   ├── useAuth.ts         # 認證：LIFF getProfile vs LINE QR Login
│   │   │   ├── useUpload.ts       # 圖片上傳邏輯
│   │   │   └── useGrading.ts      # 批改 API 呼叫
│   │   ├── stores/
│   │   │   └── session.ts         # 輕量跨頁面 shared state（reactive 物件）
│   │   ├── types/
│   │   │   └── index.ts           # API 回應型別
│   │   ├── api/
│   │   │   └── index.ts           # fetch 封裝 + Authorization header
│   │   └── assets/
│   └── public/
├── backend/                     # FastAPI 後端
│   ├── main.py                  # 進入點 + router
│   ├── routers/
│   │   ├── grading.py           # 上傳、OCR、批改 endpoint
│   │   └── auth.py              # LINE Login 驗證 endpoint
│   ├── services/
│   │   ├── gemini.py            # Gemini API 呼叫封裝
│   │   ├── ocr.py               # OCR 邏輯
│   │   └── line_auth.py         # LINE Login token 驗證
│   ├── models/
│   │   └── schemas.py           # Pydantic request/response
│   ├── images/                  # 上傳圖片存放處
│   ├── settings.yaml            # API 金鑰、prompt 模板
│   └── requirements.txt
```

---

## 4. 認證機制（兩種入口合一）

### 4.1 兩種情境

| 情境 | 進入方式 | 認證方式 | 取得資料 |
|---|---|---|---|
| LIFF | 點 LINE Flex Message → LIFF Webview | `liff.getProfile()` | `{ userId, displayName, pictureUrl }` |
| 直接瀏覽器 | 手動輸入網址或書籤 | LINE Login v2 (PKCE) QR 碼掃碼登入 | `{ userId, displayName, pictureUrl }` |

### 4.2 流程

```
App 啟動
  ├→ liff.init() 嘗試初始化
  │   ├→ 成功（LIFF 環境）
  │   │   └→ liff.getProfile() → 取得 LINE userId + displayName
  │   └→ 失敗（非 LIFF 環境）
  │       └→ 顯示 LINE Login QR Code
  │           └→ 用戶掃碼 → 回調取得 accessToken
  │           └→ POST /api/auth/line-login（後端驗證 token）
  │           └→ 回傳 userId + displayName
  │
  └→ 統一存入 useAuth: { userId, displayName, pictureUrl, source: 'liff' | 'qr' }
```

### 4.3 後端 API

| Method | Path | 功能 |
|---|---|---|
| POST | `/api/auth/line-login` | 接收 LINE accessToken，驗證後回傳 user 資料 |

### 4.4 使用者識別（重要）

- 無論從 LIFF 或 QR 登入，都使用 **LINE userId**（即 ID token 中的 `sub`）作為唯一識別
- 不另建立帳號系統，不存密碼
- 後端 middleware 從 `Authorization: Bearer {token}` 解析 userId
- 靜態資源（圖片）以 userId 分目錄存放

> **⚠️ LINE userId 規則：**
> LINE 的 userId 是**依頻道（Channel）獨立配發**的。同一個真實用戶在不同 LINE 頻道上會拿到不同的 userId。
> 
> 若要讓 LIFF 與 LINE Login 取得的 userId **一致**，兩者必須掛載在**同一個 LINE 頻道**底下：
> ```
> 同一個 LINE 頻道
>   ├→ LIFF（開啟 LIFF 功能）
>   └→ LINE Login（啟用 LINE Login v2）
> ```
> 這樣不論是 LIFF 內 `getProfile().userId`，還是瀏覽器 QR 掃碼取得的 ID token `sub`，都會是同一組。

---

## 5. 頁面流程（3 個畫面）

共有 3 個完整頁面，透過 vue-router 切換，頁面間有滑入動畫。

### 5.1 頁面定義

| 路徑 | View | 說明 |
|---|---|---|
| `/` | `WelcomeView` | 打招呼 + 拍照按鈕 |
| `/upload` | `UploadView` | 上傳預覽 + OCR 編輯 + 批改啟動 |
| `/report` | `ReportView` | 批改報告全文 |

### 5.2 Loading 在哪？

**Loading 不是一個頁面**，它是 `UploadView` 內部的狀態：

```
UploadView
  ├─ 初始狀態：上傳預覽 + OCR 編輯區 +「開始批改」按鈕
  ├─ 按「開始批改」→ LoadingOverlay 覆蓋整個頁面（動畫 +「請稍待...」）
  └─ API 完成 → LoadingOverlay 消失 → 導航至 /report
```

### 5.3 頁面轉換

```
/ ──[選照片 + OCR 完成]──→ /upload
/upload ──[批改完成]──→ /report
/report ──[再批改一篇]──→ /（重置所有狀態）
```

### 5.4 跨頁面狀態

使用 `stores/session.ts`（一個簡單的 reactive 物件，不是 Pinia）：

```typescript
// stores/session.ts
import { reactive } from 'vue'

export const session = reactive({
  user: null as UserProfile | null,
  imageId: '',
  ocrText: '',
  reportData: null as GradingResponse | null,
  reset() {
    this.imageId = ''
    this.ocrText = ''
    this.reportData = null
  }
})
```

- 不需要 query param 傳參
- 頁面離開時不清除，`reset()` 僅在「再批改一篇」時呼叫

---

## 6. UI 視覺方向

### 6.0 設計忠實度原則（重要）

所有頁面的視覺呈現必須嚴格遵循 `stitch/` 目錄下的設計規範，不得自行簡化或省略：

1. **版面完整性**：即使功能尚未實作，版面結構（sidebar、topbar、hero 區、stats、features 等區塊）必須全部存在，不能砍掉讓畫面空蕩。
2. **非功能狀態**：尚未開通的功能保持 disabled 或佔位外觀（如 stats 顯示「—」），但不能從 DOM 中移除。
3. **設計系統一致**：配色、字型、間距、圓角、陰影等 token 必須與 `stitch/0-歡迎頁面/DESIGN.md` 及 `tailwind.config.js` 定義完全一致。
4. **class 名稱**：HTML class 必須使用 stitch 相同的 Tailwind utility 命名（如 `font-headline-lg text-headline-lg`、`font-body-lg text-body-lg`、`font-label-md text-label-md`），不得省略 `font-*` 字型 class。
5. **精確數值**：文字大小用 `text-[12px]` 而非 `text-xs`、按鈕圓角 `rounded-lg`（8px）而非 `rounded-xl`（12px）、浮層 overlay 用 `bottom-6 left-6 right-6 p-lg` 而非自訂數值。
6. **圖像素材**：直接沿用 stitch 的圖片 URL（hero 照、使用者頭像、作文範例），不得使用 placeholder 或自製替代。
7. **動畫交錯**：區塊進場須有交錯 fade-in + translate-up 動畫，使用 `cubic-bezier(0.16, 1, 0.3, 1)` 時間曲線。

### 6.1 配色原則

| 用途 | 顏色 | 色碼 |
|---|---|---|
| 主色（按鈕、重點） | 藍色 | `#0058be` |
| 背景 | 淺灰 | `#f9f9ff` |
| 卡片 | 白色 | `#ffffff` |
| 錯誤修正（左邊框） | 紅色 | `#ba1a1a` |
| 風格建議（左邊框） | 藍色 | `#0058be` |
| 成功/正確（左邊框） | 綠色 | `#006c49` |
| 摘要背景 | 深藍 | `#0058be` + `text-on-primary` |

### 6.2 卡片風格

- 圓角 `rounded-xl` (12px)
- 陰影 `shadow-sm`（柔焦、低透明度）
- 逐句修正卡片：左側 4px 色條（`border-l-4`）標示類型（紅=文法錯誤、藍=風格建議）
- 原文與修正區使用 `grid grid-cols-12` 三欄佈局（原文 → 箭頭 → 修正）
- 解析區塊：灰底 `bg-background` + 燈泡 icon + 文字說明

### 6.3 頁面佈局

- 桌面版：左側 sidebar（`w-64`）+ 頂部 topbar（`h-16`）+ 內容區
- 手機版：簡化 header（logo + 通知 + 頭像），隱藏 sidebar
- 內容區最大寬度 `max-w-6xl`（一般）或 `max-w-[1400px]`（報告頁）
- 操作按鈕：高度 56px、圓角 `rounded-lg`（8px）
- 區塊間距：`gap-xl`（32px）
- grid 系統：`grid grid-cols-12` 響應式欄位

---

## 7. 資料型別定義（TypeScript）

```typescript
// 用戶資訊
interface UserProfile {
  userId: string
  displayName: string
  pictureUrl?: string
  source: 'liff' | 'qr'
}

// API 回應：上傳圖片
interface UploadResponse {
  image_id: string
  message: string
}

// API 回應：OCR 結果
interface OcrResponse {
  image_id: string
  original_text: string
}

// 逐句批改項目
interface SentenceCorrection {
  original: string
  corrected: string
  reason: string
  type: 'error' | 'style' | 'correct'  // 對應左邊框色標
}

// 五大面向評分
interface DimensionScore {
  name: string        // 單字、文法、句型、內容、組織
  score: number       // 0-100
  comment: string
}

// API 回應：批改結果
interface GradingResponse {
  task_id: string
  image_id: string
  corrections: SentenceCorrection[]
  dimensions: DimensionScore[]
  total_score: number
  grade_level: string
  summary: string
}
```

---

## 8. 前端開發規範

### 8.1 元件設計原則
- 每個 `.vue` 檔案只匯出一個元件
- 使用 `<script setup lang="ts">` + Composition API
- Props 與 emit 需定義型別
- View 元件是頁面層級，負責佈局 + 呼叫 composable
- Component 元件是純展示，只接收 props，不直接呼叫 API

### 8.2 狀態管理
- 不使用 Pinia / Vuex
- `stores/session.ts` 持有跨頁面資料：`user`、`imageId`、`ocrText`、`reportData`
- 各 View 的內部 UI 狀態用 `ref` / `reactive`
- API 非同步狀態標準模式：
  ```typescript
  const data = ref<T | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  ```

### 8.3 API 呼叫規範
- 僅用 `fetch`
- 所有 API 路徑以 `/api` 前綴，Vite proxy 轉發到 FastAPI
- 每次請求自動帶 `Authorization: Bearer {idToken}` header（由 `useAuth` 提供）
- 錯誤處理：統一 catch 後顯示 Vant Toast

### 8.4 圖片上傳流程
1. `van-uploader` 選取圖片（accept `image/*`，後鏡頭優先）
2. 壓縮：檔案 > 5MB 時前端壓縮至寬度 1920px
3. POST `/api/upload`（FormData，field name: `file`）
4. 後端以 `{userId}/{uuid}.jpg` 存放，回傳 `image_id`
5. 存入 `session.imageId`，接著 POST `/api/ocr`
6. OCR 完成後存入 `session.ocrText`，導向 `/upload`

### 8.5 UI/UX 規範
- Loading 狀態：`LoadingOverlay` 覆蓋全頁，中央動畫 +「請稍待...」文字，不阻斷背景渲染
- 錯誤狀態：Vant Toast 顯示錯誤訊息，可重試
- 空狀態：每個列表型元件需處理空資料顯示
- 按鈕最小高度 56px、點擊區域至少 44×44px
- 頁面轉場：`<Transition name="slide-left">` 前進，`slide-right` 返回

---

## 9. 後端開發規範

### 9.1 API 端點

| Method | Path | 功能 | 認證 |
|---|---|---|---|
| POST | `/api/auth/line-login` | LINE Login token 驗證 | 無 |
| POST | `/api/upload` | 上傳圖片 | 需 Bearer token |
| POST | `/api/ocr` | 執行 OCR | 需 Bearer token |
| POST | `/api/grade` | 執行批改 | 需 Bearer token |

### 9.2 Gemini API 處理
- `services/gemini.py` 封裝所有 Gemini 呼叫
- API 金鑰從 `settings.yaml` 讀取，實作輪換機制
- OCR prompt 模板來自 `settings.yaml` 的 `ocr` 欄位
- 批改 prompt 模板來自 `settings.yaml` 的 `prompt_初級` 欄位
- LLM 輸出為 HTML 格式，後端 parse 為結構化 JSON

### 9.3 錯誤處理
- 統一回傳格式：`{"error": true, "message": "..."}`
- HTTP 狀態碼：400（參數錯誤）、401（認證失敗）、404（找不到）、500（伺服器錯誤）
- Gemini API 呼叫：timeout 30 秒 + retry 2 次

### 9.4 圖片管理
- 路徑結構：`images/{userId}/{uuid}.jpg`
- 每日排程清理超過 24 小時的圖片

---

## 10. 資料流（完整場景）

### LIFF 入口
```
[LINE Flex Message] → LIFF Webview
  → useAuth: liff.init → liff.getProfile()
  → 導向 /（WelcomeView）
  → 顯示「{name}，你好！」+ 拍照按鈕
  → 選照片 → POST /api/upload → POST /api/ocr
  → 導向 /upload（UploadView）
  → 顯示照片預覽 + OCR 文字（可編輯）
  → 按「開始批改」
  → LoadingOverlay 覆蓋 + POST /api/grade
  → API 完成 → LoadingOverlay 消失
  → 導向 /report（ReportView）
  → 顯示批改報告
  → 「再批改一篇」→ session.reset() → 導向 /
```

### 直接瀏覽器入口
```
[瀏覽器開啟 URL]
  → useAuth: liff.init 失敗
  → 顯示 LINE Login QR Code
  → 用戶 LINE 掃碼 → 回調 → POST /api/auth/line-login
  → 取得 userId + displayName
  → 以下流程與 LIFF 相同
```

### 關鍵設計原則

- **Loading 是 UploadView 的內部狀態**，不是一個獨立頁面
- 3 個頁面之間用 `session.ts` 共享資料，不靠 URL param
- 頁面轉場使用 vue-router 的 `<Transition>`，slide-left / slide-right

---

## 11. 命名規範

| 類別 | 規則 | 範例 |
|---|---|---|
| Vue 元件（View） | PascalCase + View 後綴 | `WelcomeView.vue`, `UploadView.vue` |
| Vue 元件（Component） | PascalCase | `SentenceCard.vue`, `RadarChart.vue` |
| composables | `use` 前綴 camelCase | `useAuth.ts`, `useUpload.ts` |
| API 路由 | 小寫、複數 | `POST /api/grade` |
| Python 函式 | snake_case | `process_image`, `call_gemini` |
| Python 類別 | PascalCase | `GradingRequest`, `GeminiService` |
| 圖片檔案 | `{userId}/{uuid}.jpg` | `U12345/a1b2c3d4-....jpg` |
| TypeScript 型別 | PascalCase | `OcrResponse`, `SentenceCorrection` |

---

## 12. 開發流程

1. 後端先行：定義 Pydantic schema → 實作 Gemini 服務 → 掛上 router
2. 前端 mock：API 未完成時 composable 內 mock data
3. LIFF 開發：Vite dev server + `--host`，透過 Cloudflare Tunnel 提供 HTTPS
4. LINE Login 測試：需在 LINE Developers Console 設定 callback URL
5. 測試：後端用 pytest（`pytest tests/`），前端暫不強制單元測試

---

## 13. 環境變數

| 變數 | 說明 |
|---|---|
| `LIFF_ID` | LINE LIFF App ID |
| `LINE_LOGIN_CHANNEL_ID` | LINE Login Channel ID |
| `VITE_LIFF_ID` | 前端 LIFF ID |
| `VITE_LINE_LOGIN_ID` | 前端 LINE Login Channel ID |
| `GEMINI_API_KEY` | Gemini API 金鑰（settings.yaml 為正式來源） |

---

## 14. 安全注意事項

- GEMINI_API_KEY 永不提交至 git（`.gitignore` 含 `settings.yaml`）
- LIFF 白名單：LINE Developers Console 設定 `https://` 網域
- LINE Login callback 須為 HTTPS
- 圖片上傳限制：單檔最大 20MB，僅允許 `image/jpeg`、`image/png`
- FastAPI CORS 僅開放 LIFF 域名 + localhost
- 用戶圖片以 userId 分目錄，防止跨用戶存取

---

## 15. 本次範圍 vs 下一階段

### 本次實作（function.md 規範）

| 功能 | 說明 |
|---|---|
| 3 頁 SPA | WelcomeView + UploadView + ReportView，vue-router 轉場動畫 |
| 認證 | LIFF getProfile + LINE QR Login，統一為 userId |
| 拍照/上傳 | van-uploader，後鏡頭優先，5MB 壓縮 |
| OCR 辨識 | Gemini OCR，結果可編輯 |
| 批改報告 | 逐句修正（左邊框色標）+ SVG 雷達圖 + 進度條 + 總級分儀表 + 摘要 |
| 再批改一篇 | 重置 session 回到首頁 |
| 設計忠實度 | 嚴格遵循 stitch 設計 token，版面完整性，非功能區塊佔位 |

### 下一階段再處理（stitch 有提及但本次不做）

| 功能 | 原因 |
|---|---|
| History 歷史紀錄 | 尚未有儲存機制 |
| Dashboard 實際數據 | 需後端 API |
| 匯出 PDF | 非核心流程 |
| 接受修正按鈕實際功能 | 階段二互動功能 |
| 搜尋草稿 | 需資料庫支援 |
| Upgrade / 付費 | 商業化階段 |
