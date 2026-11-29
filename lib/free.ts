import { resources } from '@/lib/resources'

// These stay at the top of the sidebar and are not part of the free group.
export const KEPT_OUT = new Set(['newb_bridge', 'mrnewbvehiclekeys', 'mrnewbbeekeeping', 'mrnewbprescriptions', 'mrnewbdigitalpets'])
const NOT_SCRIPTS = new Set(['partners', 'getting-started'])

// Every script that sits in the "Free scripts" sidebar group.
export const freeSlugs = new Set(
  Object.keys(resources).filter((slug) => !KEPT_OUT.has(slug) && !NOT_SCRIPTS.has(slug)),
)
