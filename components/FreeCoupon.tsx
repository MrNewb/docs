'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { freeSlugs } from '@/lib/free'

const CODE = 'NEWCUSTOMER10'

// Shown on the free scripts only, pinned in the corner while you scroll.
export function FreeCoupon() {
  const pathname = usePathname() ?? '/'
  const [copied, setCopied] = useState(false)
  const slug = pathname.split('/').filter(Boolean)[0]
  if (!slug || !freeSlugs.has(slug)) return null

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CODE)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // clipboard blocked: the code is still on screen to copy by hand
    }
  }

  return (
    <div className="free-coupon">
      <span className="free-coupon-label">Feed the taco</span>
      <button type="button" className="free-coupon-code" onClick={copy} title="Copy the code">
        <code>{CODE}</code>
        <span className="free-coupon-copy">{copied ? 'Copied' : 'Copy'}</span>
      </button>
      <span className="free-coupon-note">
        10% off a purchase on a paid script. Every purchase helps feed this taco. Yes, he eats tacos. No, we don’t talk about it.
      </span>
    </div>
  )
}
