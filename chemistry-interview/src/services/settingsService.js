import { DEFAULT_REGION_MODE } from '../config/regionModes'
import { STORAGE_KEYS } from '../config/storageKeys'

export function getRegionMode() {
  return uni.getStorageSync(STORAGE_KEYS.regionMode) || DEFAULT_REGION_MODE
}

export function setRegionMode(regionMode) {
  uni.setStorageSync(STORAGE_KEYS.regionMode, regionMode)
}
