
Aromika Perfume — Telegram Mini App (Next.js)
- Каталог с фото флаконов (м/ж/уни), выбором объёмов и ценами
- Корзина с просмотром состава, удалением и изменением количества
- Дисклеймер «по мотивам»
- Отзывы, О компании
- Админ-панель (переключение наличия, экспорт products.json)
- Заказы отправляются в Telegram: pages/api/order.js (использует env либо встроенные значения)

ENV (рекомендуется задать в Vercel):
TELEGRAM_BOT_TOKEN=...
TELEGRAM_ADMIN_CHAT_ID=...
NEXT_PUBLIC_ADMIN_PASSWORD=...

Локально:
npm install
npm run dev


## Безопасная админ‑авторизация
- Серверная проверка пароля через `/api/auth`.
- Cookie `aromika_admin` (HTTP‑only) выдаётся на 8 часов.
- Переменная окружения: `ADMIN_PASSWORD` (только на сервере).

### Vercel → Environment Variables
- `TELEGRAM_BOT_TOKEN` = ваш токен
- `TELEGRAM_ADMIN_CHAT_ID` = ваш chat id
- `ADMIN_PASSWORD` = ваш пароль (например, `aromika2025`)
- `NEXT_PUBLIC_ADMIN_PASSWORD` больше **не используется**
