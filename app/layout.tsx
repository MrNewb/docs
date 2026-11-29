import '@fontsource-variable/inter'
import type { ReactNode } from 'react'
import { FallingTaco } from '@/components/FallingTaco'
import { FreeCoupon } from '@/components/FreeCoupon'
import { Mascot } from '@/components/Mascot'
import { Provider } from '@/components/provider'
import { YouTubeBridge } from '@/components/YouTubeBridge'
import './global.css'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <a className="skip-link" href="#nd-page">
          Skip to content
        </a>
        <YouTubeBridge />
        <FallingTaco />
        <Mascot />
        <FreeCoupon />
        <Provider>{children}</Provider>
      </body>
    </html>
  )
}
