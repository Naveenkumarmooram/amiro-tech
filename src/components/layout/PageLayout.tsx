import type { ReactNode } from 'react'
import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { useMotion } from './useMotion'

type PageLayoutProps = { activePath?: string; children?: ReactNode; className?: string }

export function PageLayout({ activePath = '/', children, className }: PageLayoutProps) {
  useMotion()
  return (
    <div className={['app-shell', className].filter(Boolean).join(' ')}>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Navbar activePath={activePath} />
      <main className="app-shell__main" id="main-content" tabIndex={-1}>{children}</main>
      <Footer />
    </div>
  )
}
