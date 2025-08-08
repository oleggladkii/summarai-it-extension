# Windsurf Rules for SummarAI Extension

## Project Overview
This is a Vue 3 browser extension project called SummarAI that uses TypeScript, Vite, and Tailwind CSS v4.

## Code Style & Standards

### Vue.js
- Use Vue 3 Composition API with `<script setup>` syntax
- Prefer TypeScript for all Vue components
- Use single-file components (.vue files)
- Follow Vue 3 best practices for reactivity and lifecycle hooks

### TypeScript
- Use strict TypeScript configuration
- Prefer explicit types over `any`
- Use proper interface definitions for props and data structures
- Leverage Vue 3's TypeScript support with proper component typing

### Styling
- Use Tailwind CSS v4 for styling
- Follow utility-first CSS approach
- Use CSS modules or scoped styles in Vue components when needed
- Maintain consistent spacing and design system

### File Structure
- Keep components in `src/components/`
- Use composables in `src/composables/` for reusable logic
- Store types in `src/types/`
- Keep utilities in `src/utils/`

## Dependencies & Tools

### Package Management
- Use Yarn as the package manager
- Keep dependencies up to date
- Separate dev dependencies from runtime dependencies

### Build Tools
- Use Vite as the build tool
- Configure Vite for browser extension development
- Use proper TypeScript configuration with Vue support

### Linting & Formatting
- Use ESLint with Vue and TypeScript configurations
- Use Prettier for code formatting
- Run linting and formatting before commits

## Browser Extension Specific

### Manifest
- Follow Manifest V3 specifications
- Properly configure permissions and content scripts
- Use proper extension APIs

### Content Scripts
- Keep content scripts lightweight
- Use proper message passing between content scripts and background
- Handle DOM manipulation safely

### Background Scripts
- Use service workers for Manifest V3
- Handle extension lifecycle properly
- Implement proper error handling

## Development Workflow

### Testing
- Write unit tests using Vitest
- Test Vue components with Vue Test Utils
- Maintain good test coverage

### Build Process
- Use `yarn dev` for development
- Use `yarn build` for production builds
- Ensure proper type checking with `yarn type-check`

### Code Quality
- Run `yarn lint` to check for issues
- Run `yarn format` to format code
- Fix all TypeScript errors before committing

## Performance & Best Practices

### Vue Performance
- Use proper key attributes in v-for loops
- Implement proper component lazy loading when needed
- Optimize reactivity with proper ref/reactive usage

### Extension Performance
- Minimize content script impact on page performance
- Use efficient message passing
- Implement proper cleanup in lifecycle hooks

### Bundle Size
- Keep bundle size minimal for browser extension
- Use tree shaking effectively
- Avoid unnecessary dependencies

## Security Considerations

### Content Security Policy
- Follow CSP best practices for extensions
- Avoid inline scripts and styles
- Use proper nonce handling if needed

### Data Handling
- Handle user data securely
- Implement proper sanitization
- Follow privacy best practices

## Documentation

### Code Documentation
- Document complex functions and components
- Use JSDoc comments for TypeScript functions
- Keep README updated with setup instructions

### API Documentation
- Document extension APIs and message formats
- Maintain changelog for version updates
- Document configuration options
