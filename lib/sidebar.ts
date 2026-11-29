import { createElement } from 'react'
import { IconGift } from '@tabler/icons-react'
import type { Folder, Node, Root } from 'fumadocs-core/page-tree'
import { KEPT_OUT, freeSlugs } from '@/lib/free'

function slugOf(node: Node): string | null {
  if (node.type !== 'folder') return null
  const url = node.index?.url ?? firstUrl(node.children)
  return url ? url.split('/').filter(Boolean)[0] ?? null : null
}

function firstUrl(nodes: Node[]): string | null {
  for (const node of nodes) {
    if (node.type === 'page') return node.url
    if (node.type === 'folder') {
      const url = node.index?.url ?? firstUrl(node.children)
      if (url) return url
    }
  }
  return null
}

/** Moves the free scripts into one collapsed folder, placed after the scripts that stay at the top. */
export function withFreeScripts(tree: Root): Root {
  const free: Node[] = []
  const rest: Node[] = []
  for (const node of tree.children) {
    const slug = slugOf(node)
    if (slug && freeSlugs.has(slug)) free.push(node)
    else rest.push(node)
  }
  if (free.length === 0) return tree

  const group: Folder = {
    type: 'folder',
    $id: 'free-scripts',
    name: 'Free scripts',
    icon: createElement(IconGift, { size: 16, stroke: 1.5 }),
    defaultOpen: false,
    children: free,
  }

  let at = -1
  rest.forEach((node, i) => {
    const slug = slugOf(node)
    if (slug && KEPT_OUT.has(slug)) at = i
  })
  if (at === -1) at = rest.findIndex((node) => node.type === 'separator') - 1
  rest.splice(at + 1, 0, group)
  return { ...tree, children: rest }
}
