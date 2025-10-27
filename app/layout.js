import './global.css'

export const metadata = {
  title: 'AI Post Generator',
  description: 'Transform your learning into social media content',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
