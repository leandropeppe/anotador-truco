import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('contratos de GitHub Actions', () => {
    it('ejecuta calidad completa', () => {
        const workflow = readFileSync('.github/workflows/quality.yml', 'utf8')
        expect(workflow).toContain('npm test')
        expect(workflow).toContain('npm run lint')
        expect(workflow).toContain('npm run build')
    })

    it('solo permite despliegue manual confirmado desde main', () => {
        const workflow = readFileSync('.github/workflows/deploy-pages.yml', 'utf8')
        expect(workflow).toContain('workflow_dispatch')
        expect(workflow).toContain("github.ref == 'refs/heads/main'")
        expect(workflow).not.toContain('push:')
        expect(workflow).toContain('upload-pages-artifact')
    })
})
