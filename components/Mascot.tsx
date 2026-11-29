'use client'

import { usePathname } from 'next/navigation'

const MASCOTS = 4

// Same page, same taco: the pick comes from the address, so it never changes between visits or renders.
function pick(path: string) {
  let hash = 0
  for (let i = 0; i < path.length; i++) hash = (hash * 31 + path.charCodeAt(i)) >>> 0
  return (hash % MASCOTS) + 1
}

export function Mascot() {
  const pathname = usePathname() ?? '/'
  const n = pick(pathname)

  return (
    <img
      key={n}
      className="page-mascot"
      src={`/docs/images/mascot/taco-${n}.webp`}
      alt=""
      aria-hidden="true"
      decoding="async"
    />
  )
}
