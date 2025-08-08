# SummarAI Chrome Extension

AI-powered text summarization Chrome extension built with Vue 3, TypeScript, and Vite.

## Features

- 🤖 AI-powered text summarization
- 📝 Context menu integration
- 🎯 Text selection summarization
- 📄 Full page summarization
- 💾 Local storage for settings
- 🎨 Modern Vue 3 + TypeScript interface

## Development Setup

### Prerequisites
- Node.js ^20.19.0 || >=22.12.0
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
# Build extension in watch mode
npm run dev

# Build for production
npm run build-extension
```

## Chrome Extension Installation

1. Build the extension:
   ```bash
   npm run build-extension
   ```

2. Open Chrome and go to `chrome://extensions/`

3. Enable "Developer mode" (toggle in top right)

4. Click "Load unpacked" and select the `dist` folder

5. The SummarAI extension should now appear in your extensions

## Project Structure

```
src/
├── popup/           # Vue popup interface
│   ├── App.vue      # Main popup component
│   └── main.ts      # Vue app entry point
├── background.ts    # Service worker (background script)
├── content.ts       # Content script (injected into pages)
└── types/
    └── chrome.d.ts  # Chrome API type definitions
```

## Usage

### Context Menu
- Right-click on selected text → "Summarize with SummarAI"
- Right-click on page → "Summarize entire page"

### Extension Popup
- Click the extension icon in toolbar
- Use "Summarize Selection" or "Summarize Page" buttons

## Technologies

- **Vue 3** - Reactive UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS
- **Pinia** - State management
- **Chrome Extension Manifest V3** - Modern extension format

## Development Notes

- Uses Vite multi-entry build for popup, background, and content scripts
- Chrome API types included via `@types/chrome`
- Hot reload available during development
- Tailwind CSS for styling

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (disable Vetur if installed).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```
