import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
    plugins: [react()],
    base: command === 'build' ? '/anotador-truco/' : '/',
    test: {
        environment: 'jsdom',
        setupFiles: './src/test/setup.js',
        globals: true,
    },
}))
