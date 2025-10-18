import crypto from 'crypto'

/**
 * Проверяет валидность данных от Telegram WebApp
 */
export function validateTelegramWebAppData(
  initData: string,
  botToken: string
): boolean {
  const urlParams = new URLSearchParams(initData)
  const hash = urlParams.get('hash')
  urlParams.delete('hash')
  
  if (!hash) return false

  const dataCheckString = Array.from(urlParams.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join('\n')

  const secretKey = crypto
    .createHmac('sha256', 'WebAppData')
    .update(botToken)
    .digest()

  const calculatedHash = crypto
    .createHmac('sha256', secretKey)
    .update(dataCheckString)
    .digest('hex')

  return calculatedHash === hash
}

/**
 * Проверяет подписку пользователя на канал
 */
export async function checkChannelSubscription(
  userId: number,
  channelId: string,
  botToken: string
): Promise<boolean> {
  try {
    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/getChatMember?chat_id=${channelId}&user_id=${userId}`
    )
    
    const data = await response.json()
    
    if (!data.ok) {
      console.error('Telegram API error:', data)
      return false
    }

    const status = data.result?.status
    
    // Разрешенные статусы: creator, administrator, member
    return ['creator', 'administrator', 'member'].includes(status)
  } catch (error) {
    console.error('Error checking subscription:', error)
    return false
  }
}

/**
 * Получает информацию о пользователе
 */
export async function getTelegramUser(
  userId: number,
  botToken: string
) {
  try {
    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/getChat?chat_id=${userId}`
    )
    
    const data = await response.json()
    
    if (!data.ok) {
      console.error('Telegram API error:', data)
      return null
    }

    return data.result
  } catch (error) {
    console.error('Error getting user:', error)
    return null
  }
}
