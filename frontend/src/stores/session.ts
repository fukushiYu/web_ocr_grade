import { reactive } from 'vue'
import type { UserProfile, GradingResponse } from '../types'

export const session = reactive({
  user: null as UserProfile | null,
  imageId: '',
  ocrText: '',
  reportData: null as GradingResponse | null,

  reset() {
    this.imageId = ''
    this.ocrText = ''
    this.reportData = null
  },
})
