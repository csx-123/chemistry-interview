export function navigateTo(url) {
  uni.navigateTo({ url })
}

export function switchToTopic(topicId) {
  navigateTo(`/pages/topic-detail/index?id=${topicId}`)
}

export function openTemplate(templateId) {
  switchToTopic(templateId)
}

export function openTimer(params) {
  const query = Object.keys(params)
    .map((key) => `${key}=${encodeURIComponent(params[key])}`)
    .join('&')

  navigateTo(`/pages/timer/index?${query}`)
}

export function openTeachingMaterial(materialId) {
  navigateTo(`/pages/teaching-material-detail/index?id=${materialId}`)
}

export function openTeachingDesignEditor(params) {
  const query = Object.keys(params)
    .filter((key) => params[key] !== undefined && params[key] !== null && params[key] !== '')
    .map((key) => `${key}=${encodeURIComponent(params[key])}`)
    .join('&')

  navigateTo(`/pages/teaching-design-editor/index?${query}`)
}

export function openTeachingDesignPreview(designId) {
  navigateTo(`/pages/teaching-design-preview/index?id=${designId}`)
}

export function openTeachingDesignAiReview(designId) {
  navigateTo(`/pages/teaching-design-ai-review/index?id=${designId}`)
}
