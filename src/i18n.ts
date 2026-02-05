import { createI18n } from 'vue-i18n'
import en from './locales/en'
import es from './locales/es'
import fr from './locales/fr'
import kh from './locales/kh'

// Get saved language from localStorage or default to 'en'
const savedLanguage = localStorage.getItem('pos-language') || 'en'

const i18n = createI18n({
  legacy: false, // Use Composition API mode
  locale: savedLanguage,
  fallbackLocale: 'en',
  messages: {
    en,
    es,
    fr,
    kh
  },
  globalInjection: true
})

export default i18n
