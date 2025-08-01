import  './globals.css'
import type { Metadata }  from 'next'

export const metadata: Metadata = {
  title: 'BheAI English Center',
  description: 'Help improve your English skills by practicing with BheAI. Ideal for individuals looking to be employed as Call Assistants or IT Service Desk professionals to help them pass assessments and interviews. Practice your pronunciation skills with the Shadowing technique, and enhance your grammar and active listening skills',
  openGraph: {
    images: [
      {
        url: '/icon512_maskable.png', 
        alt: 'Description of the image'
      }
    ]
  }
}

export default async function RootLayout({children} :{ children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
        <head>
          <link
              rel="manifest"
              href="/manifest.json"
          />
        </head>
        <body>
          { children }
        </body>
    </html>
  )
}
