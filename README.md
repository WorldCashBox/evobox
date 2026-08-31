# EVOBOX — корпоративный сайт

Production-ready лендинг и многостраничный сайт для **EVOBOX** (evobox.ru): официальные данные по кассам **Эвотор** (каталог, цены «от», ссылки на evotor.ru), блоки услуг партнёра на главной и заявки с отправкой на email. Архитектура рассчитана на последующее подключение CRM SBIS.

## Стек

- Next.js 14 (App Router), React 18, TypeScript
- Tailwind CSS, компоненты в духе shadcn (Radix Slot, Checkbox, Label)
- React Hook Form + Zod
- Nodemailer (SMTP)

## Установка и запуск

```bash
npm install
cp .env.example .env.local
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

Сборка:

```bash
npm run build
npm start
```

## Docker

### Установка Docker (Windows)

1. Установите [Docker Desktop for Windows](https://docs.docker.com/desktop/setup/install/windows-install/) (WSL 2 или Hyper-V — см. требования на странице документации).
2. Запустите Docker Desktop и дождитесь статуса «Running».

### Сборка образа

Из корня проекта:

```bash
docker build -t evobox:latest .
```

### Запуск через Compose

Переменные для контейнера читаются из **`docker.env`** (в репозитории уже есть безопасные значения по умолчанию). При необходимости отредактируйте файл или добавьте SMTP/SBIS.

```bash
docker compose build
docker compose up
```

Сайт: [http://localhost:3000](http://localhost:3000). Остановка: `Ctrl+C` или `docker compose down`.

Образ собирается в режиме Next.js **`output: "standalone"`** — в контейнер попадает только необходимое для `node server.js`.

## Переменные окружения

Скопируйте `.env.example` в `.env.local` и заполните:

| Переменная | Назначение |
|------------|------------|
| `NEXT_PUBLIC_SITE_URL` | Полный URL сайта (canonical, sitemap, OG) |
| `LEAD_RECEIVER_EMAIL` | Ящик для входящих заявок |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Параметры SMTP |
| `SMTP_FROM` | Адрес отправителя (если пусто — используется `SMTP_USER`) |
| `SBIS_ENABLED` | `true` для будущей отправки в SBIS (сейчас заглушка) |
| `SBIS_API_URL`, `SBIS_API_KEY` | Зарезервировано под API SBIS |
| `OLLAMA_URL` | URL Ollama для чата Эвы (как у digital: `http://155.212.132.213:11434`). Без неё — только FAQ |
| `OLLAMA_MODEL` | Модель (по умолчанию `qwen2.5:3b`) |

На Ollama-VPS разрешите TCP **11434** с IP сервера evobox (`159.194.200.140`). Без доступа к Ollama чат отвечает по FAQ.

Без настроенного SMTP API заявок вернёт ошибку с понятным текстом — формы при этом уже ходят в `POST /api/leads`.

## Где менять контент

- **Контакты, SEO по умолчанию, описание компании** — `src/data/site.ts`
- **Навигация** — `src/data/navigation.ts`
- **Каталог товаров** — `src/data/products.imported.json`; подхватывается в `src/data/products.ts`
- **Акции / предложения / решения / сервисы** — `src/data/promotions.ts`, `offers.ts`, `solutions.ts`, `services.ts`
- **Ассистент Эва** — `src/components/eva/EvaAssistant.tsx`; FAQ — `src/data/assistant/faq.json`; чат API — `src/app/api/assistant/` + `src/lib/assistant/` (FAQ + Ollama). Мастер подбора — `src/data/eva.ts`
- **Новости (seed)** — `src/data/news-seed.ts`; runtime-статьи — Content Hub → `data/articles`
- **Услуги партнёра (блок на главной)** — `src/data/partner-services.ts`
- **Нормализация/парсинг при импорте с evotor.ru** — `src/lib/evotor/` + `npm run import:products`


### Обновление цен и картинок с evotor.ru

Рендер страниц **не** ходит на evotor.ru в runtime. Для подтягивания сырых данных (цена «от», кандидаты URL картинок) есть скрипт:

```bash
npm run import:products
```

Он пишет `src/data/import-debug.json` + `import-diff.json` и мержит цены/новые SKU в `products.imported.json`.

**Cron:** GitHub Actions `.github/workflows/import-evotor-products.yml` — пн/чт **08:00 Владивосток**; при изменениях коммит в `main` → autodeploy.

**Новости:** ingest с `evotor.ru/news/` → Content Hub drafts (адаптация, не копипаст) — cron в репо Content Hub (`ingest-evotor-news.yml`, ежедневно **09:00 Владивосток**).

Что можно править руками, а что лучше не трогать: [docs/CONTENT_PIPELINE.md](docs/CONTENT_PIPELINE.md).
## Заявки и email

- Обработка: `src/lib/lead/submitLead.ts` (валидация → email → SBIS-заглушка)
- HTTP API: `src/app/api/leads/route.ts`
- Письмо: `src/lib/lead/sendEmailLead.ts`
- Текст письма: `src/lib/lead/formatLeadMessage.ts`

В заявках передаются в том числе **подбор оборудования**, **productSlug**, **sourcePage** (см. `src/types/lead.ts`).

Получатель по умолчанию: `LEAD_RECEIVER_EMAIL`, при отсутствии — `siteConfig.email`.

## Подключение SBIS (позже)

1. Реализовать HTTP-вызов в `src/lib/lead/sendSbisLead.ts` (есть `buildSbisPayload` и TODO).
2. Установить `SBIS_ENABLED=true` и задать `SBIS_API_URL` / `SBIS_API_KEY`.
3. Логику не дублировать в формах — только через `submitLead`.

## Скрипты

- `npm run dev` — разработка
- `npm run build` — production-сборка
- `npm run lint` — ESLint
- `npm run import:products` — черновой импорт карточек с публичных страниц evotor.ru (Node, без браузера)
- Форматирование: `npm run format`

## Лицензия

Проект создан для EVOBOX; права на использование определяются владельцем репозитория.
