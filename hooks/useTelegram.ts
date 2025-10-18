'use client'

import { useTelegramContext } from '@/components/providers/TelegramProvider'

export function useTelegram() {
  const { user, initDataUnsafe, isReady, webApp } = useTelegramContext()

  const openTelegramLink = (url: string) => {
    if (webApp) {
      webApp.openTelegramLink(url)
    } else {
      window.open(url, '_blank')
    }
  }

  const openLink = (url: string) => {
    if (webApp) {
      webApp.openLink(url)
    } else {
      window.open(url, '_blank')
    }
  }

  const showAlert = (message: string) => {
    if (webApp) {
      webApp.showAlert(message)
    } else {
      alert(message)
    }
  }

  const showConfirm = (message: string, callback: (confirmed: boolean) => void) => {
    if (webApp) {
      webApp.showConfirm(message, callback)
    } else {
      const confirmed = confirm(message)
      callback(confirmed)
    }
  }

  const close = () => {
    if (webApp) {
      webApp.close()
    }
  }

  const sendData = (data: string) => {
    if (webApp) {
      webApp.sendData(data)
    }
  }

  return {
    user,
    initDataUnsafe,
    isReady,
    webApp,
    openTelegramLink,
    openLink,
    showAlert,
    showConfirm,
    close,
    sendData,
  }
}
