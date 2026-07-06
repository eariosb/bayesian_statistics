import Image from 'next/image'
import type { Locale } from '@/types'

interface FooterProps {
  locale: Locale
}

export function Footer({ locale }: FooterProps) {
  const isEs = locale === 'es'

  return (
    <footer className="bg-bg-secondary/50 border-t border-border px-md py-xs lg:px-lg">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-xs text-xs text-text-secondary">
        <Image
          src="/favicon.ico"
          alt="Statistical Rethinking"
          width={12}
          height={12}
          className="shrink-0"
        />
        <span className="font-medium">Statistical Rethinking Interactive</span>
        <span className="text-text-secondary/50">·</span>
        <span>
          {isEs ? 'Libro: Richard McElreath' : 'Book: Richard McElreath'}
        </span>
        <span className="text-text-secondary/50">·</span>
        <span>
          Dev: <span className="font-medium text-text">Esneider Ríos</span>
        </span>
        <span className="text-text-secondary/50">·</span>
        <span>
          {isEs
            ? 'Estadístico UNAL - Medellín'
            : 'Statistician UNAL - Medellín'}
        </span>
        <span className="text-text-secondary/50">·</span>
        <a
          href="mailto:eariosb@unal.edu.co"
          className="transition-colors hover:text-accent"
        >
          eariosb@unal.edu.co
        </a>
        <span className="text-text-secondary/50">·</span>
        <a
          href="https://wa.me/573044575399"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-accent"
        >
          +57 304 457 5399
        </a>
      </div>
    </footer>
  )
}
