export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'es' }]
}

export default async function Chapter15Page({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  const content =
    locale === 'es'
      ? {
          title: 'Horóscopos',
          intro:
            'El Capítulo 15 es el capítulo final del libro. No contiene secciones técnicas, sino una reflexión sobre el proceso de modelado estadístico y cómo aplicar los principios aprendidos en situaciones reales.',
          points: [
            'Los modelos son herramientas, no verdades. Úsalos para pensar, no para reemplazar el pensamiento.',
            'La inferencia bayesiana es un marco para actualizar creencias, no un algoritmo para producir certezas.',
            'El modelado multinivel y la comparación de modelos son prácticas iterativas, no pasos únicos.',
            'La honestidad sobre la incertidumbre es la principal virtud del enfoque bayesiano.',
          ],
        }
      : {
          title: 'Horoscopes',
          intro:
            'Chapter 15 is the final chapter of the book. It contains no technical sections, but rather a reflection on the process of statistical modeling and how to apply the principles learned in real-world situations.',
          points: [
            'Models are tools, not truths. Use them to think, not to replace thinking.',
            'Bayesian inference is a framework for updating beliefs, not an algorithm for producing certainties.',
            'Multilevel modeling and model comparison are iterative practices, not one-time steps.',
            'Honesty about uncertainty is the chief virtue of the Bayesian approach.',
          ],
        }

  return (
    <div className="prose prose-lg max-w-none dark:prose-invert">
      <h1>15. {content.title}</h1>
      <p>{content.intro}</p>
      <h2>{locale === 'es' ? 'Principios clave' : 'Key principles'}</h2>
      <ul>
        {content.points.map((point, i) => (
          <li key={i}>{point}</li>
        ))}
      </ul>
      <p className="mt-lg text-text-secondary">
        {locale === 'es'
          ? 'Este capítulo no tiene secciones interactivas. Explora los capítulos anteriores para contenido práctico.'
          : 'This chapter has no interactive sections. Explore previous chapters for hands-on content.'}
      </p>
    </div>
  )
}
