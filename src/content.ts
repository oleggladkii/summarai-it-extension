// Content script for SummarAI Chrome Extension

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  switch (request.action) {
    case 'getSelection':
      const selectedText = window.getSelection()?.toString() || ''
      sendResponse({ text: selectedText })
      return true // Keep the message channel open for async response
      
    case 'getPageContent':
      const pageContent = {
        title: document.title,
        content: document.body.innerText,
        url: window.location.href
      }
      sendResponse({ content: pageContent })
      return true // Keep the message channel open for async response
      
    case 'highlightText':
      if (request.text) {
        highlightTextOnPage(request.text)
      }
      sendResponse({ success: true })
      return true // Keep the message channel open for async response
  }
  return false // Close message channel for unhandled messages
})

// Function to highlight text on the page
function highlightTextOnPage(searchText: string) {
  // Remove existing highlights
  const existingHighlights = document.querySelectorAll('.summarai-highlight')
  existingHighlights.forEach(el => {
    const parent = el.parentNode
    if (parent) {
      parent.replaceChild(document.createTextNode(el.textContent || ''), el)
      parent.normalize()
    }
  })

  // Add new highlights
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    null
  )

  const textNodes: Text[] = []
  let node: Node | null
  while (node = walker.nextNode()) {
    textNodes.push(node as Text)
  }

  textNodes.forEach(textNode => {
    const text = textNode.textContent || ''
    if (text.toLowerCase().includes(searchText.toLowerCase())) {
      const regex = new RegExp(`(${escapeRegExp(searchText)})`, 'gi')
      const highlightedHTML = text.replace(regex, '<span class="summarai-highlight" style="background-color: yellow; padding: 2px;">$1</span>')
      
      const wrapper = document.createElement('div')
      wrapper.innerHTML = highlightedHTML
      
      const parent = textNode.parentNode
      if (parent) {
        while (wrapper.firstChild) {
          parent.insertBefore(wrapper.firstChild, textNode)
        }
        parent.removeChild(textNode)
      }
    }
  })
}

function escapeRegExp(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

// Add visual indicator when extension is active
const indicator = document.createElement('div')
indicator.id = 'summarai-indicator'
indicator.style.cssText = `
  position: fixed;
  top: 10px;
  right: 10px;
  background: #4F46E5;
  color: white;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 12px;
  font-family: system-ui, -apple-system, sans-serif;
  z-index: 10000;
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
`
indicator.textContent = 'SummarAI Active'

// Show indicator briefly when page loads
document.addEventListener('DOMContentLoaded', () => {
  document.body.appendChild(indicator)
  indicator.style.opacity = '1'
  
  setTimeout(() => {
    indicator.style.opacity = '0'
  }, 2000)
  
  setTimeout(() => {
    if (indicator.parentNode) {
      indicator.parentNode.removeChild(indicator)
    }
  }, 2300)
})

export {}
