# Deployment

Этот проект можно запускать в продакшн-режиме с помощью Docker и `docker compose`.

## Готовые сервисы

- `cms` — Strapi CMS, доступен на `http://localhost:1337`
- `web` — Next.js фронтенд, доступен на `http://localhost:3000`

## Запуск

1. Скопируйте пример env-файлов:

```bash
cp cms/.env.example cms/.env
cp web/.env.example web/.env
```

2. Запустите сборку и поднимите контейнеры:

```bash
docker compose up --build
```

3. Откройте браузер:

- Фронтенд: `http://localhost:3000`
- CMS: `http://localhost:1337`

## Переменные окружения

- `NEXT_PUBLIC_STRAPI_URL` в `web` должен указывать на ваш публичный Strapi backend.
- В Docker-режиме он уже настроен на `http://cms:1337`.

## Примечания

- Если вы хотите развернуть фронтенд отдельно (например на Vercel), задайте `NEXT_PUBLIC_STRAPI_URL` в настройках хоста.
- Для реального продакшн-развертывания CMS рекомендуем подключить внешний базу данных и настроить секреты через переменные окружения.
