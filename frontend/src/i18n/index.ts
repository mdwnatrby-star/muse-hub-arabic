/// <reference types="vite/client" />

import { ref } from 'vue'
import zhCN, { type MessageKey } from './locales/zh-CN'
import enUS from './locales/en-US'
import ar from './locales/ar'
import { localizeBackendTextFor } from './backendText'

export type Locale = 'ar' | 'zh-CN' | 'en-US'
export type LocalePreference = 'auto' | Locale
export type TextDirection = 'rtl' | 'ltr'

export interface LocaleOption {
  value: Locale
  /** Name of the language in its own script, so the switcher is readable in every locale. */
  label: string
  dir: TextDirection
}

/** Arabic is the default interface locale; the switcher still offers Chinese and English. */
export const DEFAULT_LOCALE: Locale = 'ar'

export const LOCALES: LocaleOption[] = [
  { value: 'ar', label: 'العربية', dir: 'rtl' },
  { value: 'en-US', label: 'English', dir: 'ltr' },
  { value: 'zh-CN', label: '中文', dir: 'ltr' },
]

export function dirFor(value: Locale): TextDirection {
  return value === 'ar' ? 'rtl' : 'ltr'
}

const STORAGE_KEY = 'muse-locale'
const messages: Record<Locale, Record<MessageKey, string>> = {
  ar,
  'zh-CN': zhCN,
  'en-US': enUS,
}

const TITLES: Record<Locale, string> = {
  ar: 'Muse Hub \u2014 \u0645\u0633\u0627\u062d\u0629 \u0639\u0645\u0644 \u0645\u062a\u0639\u062f\u062f\u0629 \u0627\u0644\u0648\u0643\u0644\u0627\u0621',
  'zh-CN': 'Muse Hub \u00b7 \u591a\u667a\u80fd\u4f53\u534f\u540c\u5de5\u4f5c\u53f0',
  'en-US': 'Muse Hub \u2014 Multi-Agent Workspace',
}

/** Map a BCP-47 language tag to one of the bundled locales. */
export function localeFromLanguage(language: string): Locale {
  const tag = (language || '').toLowerCase()
  if (tag.startsWith('zh')) return 'zh-CN'
  if (tag.startsWith('en')) return 'en-US'
  return DEFAULT_LOCALE
}

export function detectLocale(): Locale {
  if (import.meta.env.MODE === 'test') return 'zh-CN'
  const saved = typeof localStorage === 'undefined' ? null : localStorage.getItem(STORAGE_KEY)
  if (saved === 'ar' || saved === 'zh-CN' || saved === 'en-US') return saved
  const language = typeof navigator === 'undefined' ? '' : navigator.language || ''
  return localeFromLanguage(language)
}

function readPreference(): LocalePreference {
  // Specs assert the Chinese source strings, so the suite runs in the source locale unless a
  // spec switches explicitly. A real session still defaults to Arabic.
  if (import.meta.env.MODE === 'test') return 'auto'
  const saved = typeof localStorage === 'undefined' ? null : localStorage.getItem(STORAGE_KEY)
  return saved === 'auto' || saved === 'ar' || saved === 'zh-CN' || saved === 'en-US' ? saved : DEFAULT_LOCALE
}

function applyDocumentLang(value: Locale): void {
  if (typeof document === 'undefined') return
  const dir = dirFor(value)
  document.documentElement.lang = value
  document.documentElement.dir = dir
  document.documentElement.dataset.dir = dir
  document.title = TITLES[value]
}

export const localePref = ref<LocalePreference>(readPreference())
export const locale = ref<Locale>(localePref.value === 'auto' ? detectLocale() : localePref.value)
applyDocumentLang(locale.value)

export function setLocale(preference: LocalePreference): void {
  localePref.value = preference
  locale.value = preference === 'auto' ? detectLocale() : preference
  try {
    localStorage.setItem(STORAGE_KEY, preference)
  } catch {
    // Storage may be unavailable in private or embedded contexts.
  }
  applyDocumentLang(locale.value)
}

/** Walk Arabic -> English -> Chinese -> Arabic so the button always offers the other two locales. */
export function cycleLocale(): void {
  const order = LOCALES.map((item) => item.value)
  const next = order[(order.indexOf(locale.value) + 1) % order.length]
  setLocale(next)
}

/** @deprecated kept for compatibility; use cycleLocale(). */
export const toggleLocale = cycleLocale

export function t(key: MessageKey | (string & {}), params?: Record<string, string | number>): string {
  const current = messages[locale.value] as Record<string, string>
  const template = current[key] ?? ar[key as MessageKey] ?? zhCN[key as MessageKey] ?? key
  if (!params) return template
  return template.replace(/\{(\w+)\}/g, (match: string, name: string) =>
    name in params ? String(params[name]) : match,
  )
}

export function localizeBackendText(text: string): string {
  return localizeBackendTextFor(text, locale.value)
}

export function useI18n(): {
  locale: typeof locale
  localePref: typeof localePref
  setLocale: typeof setLocale
  cycleLocale: typeof cycleLocale
  toggleLocale: typeof toggleLocale
  t: typeof t
} {
  return { locale, localePref, setLocale, cycleLocale, toggleLocale, t }
}

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $t: (key: string, params?: Record<string, string | number>) => string
  }
}
