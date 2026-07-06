import EnContent from '@/content/en/chapter-11/11-4.mdx'
import EsContent from '@/content/es/chapter-11/11-4.mdx'

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return locale === 'es' ? <EsContent /> : <EnContent />
}
