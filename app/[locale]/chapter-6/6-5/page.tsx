import EnContent from '@/content/en/chapter-6/6-5.mdx'
import EsContent from '@/content/es/chapter-6/6-5.mdx'

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return locale === 'es' ? <EsContent /> : <EnContent />
}
