import './globals.css'
import { Sidebar } from '@/components/Sidebar'

export const metadata = {
  title: 'GENYON Capital Terminal',
  description: 'Radar • Gainers/Losers • Catalysts • Volume Spikes • Portfolio • Orders • Logs'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <Sidebar/>
          <main className="main">{children}</main>
        </div>
      </body>
    </html>
  )
}
