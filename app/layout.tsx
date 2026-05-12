import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Chrome Tab Automator — Schedule browser actions without code',
  description: 'Record browser actions and schedule them to run automatically at set intervals. Perfect for digital marketers, researchers, and data entry workers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="34cbe457-10de-4c73-86ff-baa7a00092de"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
