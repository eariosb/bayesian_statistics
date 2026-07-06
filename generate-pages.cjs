const fs = require('fs')
const path = require('path')

const root = process.cwd()
const baseDir = path.join(root, 'app', '[locale]')
const chapters = JSON.parse(
  fs.readFileSync(path.join(root, 'lib', 'content', 'chapters.json'), 'utf-8')
)

let generated = 0

for (const ch of chapters) {
  for (const sec of ch.sections) {
    const parts = sec.slug.split('/')
    const chapterSlug = parts[0]
    const sectionSlug = parts[1]
    const dir = path.join(baseDir, chapterSlug, sectionSlug)
    const mdxPath = path.join(dir, 'page.mdx')
    const tsxPath = path.join(dir, 'page.tsx')

    if (!fs.existsSync(mdxPath)) continue

    // Delete page.mdx
    fs.unlinkSync(mdxPath)

    // Create page.tsx
    const tsx = `import EnContent from '@/content/en/${chapterSlug}/${sectionSlug}.mdx'
import EsContent from '@/content/es/${chapterSlug}/${sectionSlug}.mdx'

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return locale === 'es' ? <EsContent /> : <EnContent />
}
`

    fs.writeFileSync(tsxPath, tsx, 'utf-8')
    generated++
    console.log('Generated: ' + sec.slug)
  }
}

console.log('\nTotal: ' + generated + ' page.tsx files generated')
