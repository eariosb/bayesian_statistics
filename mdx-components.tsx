import type { MDXComponents } from 'mdx/types'
import { CodeRunner } from '@/components/CodeRunner/CodeRunner'
import { Rethinking } from '@/components/Content/Rethinking'
import { Overthinking } from '@/components/Content/Overthinking'
import { Practice } from '@/components/Content/Practice'
import { TableOfContents } from '@/components/Content/TableOfContents'
import { MathBlock } from '@/components/Math/MathBlock'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    CodeRunner,
    Rethinking,
    Overthinking,
    Practice,
    TableOfContents,
    MathBlock,
  }
}
