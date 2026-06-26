import { execSync } from 'child_process'

console.log('🚀 Generating content from PDF...\n')

const steps = [
  { name: 'Extract PDF', cmd: 'npx tsx scripts/extract-pdf.ts' },
  { name: 'Parse chapters', cmd: 'npx tsx scripts/parse-chapters.ts' },
  { name: 'Process content to MDX', cmd: 'npx tsx scripts/process-content.ts' },
]

for (const step of steps) {
  console.log(`\n--- ${step.name} ---`)
  try {
    execSync(step.cmd, { stdio: 'inherit', cwd: process.cwd() })
  } catch (err) {
    console.error(`❌ Failed at step: ${step.name}`)
    process.exit(1)
  }
}

console.log('\n✅ Content generation complete!')
