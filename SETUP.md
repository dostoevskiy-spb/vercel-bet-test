# 🚀 Пошаговая настройка Elite Bet

## Шаг 1: Установка зависимостей

```bash
npm install
```

## Шаг 2: Создание Telegram бота

### 2.1. Создайте бота
1. Откройте @BotFather в Telegram
2. Отправьте `/newbot`
3. Придумайте имя: `Elite Bet`
4. Придумайте username: `elitebet_bot` (должен заканчиваться на _bot)
5. **СОХРАНИТЕ ТОКЕН** - он выглядит так: `1234567890:ABCdefGHIjklMNOpqrsTUVwxyz`

### 2.2. Настройте команды (опционально)
```
/setcommands
/start - Начать работу
/help - Помощь
/subscribe - Подписаться на канал
```

### 2.3. Создайте Web App
1. Отправьте `/newapp` в @BotFather
2. Выберите вашего бота
3. Заполните:
   - Title: `Elite Bet`
   - Description: `Премиум ставки на спорт`
   - Photo: загрузите картинку (512x512px)
   - Demo GIF: опционально
   - Short name: `elitebet` (латиница, маленькие буквы)

## Шаг 3: Создание канала

1. Создайте публичный канал в Telegram
2. Настройте его:
   - Название: `Elite Bet VIP`
   - Ссылка: `@elitebet_vip`
3. **Добавьте вашего бота как администратора канала**
   - Откройте канал → Администраторы → Добавить
   - Найдите своего бота
   - Дайте права: "Управление участниками" (Member Management)

## Шаг 4: Настройка .env.local

Откройте файл `.env.local` и замените:

```env
TELEGRAM_BOT_TOKEN=1234567890:ABCdefGHIjklMNOpqrsTUVwxyz
TELEGRAM_CHANNEL_ID=@elitebet_vip
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Шаг 5: Запуск

```bash
npm run dev
```

Откройте http://localhost:3000

## Шаг 6: Тестирование в Telegram

### Локальное тестирование (через ngrok):

1. Установите ngrok:
```bash
npm install -g ngrok
```

2. Запустите туннель:
```bash
ngrok http 3000
```

3. Скопируйте HTTPS URL (например: `https://abc123.ngrok.io`)

4. Отправьте боту в @BotFather:
```
/editapp
# Выберите бота → Web App
# Вставьте URL: https://abc123.ngrok.io
```

5. Откройте вашего бота в Telegram и нажмите на Web App

## Шаг 7: Деплой на Vercel

### 7.1. Подготовка
1. Создайте репозиторий на GitHub
2. Загрузите код:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_REPO_URL
git push -u origin main
```

### 7.2. Деплой
1. Зайдите на vercel.com
2. Нажмите "New Project"
3. Импортируйте репозиторий
4. Добавьте Environment Variables:
   - `TELEGRAM_BOT_TOKEN`
   - `TELEGRAM_CHANNEL_ID`
   - `NEXT_PUBLIC_APP_URL` (будет https://ваш-проект.vercel.app)
5. Deploy!

### 7.3. Обновите URL в боте
После деплоя:
1. Скопируйте URL от Vercel
2. Отправьте в @BotFather:
```
/editapp
# Вставьте production URL
```

## Шаг 8: Настройка webhook (опционально)

Для получения уведомлений от Telegram:

```bash
curl -X POST "https://api.telegram.org/botВАШ_ТОКЕН/setWebhook" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://ваш-домен.vercel.app/api/telegram/webhook"}'
```

## 🎉 Готово!

Теперь у вас работает:
- ✅ Премиум сайт
- ✅ Интеграция с Telegram
- ✅ Проверка подписки на канал
- ✅ API endpoints
- ✅ Автодеплой на Vercel

## 🐛 Решение проблем

### Ошибка "Invalid bot token"
- Проверьте токен в `.env.local`
- Убедитесь, что нет пробелов

### Подписка не проверяется
- Убедитесь, что бот - админ канала
- Проверьте ID канала (должен начинаться с @ или -100)
- Дайте боту права "Member Management"

### Web App не открывается
- URL должен быть HTTPS (в production)
- Для локальной разработки используйте ngrok
- Проверьте, что short name указан правильно

## 📞 Поддержка

Если что-то не работает:
1. Проверьте консоль браузера (F12)
2. Проверьте логи Vercel
3. Проверьте настройки бота в @BotFather
