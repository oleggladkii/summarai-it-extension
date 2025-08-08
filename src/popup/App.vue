<template>
  <div class="w-full h-full bg-white p-4">
    <div class="flex items-center justify-between mb-4">
      <div class="flex items-center space-x-2">
        <img src="/logo.png" alt="Logo" class="w-8 h-8 rounded-full" />
        <h1 class="text-xl font-bold text-gray-800">SummarAI It!</h1>
      </div>
      <button @click="openDashboard" title="Settings" class="cursor-pointer">
        <img src="/settings.svg" alt="Settings" class="w-6 h-6" />
      </button>
    </div>

    <div class="mb-4 text-sm text-gray-600">
      <div>
        👤 <span class="font-medium">{{ isLoggedIn ? 'Logged in' : 'Guest' }}</span>
      </div>
      <div>
        💎 Plan: <span class="font-medium">{{ isPremium ? 'Premium' : 'Free' }}</span>
      </div>
    </div>

    <div v-if="!isPremium" class="mb-4">
      <button
        @click="openProSubscription"
        class="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 transform flex items-center justify-center space-x-2 cursor-pointer"
      >
        <span>Get Pro Subscription</span>
        <span>🚀</span>
      </button>
    </div>

    <div class="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg" v-if="!summary">
      <div v-if="selectedText">
        <h3 class="text-sm font-medium text-blue-800 mb-2">Selected Text:</h3>
        <p class="text-sm text-gray-700 max-h-32 overflow-y-auto">{{ selectedText }}</p>
      </div>
      <div v-else>
        <p class="text-xs text-gray-600 text-center">
          Select text on any webpage and choose "Summarize with SummarAI" from context menu <br />
          or <br />
          Click "Summarize Page" button below to summarize entire page
        </p>
      </div>
    </div>

    <div v-if="summary" class="mt-4 mb-4 p-3 bg-gray-100 rounded-lg text-sm text-gray-700">
      {{ summary }}
    </div>
    <div v-if="loading" class="mt-4 mb-4 text-center text-gray-500">Loading...</div>

    <div class="space-y-3">
      <button
        v-if="selectedText"
        @click="summarizeSelection"
        :disabled="loading"
        class="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:opacity-60 text-white font-medium py-2 px-4 rounded-lg transition-colors cursor-pointer"
      >
        Summarize Selection
      </button>
      <button
        @click="summarizePage"
        :disabled="loading"
        class="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:opacity-60 text-white font-medium py-2 px-4 rounded-lg transition-colors cursor-pointer"
      >
        Summarize Page
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const summary = ref('')
const loading = ref(false)
const selectedText = ref('')

const summarizeSelection = async () => {
  loading.value = true
  try {
    const result = await chrome.storage.local.get(['lastSummaryRequest'])
    const request = result.lastSummaryRequest

    if (request && request.type === 'selection' && request.text) {
      console.log('Summarizing selection:', request.text)

      await new Promise((resolve) => setTimeout(resolve, 2000))
      summary.value = `Summary of selected text: "${request.text.substring(0, 100)}..."`

      await chrome.storage.local.remove(['lastSummaryRequest'])
      selectedText.value = ''
    } else {
      summary.value = 'No text selected for summarization.'
    }
  } catch (error) {
    console.error('Error summarizing selection:', error)
    summary.value = 'Error occurred while summarizing selection.'
  } finally {
    loading.value = false
  }
}

const summarizePage = async () => {
  loading.value = true
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
    const response = await chrome.tabs.sendMessage(tab.id!, { action: 'getPageContent' })
    if (response?.content) {
      summary.value = `Summary of page: "${String(response.content.content).substring(0, 100)}..."`
    } else {
      summary.value = 'Could not get page content'
    }
  } catch (error) {
    console.error('Error getting page content:', error)
    summary.value = 'Error getting page content'
  } finally {
    loading.value = false
  }
}

const openDashboard = () => chrome.tabs.create({ url: chrome.runtime.getURL('dashboard.html') })

const openProSubscription = () => {
  // TODO: chrome.tabs.create({ url: 'https://your-extension-dashboard.com/pricing' })
}
const isLoggedIn = ref(false)
const isPremium = ref(false)
onMounted(async () => {
  chrome.storage.local.get(['isLoggedIn', 'isPremium'], (result) => {
    isLoggedIn.value = result.isLoggedIn || false
    isPremium.value = result.isPremium || false
  })

  const result = await chrome.storage.local.get(['lastSummaryRequest'])
  const request = result.lastSummaryRequest

  if (request && request.type === 'selection' && request.text) {
    const isRecent = Date.now() - request.timestamp < 30000
    if (isRecent) {
      selectedText.value = request.text
    }
  }
})
</script>
