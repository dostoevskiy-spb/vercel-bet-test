import { NextRequest, NextResponse } from 'next/server'
import { checkChannelSubscription, validateTelegramWebAppData } from '@/lib/telegram'

export async function POST(req: NextRequest) {
  try {
    const { initData } = await req.json()

    const botToken = process.env.TELEGRAM_BOT_TOKEN
    const channelId = process.env.TELEGRAM_CHANNEL_ID

    if (!botToken || !channelId) {
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      )
    }

    // Валидируем данные от Telegram
    const isValid = validateTelegramWebAppData(initData, botToken)
    
    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid Telegram data' },
        { status: 401 }
      )
    }

    // Извлекаем user_id из initData
    const urlParams = new URLSearchParams(initData)
    const userDataString = urlParams.get('user')
    
    if (!userDataString) {
      return NextResponse.json(
        { error: 'User data not found' },
        { status: 400 }
      )
    }

    const userData = JSON.parse(userDataString)
    const userId = userData.id

    // Проверяем подписку на канал
    const isSubscribed = await checkChannelSubscription(
      userId,
      channelId,
      botToken
    )

    return NextResponse.json({
      isSubscribed,
      user: userData,
    })
  } catch (error) {
    console.error('Error checking subscription:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
