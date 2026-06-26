import fs from 'fs'
import path from 'path'
import pdfParse from 'pdf-parse'

const PDF_PATH = path.join(process.cwd(), 'content', 'RM-StatRethink-Bayes.pdf')
const OUTPUT_DIR = path.join(process.cwd(), 'data')
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'book.txt')

async function extractPdf() {
  console.log('📖 Extracting text from PDF...')
  console.log(`   Source: ${PDF_PATH}`)

  const pdfBuffer = fs.readFileSync(PDF_PATH)
  const data = await pdfParse(pdfBuffer)

  console.log(`   Pages: ${data.numpages}`)
  console.log(`   Characters: ${data.text.length}`)

  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true })
  }

  let cleanedText = data.text

  cleanedText = cleanedText
    .replace(/\r\n/g, '\n')
    .replace(/\n{4,}/g, '\n\n\n')
    .replace(/Statistical Rethinking/g, 'Statistical Rethinking')
    .replace(/Richard McElreath/g, 'Richard McElreath')

  fs.writeFileSync(OUTPUT_FILE, cleanedText, 'utf-8')
  console.log(`   Output: ${OUTPUT_FILE}`)
  console.log(`   Done! ${cleanedText.length} characters extracted.`)

  return cleanedText
}

extractPdf().catch((err) => {
  console.error('❌ Error extracting PDF:', err)
  process.exit(1)
})
