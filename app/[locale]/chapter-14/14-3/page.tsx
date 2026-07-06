import EnContent from '@/content/en/chapter-14/14-3.mdx'
import EsContent from '@/content/es/chapter-14/14-3.mdx'

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return locale === 'es' ? <EsContent /> : <EnContent />
}
