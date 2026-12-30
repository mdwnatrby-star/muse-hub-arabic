<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Check, Languages } from 'lucide-vue-next'
import { LOCALES, locale, setLocale, useI18n, type Locale } from '@/i18n'

withDefaults(
  defineProps<{
    variant?: 'pill' | 'icon' | 'row'
    placement?: 'up' | 'side' | 'down'
  }>(),
  { variant: 'pill', placement: 'down' },
)

const { t } = useI18n()
const open = ref(false)
const root = ref<HTMLElement | null>(null)
const current = computed(() => LOCALES.find((item) => item.value === locale.value) || LOCALES[0])

function choose(value: Locale): void {
  setLocale(value)
  open.value = false
}

function onPointerDown(event: Event): void {
  if (!open.value || !root.value) return
  if (!root.value.contains(event.target as Node)) open.value = false
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') open.value = false
}

onMounted(() => {
  document.addEventListener('mousedown', onPointerDown)
  document.addEventListener('keydown', onKeydown)
})
onBeforeUnmount(() => {
  document.removeEventListener('mousedown', onPointerDown)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div ref="root" class="relative" data-testid="locale-switcher">
    <button
      v-if="variant === 'pill'"
      type="button"
      class="h-8 px-3 rounded-lg border border-[#DEE0E3] bg-white text-xs font-medium text-[#52525B] hover:bg-[#F5F6F7] flex items-center gap-1.5 pressable"
      :title="t('common.10307')"
      :aria-label="t('common.10309')"
      :aria-expanded="open"
      @click="open = !open"
    >
      <Languages class="w-3.5 h-3.5" />
      <span>{{ current.label }}</span>
    </button>
    <button
      v-else-if="variant === 'icon'"
      type="button"
      class="w-9 h-9 rounded-xl hover:bg-black/[0.05] dark:hover:bg-white/[0.07] hover:text-[#111113] flex items-center justify-center pressable"
      :title="`${t('common.10307')} · ${current.label}`"
      :aria-label="t('common.10309')"
      :aria-expanded="open"
      @click="open = !open"
    >
      <Languages class="w-4 h-4" />
    </button>
    <button
      v-else
      type="button"
      class="w-full min-h-[46px] px-3.5 flex items-center gap-3 text-[14px] text-[#111113] active:bg-[#F4F4F5]"
      :aria-label="t('common.10309')"
      :aria-expanded="open"
      @click="open = !open"
    >
      <Languages class="w-[18px] h-[18px] text-[#52525B]" />
      <span class="flex-1 text-start">{{ t('common.10303') }}</span>
      <span class="text-[12px] text-[#8A8A93]">{{ current.label }}</span>
    </button>

    <div
      v-if="open"
      role="menu"
      class="absolute z-[70] min-w-[168px] rounded-xl border border-[#E4E4E8] bg-white shadow-[0_10px_30px_rgba(0,0,0,0.10)] p-1 text-[13px] animate-popover"
      :class="placement === 'up'
        ? 'bottom-full mb-2 end-0'
        : placement === 'side'
          ? 'start-full ms-2 bottom-0'
          : 'top-full mt-2 end-0'"
    >
      <button
        v-for="item in LOCALES"
        :key="item.value"
        type="button"
        role="menuitemradio"
        :aria-checked="item.value === locale"
        class="w-full h-9 px-2.5 rounded-lg flex items-center justify-between gap-2 pressable text-start"
        :class="item.value === locale ? 'bg-[#F4F4F5] font-medium text-[#111113]' : 'text-[#52525B] hover:bg-[#F7F7F8]'"
        @click="choose(item.value)"
      >
        <span>{{ item.label }}</span>
        <Check v-if="item.value === locale" class="w-3.5 h-3.5 text-[#111113]" />
      </button>
    </div>
  </div>
</template>
