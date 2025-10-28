import './globals.css'

export const metadata = {
  title: 'Pomofocus - Pomodoro Timer',
  description: 'A web-based Pomodoro timer to help you focus',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
