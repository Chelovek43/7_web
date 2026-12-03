import { defineConfig } from 'vitest/config'
export default defineConfig({ test: { environment: 'jsdom', setupFiles: ['./vitest.setup.tsx'], coverage: { provider: 'v8', reporter: ['text', 'html'], include: ['components/PostForm.tsx', 'components/PostCard.tsx'] } } })

