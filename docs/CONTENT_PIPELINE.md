# Контент-пайплайн EVOBOX — что трогать / не трогать

Офис и аудитория: **Владивосток**. Автообновления завязаны на cron и Content Hub.

## Можно править свободно (дизайн, тексты UI)

- `src/app/**` страницы и layout (кроме publish API — см. ниже)
- `src/components/**` UI, секции, Эва, формы
- `src/app/globals.css`, токены, шрифты
- `src/data/promotions.ts`, `offers.ts`, `solutions.ts`, `services.ts`, `eva.ts` (мастер подбора), `assistant/faq.json` (чат Эвы), `navigation.ts`, `site.ts` (контакты/SEO)
- `src/data/news-seed.ts` — только seed; боевые статьи живут в Hub → `data/articles/`
- `public/images/**` (кроме массовой перезаписи product images ботом — пока бот картинки почти не качает)

Работайте в feature-ветке (`design/rebuild-ui` и т.п.), в `main` — готовое.

## Трогать аккуратно

| Путь | Почему |
|------|--------|
| `src/data/products.imported.json` | Cron `import-evotor-products` мержит **цены/статусы/новые SKU**. Ручная правка описаний/highlights — ок; не конфликтуйте с автокоммитом цен в тот же час. |
| `src/types/product.ts`, `src/data/products.ts` | Меняете контракт — обновите импорт и карточки. |
| `src/app/api/content/publish/route.ts` | Точка входа Hub. Ломать = новости не публикуются. |
| `src/lib/articles.ts`, `src/data/news-seed.ts` | Формат статьи = контракт Hub. |
| `.github/workflows/deploy.yml` | Autodeploy. |
| `.github/workflows/import-evotor-products.yml` | Расписание цен (08:00 VLAT пн/чт). |

Описания товаров лучше обогащать отдельно (или через Hub), не затирая поля, которые обновляет импорт (`priceFromRub`, `status`, `sourceUrl`).

## Не трогать без задачи на пайплайн

| Путь | Зачем существует |
|------|------------------|
| `scripts/import-evotor-products.mjs` | Скрейп/merge с evotor.ru |
| `src/data/import-diff.json` | Отчёт последнего синка (можно смотреть, не «дизайнить») |
| `src/data/import-debug.json` | Scratch, в gitignore |
| `src/data/.import-changed` | Маркер CI |
| `data/articles/*.json` | Runtime с Hub, в gitignore — источник правды Hub |
| Секреты `deploy/*.local.txt`, ключи | Не коммитить |

## Соседний репо: Content Hub

Новости Evotor → draft/generate/approve → publish на сайт.

- Cron/UI-ТЗ: `internal/platform/content-hub/docs/evobox-evotor-sync-admin-tz.md`
- Не править руками на проде: `scripts/state/evotor-news-seen.json` (курсор ingest), кроме осознанного сброса дедупа
- Секреты и пароли: `internal/platform/content-hub/deploy/*.local.txt` (gitignore)

## Как не сломать себе утро

1. Дизайн/вёрстка — в отдельной ветке, не вперемешку с каталожным JSON.  
2. Перед ручным большим edit `products.imported.json` — глянуть, не бежит ли сейчас Actions «Import Evotor products».  
3. Новые статьи для сайта — через Hub (approve), не копипастом в `data/articles`.  
4. Расписание: цены пн/чт **08:00 VLAT**, новости ежедневно **09:00 VLAT**.  
