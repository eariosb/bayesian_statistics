import EnContent from '@/content/en/chapter-5/5-7.mdx'
import EsContent from '@/content/es/chapter-5/5-7.mdx'

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return locale === 'es' ? <EsContent /> : <EnContent />
}
