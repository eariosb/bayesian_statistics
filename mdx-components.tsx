import type { MDXComponents } from 'mdx/types'
import { CodeRunner } from '@/components/CodeRunner/CodeRunner'
import { Rethinking } from '@/components/Content/Rethinking'
import { Overthinking } from '@/components/Content/Overthinking'
import { MathBlock } from '@/components/Math/MathBlock'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    CodeRunner,
    Rethinking,
    Overthinking,
    MathBlock,
  }
}
