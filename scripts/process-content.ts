import fs from 'fs'
import path from 'path'
import type { ParsedChapter, ParsedSection } from './parse-chapters'

interface MDXFrontmatter {
  title: string
  chapter: number
  section: string
  slug: string
  prev: string | null
  next: string | null
}

interface SectionMeta {
  section: string
  title: string
  slug: string
}

interface ChapterMeta {
  chapter: number
  title: string
  sections: SectionMeta[]
}

const INPUT_FILE = path.join(process.cwd(), 'data', 'parsed-chapters.json')
const OUTPUT_BASE = path.join(process.cwd(), 'app', '[locale]')
const CHAPTERS_JSON = path.join(
  process.cwd(),
  'lib',
  'content',
  'chapters.json'
)

function slugify(chapter: number, sectionNumber: string): string {
  const ch = `chapter-${chapter}`
  const secParts = sectionNumber.split('.')
  const sec =
    secParts.length === 2 ? `${secParts[0]}-${secParts[1]}` : sectionNumber
  return `${ch}/${sec}`
}

function escapeMdx(text: string): string {
  return text
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\{/g, '&lbrace;')
    .replace(/\}/g, '&rbrace;')
}

function formatContent(content: string): string {
  if (!content || content.trim().length === 0) {
    return 'Content for this section will be available soon.'
  }

  let formatted = content

  formatted = formatted
    .replace(/^\s*#{1,6}\s+/gm, (match) => match)
    .replace(/\n{3,}/g, '\n\n')

  return formatted.trim()
}

function generateMdx(
  section: ParsedSection,
  chapterTitle: string,
  prev: SectionMeta | null,
  next: SectionMeta | null
): string {
  const slug = slugify(section.chapter, section.sectionNumber)
  const frontmatter: MDXFrontmatter = {
    title: section.title,
    chapter: section.chapter,
    section: section.sectionNumber,
    slug,
    prev: prev?.slug ?? null,
    next: next?.slug ?? null,
  }

  const fmYaml = [
    '---',
    `title: "${section.title.replace(/"/g, '\\"')}"`,
    `chapter: ${section.chapter}`,
    `section: "${section.sectionNumber}"`,
    `slug: "${slug}"`,
    `prev: ${prev ? `"${prev.slug}"` : 'null'}`,
    `next: ${next ? `"${next.slug}"` : 'null'}`,
    '---',
  ].join('\n')

  const parts: string[] = [fmYaml, '']

  parts.push(`## ${section.sectionNumber} ${section.title}`)
  parts.push('')

  const content = formatContent(section.content)
  if (content) {
    parts.push(content)
    parts.push('')
  }

  for (const block of section.rethinkingBlocks) {
    parts.push('<Rethinking>')
    parts.push('')
    parts.push(block)
    parts.push('')
    parts.push('</Rethinking>')
    parts.push('')
  }

  for (const block of section.overthinkingBlocks) {
    parts.push('<Overthinking>')
    parts.push('')
    parts.push(block)
    parts.push('')
    parts.push('</Overthinking>')
    parts.push('')
  }

  for (const code of section.codeBlocks) {
    const caption = `R code ${section.sectionNumber}`
    parts.push(`<CodeRunner code={\`${code}\`} caption="${caption}" />`)
    parts.push('')
  }

  for (const math of section.mathBlocks) {
    parts.push(math)
    parts.push('')
  }

  return parts.join('\n')
}

function getAllSectionsFlat(chapters: ParsedChapter[]): {
  section: ParsedSection
  chapterTitle: string
  slug: string
}[] {
  const flat: { section: ParsedSection; chapterTitle: string; slug: string }[] =
    []
  for (const ch of chapters) {
    for (const sec of ch.sections) {
      flat.push({
        section: sec,
        chapterTitle: ch.title,
        slug: slugify(sec.chapter, sec.sectionNumber),
      })
    }
  }
  return flat
}

function main() {
  console.log('📝 Generating MDX files from parsed chapters...')

  if (!fs.existsSync(INPUT_FILE)) {
    console.error(`❌ Input file not found: ${INPUT_FILE}`)
    console.error('   Run "npx tsx scripts/parse-chapters.ts" first.')
    process.exit(1)
  }

  const chapters: ParsedChapter[] = JSON.parse(
    fs.readFileSync(INPUT_FILE, 'utf-8')
  )

  const flatSections = getAllSectionsFlat(chapters)
  const chapterMeta: ChapterMeta[] = []
  let generated = 0

  for (let i = 0; i < flatSections.length; i++) {
    const { section, chapterTitle, slug } = flatSections[i]
    const prev =
      i > 0
        ? {
            slug: flatSections[i - 1].slug,
            title: flatSections[i - 1].section.title,
            section: flatSections[i - 1].section.sectionNumber,
          }
        : null
    const next =
      i < flatSections.length - 1
        ? {
            slug: flatSections[i + 1].slug,
            title: flatSections[i + 1].section.title,
            section: flatSections[i + 1].section.sectionNumber,
          }
        : null

    const mdx = generateMdx(section, chapterTitle, prev, next)

    const [chapterSlug, sectionSlug] = slug.split('/')
    const outputDir = path.join(OUTPUT_BASE, chapterSlug, sectionSlug)
    const outputFile = path.join(outputDir, 'page.mdx')

    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true })
    }

    fs.writeFileSync(outputFile, mdx, 'utf-8')
    generated++

    let chapterEntry = chapterMeta.find((c) => c.chapter === section.chapter)
    if (!chapterEntry) {
      chapterEntry = {
        chapter: section.chapter,
        title: chapterTitle,
        sections: [],
      }
      chapterMeta.push(chapterEntry)
    }

    chapterEntry.sections.push({
      section: section.sectionNumber,
      title: section.title,
      slug,
    })
  }

  chapterMeta.sort((a, b) => a.chapter - b.chapter)

  const existingChapters = JSON.parse(
    fs.readFileSync(CHAPTERS_JSON, 'utf-8')
  ) as { chapter: number; title: string; titleEs?: string }[]

  const mergedChapters = chapterMeta.map((ch) => {
    const existing = existingChapters.find((e) => e.chapter === ch.chapter)
    return {
      chapter: ch.chapter,
      title: ch.title,
      titleEs: existing?.titleEs,
      sections: ch.sections.map((sec) => {
        const existingCh = existingChapters.find(
          (e) => e.chapter === ch.chapter
        )
        const existingSec =
          existingCh && 'sections' in existingCh
            ? (
                existingCh as {
                  sections: { section: string; titleEs?: string }[]
                }
              ).sections.find((s) => s.section === sec.section)
            : undefined
        return {
          ...sec,
          titleEs: existingSec?.titleEs,
        }
      }),
    }
  })

  fs.writeFileSync(
    CHAPTERS_JSON,
    JSON.stringify(mergedChapters, null, 2),
    'utf-8'
  )

  console.log(`   ✅ Generated ${generated} MDX files`)
  console.log(`   ✅ Updated ${CHAPTERS_JSON}`)
  console.log('   Done!')
}

main()
