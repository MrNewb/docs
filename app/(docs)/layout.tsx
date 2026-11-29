import { source } from '@/lib/source'
import { withFreeScripts } from '@/lib/sidebar'
import { DocsLayout } from 'fumadocs-ui/layouts/docs'
import { baseOptions } from '@/lib/layout.shared'
import type { ReactNode } from 'react'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout tree={withFreeScripts(source.getPageTree())} {...baseOptions()}>
      {children}
    </DocsLayout>
  )
}
