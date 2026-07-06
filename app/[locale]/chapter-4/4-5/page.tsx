import EnContent from '@/content/en/chapter-4/4-5.mdx'
import EsContent from '@/content/es/chapter-4/4-5.mdx'

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return locale === 'es' ? <EsContent /> : <EnContent />
}
