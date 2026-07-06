import { SectionShell } from '@/components/Layout/SectionShell'

export default function ChapterLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <SectionShell>{children}</SectionShell>
}
