# 👑 Elite Bet - Премиум сайт ставок на спорт

Эксклюзивный веб-сайт для ставок на спорт с интеграцией Telegram Mini App и проверкой подписки на канал.

## ✨ Особенности

- 🎨 **Премиум дизайн** - роскошный золотой дизайн с анимациями
- 📱 **Telegram Mini App** - полная интеграция с Telegram
- 🔐 **Проверка подписки** - автоматическая проверка подписки на канал
- ⚡ **Next.js 14** - современный фреймворк с App Router
- 🎯 **TypeScript** - типобезопасный код
- 🎭 **TailwindCSS** - утилитарные стили
- 🚀 **Vercel Ready** - готов к деплою за секунды

## 🚀 Быстрый старт

### 1. Установка зависимостей

```bash
npm install
# или
yarn install
```

### 2. Настройка Telegram бота

#### Создайте бота через @BotFather:
1. Откройте @BotFather в Telegram
2. Отправьте команду `/newbot`
3. Следуйте инструкциям, выберите имя и username
4. Сохраните токен бота

#### Создайте Web App:
1. В @BotFather отправьте `/newapp`
2. Выберите вашего бота
3. Заполните информацию о приложении
4. Укажите URL: `https://ваш-домен.vercel.app`

### 3. Настройте переменные окружения

Создайте файл `.env.local`:

```bash
cp .env.local.example .env.local
```

Заполните переменные:

```env
TELEGRAM_BOT_TOKEN=ваш_токен_бота
TELEGRAM_CHANNEL_ID=@ваш_канал
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Запуск в разработке

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000)

## 📦 Деплой на Vercel

### Автоматический деплой:

1. Загрузите проект на GitHub
2. Зайдите на [vercel.com](https://vercel.com)
3. Нажмите "Import Project"
4. Выберите ваш репозиторий
5. Добавьте переменные окружения в настройках
6. Нажмите "Deploy"

### Через CLI:

```bash
npm install -g vercel
vercel
```

## 🔧 Структура проекта

```
elite-bet/
├── app/
│   ├── api/
│   │   └── telegram/          # API endpoints для Telegram
│   │       ├── check-subscription/
│   │       ├── validate/
│   │       └── webhook/
│   ├── globals.css            # Глобальные стили
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Главная страница
├── components/
│   ├── providers/
│   │   └── TelegramProvider.tsx  # Telegram context
│   ├── GoldParticles.tsx      # Анимация долларов
│   ├── Header.tsx             # Шапка сайта
│   └── Hero.tsx               # Главный экран
├── hooks/
│   └── useTelegram.ts         # Хук для работы с Telegram
├── lib/
│   └── telegram.ts            # Утилиты для Telegram API
└── public/                    # Статические файлы
```

## 🎯 API Endpoints

### POST `/api/telegram/check-subscription`
Проверяет подписку пользователя на канал.

**Request:**
```json
{
  "initData": "telegram_init_data_string"
}
```

**Response:**
```json
{
  "isSubscribed": true,
  "user": {
    "id": 123456,
    "first_name": "Иван",
    "username": "ivan"
  }
}
```

### POST `/api/telegram/validate`
Валидирует данные от Telegram WebApp.

### POST `/api/telegram/webhook`
Webhook для получения обновлений от Telegram бота.

## 🔐 Безопасность

- ✅ Валидация всех данных от Telegram
- ✅ Проверка HMAC подписи
- ✅ Переменные окружения для секретов
- ✅ TypeScript для типобезопасности

## 🎨 Кастомизация

### Изменить цвета:

Отредактируйте `tailwind.config.ts`:

```ts
colors: {
  gold: {
    DEFAULT: '#d4af37',  // Ваш цвет
    light: '#f4d03f',
    dark: '#b8941f',
  },
}
```

### Изменить анимации:

Отредактируйте `tailwind.config.ts` в секции `keyframes`.

## 📱 Тестирование в Telegram

1. Откройте вашего бота в Telegram
2. Нажмите на кнопку Web App (если настроена)
3. Или используйте команду боту с inline кнопкой:

```
/start
```

## 🐛 Отладка

### Проблемы с Telegram WebApp:

Проверьте консоль браузера:
```javascript
console.log(window.Telegram.WebApp)
```

### Проблемы с подпиской:

Убедитесь, что:
- Бот добавлен в канал как администратор
- ID канала указан правильно (с @ или -100...)
- Токен бота корректный

## 📚 Документация

- [Next.js](https://nextjs.org/docs)
- [Telegram Mini Apps](https://core.telegram.org/bots/webapps)
- [TailwindCSS](https://tailwindcss.com/docs)
- [Vercel](https://vercel.com/docs)

## 📄 Лицензия

MIT

## 👨‍💻 Автор

Создано с 💛 для ставок класса люкс
