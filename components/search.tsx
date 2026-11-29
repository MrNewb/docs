'use client'

import {
  SearchDialog as Dialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
  type SharedProps,
} from 'fumadocs-ui/components/dialog/search'
import { useDocsSearch } from 'fumadocs-core/search/client'
import { oramaStaticClient } from 'fumadocs-core/search/client/orama-static'
import { create } from '@orama/orama'
import { useI18n } from 'fumadocs-ui/contexts/i18n'
import { resources } from '@/lib/resources'

// The site is served under /docs, so the exported search index lives at /docs/api/search.
const SEARCH_INDEX = '/docs/api/search'

// Shown before anything is typed, so the dialog is never an empty box.
const suggestions = Object.entries(resources).map(([slug, name]) => ({
  id: slug,
  type: 'page' as const,
  content: name,
  url: `/${slug}`,
}))

function initOrama() {
  return create({
    schema: { _: 'string' },
    language: 'english',
  })
}

export function SearchDialog(props: SharedProps) {
  const { locale } = useI18n()
  const { search, setSearch, query } = useDocsSearch({
    client: oramaStaticClient({
      from: SEARCH_INDEX,
      initOrama,
      locale,
    }),
  })

  const items = search.trim() === '' ? suggestions : query.data !== 'empty' ? query.data : null

  return (
    <Dialog search={search} onSearchChange={setSearch} isLoading={query.isLoading} {...props}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList items={items} />
      </SearchDialogContent>
    </Dialog>
  )
}
