# PRYSIAZHNIKOVA — сумки ручної роботи

Вітрина на React, TypeScript, Vite і Tailwind CSS. Каталог, фото та відео зберігаються в проєкті; замовлення — через Telegram. Мови: EN, UK, ES, FR.

## Локальний запуск

Потрібен Node.js 24. API-ключі та база даних не потрібні.

```sh
npm ci
npm run dev
```

## Перевірка та production

```sh
npm run lint
npm run build
npm start
```

Сайт: http://localhost:3000. Сервер слухає `0.0.0.0` та `PORT` (типово 3000), надає `/health` і підтримує маршрути SPA.

## Railway

Підключіть репозиторій `maximprysyazhnikov/craftbagsait`, гілку `main`, до сервісу Railway. `railway.json` задає збірку, запуск і healthcheck. У Networking створіть публічний домен. Підключення GitHub дає автоматичне розгортання після push у `main`.

Через Railway CLI:

```sh
railway login
railway link
railway up
railway domain
```

Фото й відео: `public/assets/aistudio/`. Каталог і контакти: `src/data/bags.ts`. Переклади: `src/i18n/translations.ts`.
