export interface UserProfile {
  userId: string
  displayName: string
  pictureUrl?: string
  source: 'liff' | 'qr'
}

export interface UploadResponse {
  image_id: string
  message: string
}

export interface OcrResponse {
  image_id: string
  original_text: string
}

export interface SentenceCorrection {
  original: string
  corrected: string
  reason: string
  type: 'error' | 'style' | 'correct'
}

export interface DimensionScore {
  name: string
  score: number
  comment: string
}

export interface GradingResponse {
  task_id: string
  image_id: string
  corrections: SentenceCorrection[]
  dimensions: DimensionScore[]
  total_score: number
  grade_level: string
  summary: string
}
