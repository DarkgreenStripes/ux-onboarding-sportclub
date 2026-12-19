// AsyncStorage helpers for O1, O2 and O3. No component imports this module.
import AsyncStorage from '@react-native-async-storage/async-storage'

export const O1_KEY = 'o1-tour-done'
export const O2_KEY = 'o2-tip-done'
export const O3_KEY = 'o3-example-hidden'
export const ONBOARDING_KEY = 'onboarding-enabled'
export const MANY_USERS_THRESHOLD = 10

export async function readFlag(key) {
  return (await AsyncStorage.getItem(key)) === 'true'
}

export async function writeFlag(key, value = true) {
  await AsyncStorage.setItem(key, value ? 'true' : 'false')
}

export async function clearOnboardingFlags() {
  await AsyncStorage.multiRemove([O1_KEY, O2_KEY, O3_KEY, ONBOARDING_KEY])
}

export async function readOnboardingEnabled() {
  const value = await AsyncStorage.getItem(ONBOARDING_KEY)
  return value !== 'false'
}
