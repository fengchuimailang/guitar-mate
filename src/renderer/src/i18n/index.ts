import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { resources } from './resources'

export const supportedLanguages = ['en', 'zh'] as const
export type SupportedLanguage = (typeof supportedLanguages)[number]

function detectInitialLanguage(): SupportedLanguage {
  const storedLanguage = window.localStorage.getItem('guitarmate.language')

  if (storedLanguage === 'en' || storedLanguage === 'zh') {
    return storedLanguage
  }

  return navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en'
}

i18n.use(initReactI18next).init({
  resources,
  lng: detectInitialLanguage(),
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false
  }
})

export function setLanguage(language: SupportedLanguage): void {
  window.localStorage.setItem('guitarmate.language', language)
  void i18n.changeLanguage(language)
}

export { i18n }
