import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { TelegramProvider } from '@/components/providers/TelegramProvider'

const inter = Inter({ 
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({ 
  subsets: ['latin', 'cyrillic'],
  variable: '--font-playfair',
  weight: ['400', '700'],
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: 'Elite Bet - Ставки класса люкс',
  description: 'Присоединяйтесь к элитному сообществу профессионалов. Персональный консьерж-сервис, эксклюзивные условия и привилегии.',
  keywords: ['ставки', 'спорт', 'премиум', 'vip', 'элитные ставки'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <head>
        <script 
          src="https://telegram.org/js/telegram-web-app.js" 
          async
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        <TelegramProvider>
          {children}
        </TelegramProvider>
      </body>
    </html>
  )
}
