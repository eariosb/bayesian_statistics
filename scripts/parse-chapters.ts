import fs from 'fs'
import path from 'path'

export interface ParsedSection {
  chapter: number
  sectionNumber: string
  title: string
  content: string
  codeBlocks: string[]
  mathBlocks: string[]
  rethinkingBlocks: string[]
  overthinkingBlocks: string[]
}

export interface ParsedChapter {
  chapter: number
  title: string
  sections: ParsedSection[]
}

const INPUT_FILE = path.join(process.cwd(), 'data', 'book.txt')
const OUTPUT_FILE = path.join(process.cwd(), 'data', 'parsed-chapters.json')

function cleanLine(line: string): string {
  return line.trim()
}

function isChapterHeading(line: string): boolean {
  return /^Chapter\s+\d+/i.test(line.trim())
}

function isSectionHeading(line: string): boolean {
  return /^\d+\.\d+\s/.test(line.trim())
}

function isRcodeBlock(line: string): boolean {
  return /^R code\s+\d+\.\d+/i.test(line.trim())
}

function isRethinkingBlock(line: string): boolean {
  return /^Rethinking\b/i.test(line.trim())
}

function isOverthinkingBlock(line: string): boolean {
  return /^Overthinking\b/i.test(line.trim())
}

function extractCodeBlocks(content: string): {
  content: string
  blocks: string[]
} {
  const blocks: string[] = []
  const codeBlockRegex = /```{r}\n([\s\S]*?)```/g
  const rcodeRegex =
    /R code\s+\d+\.\d+[\s\S]*?(?=\n\n[A-Z]|\nR code|\nRethinking|\nOverthinking|\n\d+\.\d+\s|$)/g

  let match: RegExpExecArray | null

  while ((match = codeBlockRegex.exec(content)) !== null) {
    blocks.push(match[1].trim())
  }

  while ((match = rcodeRegex.exec(content)) !== null) {
    const blockText = match[0]
    const lines = blockText.split('\n').slice(1)
    const code = lines.join('\n').trim()
    if (code) blocks.push(code)
  }

  const cleaned = content.replace(codeBlockRegex, '').replace(rcodeRegex, '')

  return { content: cleaned.trim(), blocks }
}

function extractMathBlocks(content: string): {
  content: string
  blocks: string[]
} {
  const blocks: string[] = []
  const displayMathRegex = /\$\$([\s\S]*?)\$\$/g
  const inlineMathRegex = /\$([^\n$]+)\$/g

  let match: RegExpExecArray | null

  while ((match = displayMathRegex.exec(content)) !== null) {
    blocks.push(`$$${match[1].trim()}$$`)
  }

  while ((match = inlineMathRegex.exec(content)) !== null) {
    if (match[1].length > 5) {
      blocks.push(`$${match[1].trim()}$`)
    }
  }

  return { content, blocks }
}

function extractSpecialBlocks(
  content: string,
  keyword: string
): { content: string; blocks: string[] } {
  const blocks: string[] = []
  const regex = new RegExp(
    `${keyword}\\b[\\s\\S]*?(?=\\n(Afterthought|Rethinking|Overthinking|\\d+\\.\\d+\\s|Chapter\\s+\\d+|$))`,
    'g'
  )

  let match: RegExpExecArray | null
  while ((match = regex.exec(content)) !== null) {
    const blockText = match[0].replace(new RegExp(`^${keyword}\\s*`), '').trim()
    if (blockText.length > 20) {
      blocks.push(blockText)
    }
  }

  const cleaned = content.replace(regex, '')
  return { content: cleaned.trim(), blocks }
}

function parseChapters(text: string): ParsedChapter[] {
  const lines = text.split('\n')
  const chapters: ParsedChapter[] = []
  let currentChapter: ParsedChapter | null = null
  let currentSection: ParsedSection | null = null
  let buffer: string[] = []

  for (let i = 0; i < lines.length; i++) {
    const line = cleanLine(lines[i])

    if (isChapterHeading(line)) {
      if (currentSection && currentChapter) {
        currentSection.content = buffer.join('\n').trim()
        const { content, blocks } = extractCodeBlocks(currentSection.content)
        currentSection.content = content
        currentSection.codeBlocks = blocks
        const mathResult = extractMathBlocks(currentSection.content)
        currentSection.mathBlocks = mathResult.blocks
        const rethinkingResult = extractSpecialBlocks(
          currentSection.content,
          'Rethinking'
        )
        currentSection.content = rethinkingResult.content
        currentSection.rethinkingBlocks = rethinkingResult.blocks
        const overthinkingResult = extractSpecialBlocks(
          rethinkingResult.content,
          'Overthinking'
        )
        currentSection.content = overthinkingResult.content
        currentSection.overthinkingBlocks = overthinkingResult.blocks
        currentChapter.sections.push(currentSection)
      }
      buffer = []

      const chapterMatch = line.match(/Chapter\s+(\d+)/i)
      const chapterNum = chapterMatch
        ? parseInt(chapterMatch[1])
        : chapters.length + 1
      const titleLine = lines[i + 1] ? cleanLine(lines[i + 1]) : line
      currentChapter = {
        chapter: chapterNum,
        title: titleLine || `Chapter ${chapterNum}`,
        sections: [],
      }
      chapters.push(currentChapter)
      i++
      continue
    }

    if (isSectionHeading(line) && currentChapter) {
      if (currentSection) {
        currentSection.content = buffer.join('\n').trim()
        const { content, blocks } = extractCodeBlocks(currentSection.content)
        currentSection.content = content
        currentSection.codeBlocks = blocks
        const mathResult = extractMathBlocks(currentSection.content)
        currentSection.mathBlocks = mathResult.blocks
        const rethinkingResult = extractSpecialBlocks(
          currentSection.content,
          'Rethinking'
        )
        currentSection.content = rethinkingResult.content
        currentSection.rethinkingBlocks = rethinkingResult.blocks
        const overthinkingResult = extractSpecialBlocks(
          rethinkingResult.content,
          'Overthinking'
        )
        currentSection.content = overthinkingResult.content
        currentSection.overthinkingBlocks = overthinkingResult.blocks
        currentChapter.sections.push(currentSection)
      }
      buffer = []

      const sectionMatch = line.match(/^(\d+\.\d+)\s+(.*)/)
      currentSection = {
        chapter: currentChapter.chapter,
        sectionNumber: sectionMatch ? sectionMatch[1] : '',
        title: sectionMatch ? sectionMatch[2] : line,
        content: '',
        codeBlocks: [],
        mathBlocks: [],
        rethinkingBlocks: [],
        overthinkingBlocks: [],
      }
      continue
    }

    if (currentSection || currentChapter) {
      buffer.push(lines[i])
    }
  }

  if (currentSection && currentChapter) {
    currentSection.content = buffer.join('\n').trim()
    const { content, blocks } = extractCodeBlocks(currentSection.content)
    currentSection.content = content
    currentSection.codeBlocks = blocks
    const mathResult = extractMathBlocks(currentSection.content)
    currentSection.mathBlocks = mathResult.blocks
    const rethinkingResult = extractSpecialBlocks(
      currentSection.content,
      'Rethinking'
    )
    currentSection.content = rethinkingResult.content
    currentSection.rethinkingBlocks = rethinkingResult.blocks
    const overthinkingResult = extractSpecialBlocks(
      rethinkingResult.content,
      'Overthinking'
    )
    currentSection.content = overthinkingResult.content
    currentSection.overthinkingBlocks = overthinkingResult.blocks
    currentChapter.sections.push(currentSection)
  }

  return chapters
}

function main() {
  console.log('📋 Parsing chapters from extracted text...')

  if (!fs.existsSync(INPUT_FILE)) {
    console.error(`❌ Input file not found: ${INPUT_FILE}`)
    console.error('   Run "npx tsx scripts/extract-pdf.ts" first.')
    process.exit(1)
  }

  const text = fs.readFileSync(INPUT_FILE, 'utf-8')
  const chapters = parseChapters(text)

  const totalSections = chapters.reduce(
    (sum, ch) => sum + ch.sections.length,
    0
  )
  console.log(`   Chapters found: ${chapters.length}`)
  console.log(`   Sections found: ${totalSections}`)

  chapters.forEach((ch) => {
    console.log(
      `   Chapter ${ch.chapter}: ${ch.title} (${ch.sections.length} sections)`
    )
  })

  const outputDir = path.dirname(OUTPUT_FILE)
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true })
  }

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(chapters, null, 2), 'utf-8')
  console.log(`   Output: ${OUTPUT_FILE}`)
  console.log('   Done!')
}

main()
