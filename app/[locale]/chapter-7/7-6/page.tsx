import EnContent from '@/content/en/chapter-7/7-6.mdx'
import EsContent from '@/content/es/chapter-7/7-6.mdx'

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return locale === 'es' ? <EsContent /> : <EnContent />
}
