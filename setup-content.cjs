const fs = require('fs')
const path = require('path')

const root = process.cwd()
const baseDir = path.join(root, 'app', '[locale]')
const enDir = path.join(root, 'content', 'en')
const esDir = path.join(root, 'content', 'es')

function walk(dir) {
  const results = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...walk(full))
    } else if (entry.name === 'page.mdx') {
      results.push(full)
    }
  }
  return results
}

const files = walk(baseDir)
let moved = 0

for (const filePath of files) {
  const rel = path.relative(path.join(baseDir), filePath)
  const parts = rel.split(path.sep)
  const chapterDir = parts[0]
  const sectionDir = parts[1]

  const enDest = path.join(enDir, chapterDir, sectionDir + '.mdx')
  const esDest = path.join(esDir, chapterDir, sectionDir + '.mdx')

  fs.mkdirSync(path.dirname(enDest), { recursive: true })
  fs.mkdirSync(path.dirname(esDest), { recursive: true })

  const content = fs.readFileSync(filePath, 'utf-8')

  fs.writeFileSync(enDest, content, 'utf-8')
  fs.writeFileSync(esDest, content, 'utf-8')

  moved++
  console.log('Copied: ' + chapterDir + '/' + sectionDir)
}

console.log('\nTotal: ' + moved + ' files copied to content/en and content/es')
