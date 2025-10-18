'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

interface TelegramUser {
  id: number
  first_name: string
  last_name?: string
  username?: string
  language_code?: string
  is_premium?: boolean
}

interface TelegramContextType {
  user: TelegramUser | null
  initDataUnsafe: any
  isReady: boolean
  webApp: any
}

const TelegramContext = createContext<TelegramContextType>({
  user: null,
  initDataUnsafe: null,
  isReady: false,
  webApp: null,
})

export const useTelegramContext = () => useContext(TelegramContext)

interface TelegramProviderProps {
  children: ReactNode
}

export function TelegramProvider({ children }: TelegramProviderProps) {
  const [webApp, setWebApp] = useState<any>(null)
  const [user, setUser] = useState<TelegramUser | null>(null)
  const [initDataUnsafe, setInitDataUnsafe] = useState<any>(null)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    // Проверяем, загружен ли Telegram WebApp
    const app = (window as any).Telegram?.WebApp
    
    if (app) {
      setWebApp(app)
      
      // Расширяем приложение на весь экран
      app.expand()
      
      // Устанавливаем цвета темы
      app.setHeaderColor('#000000')
      app.setBackgroundColor('#000000')
      
      // Получаем данные пользователя
      if (app.initDataUnsafe?.user) {
        setUser(app.initDataUnsafe.user)
        setInitDataUnsafe(app.initDataUnsafe)
      }
      
      // Готово!
      app.ready()
      setIsReady(true)
      
      console.log('Telegram WebApp initialized:', app)
    } else {
      // Если не в Telegram, используем моковые данные для разработки
      console.warn('Not running in Telegram WebApp environment')
      setIsReady(true)
    }
  }, [])

  return (
    <TelegramContext.Provider value={{ user, initDataUnsafe, isReady, webApp }}>
      {children}
    </TelegramContext.Provider>
  )
}
