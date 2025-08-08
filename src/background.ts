// Create context menu when extension is installed
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'summarize-selection',
    title: 'Summarize with SummarAI',
    contexts: ['selection'],
  })
})

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (!tab?.id) return

  switch (info.menuItemId) {
    case 'summarize-selection':
      handleSummarizeSelection(info, tab)
      break
  }
})

async function handleSummarizeSelection(
  info: chrome.contextMenus.OnClickData,
  tab: chrome.tabs.Tab,
) {
  const selectedText = info.selectionText
  if (!selectedText || !tab.id) return

  try {
    // Store the selected text for the popup to access
    await chrome.storage.local.set({
      lastSummaryRequest: {
        type: 'selection',
        text: selectedText,
        timestamp: Date.now(),
      },
    })

    // Here you would typically call your AI service
    console.log('Summarizing selection:', selectedText)

    // Open popup to show summarization
    try {
      await chrome.action.openPopup()
    } catch (popupError) {
      console.log('Opening popup as separate window:', popupError)
    }
  } catch (error) {
    console.error('Error handling selection:', error)
  }
}

// Handle messages from popup or content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  switch (request.action) {
    case 'getSummaryRequest':
      chrome.storage.local.get(['lastSummaryRequest']).then((result) => {
        sendResponse(result.lastSummaryRequest || null)
      })
      return true // Keep message channel open for async response

    case 'clearSummaryRequest':
      chrome.storage.local.remove(['lastSummaryRequest'])
      sendResponse({ success: true })
      break
  }
})

export {}
