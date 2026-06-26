import createMDX from '@next/mdx'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  webpack: (config) => {
    config.resolve.alias.canvas = false
    return config
  },
}

const withMDX = createMDX({
  options: {
    remarkPlugins: [import('remark-math')],
    rehypePlugins: [import('rehype-katex')],
  },
})

export default withMDX(nextConfig)
