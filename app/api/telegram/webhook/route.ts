import { NextRequest, NextResponse } from 'next/server'

/**
 * Webhook для обработки событий от Telegram бота
 * Настраивается в production для получения обновлений от бота
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    
    console.log('Telegram webhook received:', body)

    // Здесь можно обрабатывать различные события:
    // - Новые подписчики канала
    // - Команды боту
    // - Отписки и т.д.

    if (body.message) {
      const chatId = body.message.chat.id
      const text = body.message.text

      // Пример: ответ на команду /start
      if (text === '/start') {
        await sendMessage(chatId, 'Добро пожаловать в Elite Bet! 👑')
      }
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

async function sendMessage(chatId: number, text: string) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN
  
  if (!botToken) return

  try {
    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
      }),
    })
  } catch (error) {
    console.error('Error sending message:', error)
  }
}
