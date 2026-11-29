---
name: bing-data
description: Прочитать данные Bing Webmaster Tools сайта alexey-seleznev.pro (клики, показы, запросы, страницы, статистика обхода и индексации, карты сайта). Важно для AI SEO, так как ChatGPT и Copilot используют индекс Bing. Используй, когда нужны данные из Bing Search / Bing Webmaster Tools или обновление дашборда. Только чтение.
---

# Bing Webmaster Tools: чтение данных

Скрипт `scripts/bing.py` обращается к Bing Webmaster JSON API (`ssl.bing.com/webmaster/api.svc/json/`) и **только читает** данные.
Важен в том числе для **AI SEO**, потому что ChatGPT Search и Microsoft Copilot опираются на индекс Bing.

```
python .claude/skills/bing-data/scripts/bing.py sites
python .claude/skills/bing-data/scripts/bing.py traffic --days 90
python .claude/skills/bing-data/scripts/bing.py queries --days 90 --limit 30
python .claude/skills/bing-data/scripts/bing.py pages --days 90 --limit 30
python .claude/skills/bing-data/scripts/bing.py crawl --limit 30
python .claude/skills/bing-data/scripts/bing.py sitemaps
```

Сайт по умолчанию: `https://alexey-seleznev.pro/` (переопределяется `--site` или `$BING_SITE`).
`--csv файл` сохраняет таблицу (**вне репозитория**).

## Правила безопасности

- API-ключ читается из `$BING_API_KEY` или `~/.config/seo-access/bing-api-key.txt` (вне репозитория). **Никогда не клади ключ в репозиторий, не печатай и не коммить.**
- Выгрузки CSV не коммить.

## Настройка (один раз, делает пользователь)

1. Открыть [Bing Webmaster Tools](https://www.bing.com/webmasters) → значок настроек (⚙️, правый верхний угол) → **API Access** → **API Key** → **Generate API Key**.
2. Сохранить ключ одной строкой в файл `C:\Users\User\.config\seo-access\bing-api-key.txt` (папка вне репозитория, рядом с `service-account.json`).
3. Проверить: `python .claude/skills/bing-data/scripts/bing.py sites` — должен вывести `https://alexey-seleznev.pro/`.
4. После этого `python _build/dashboard.py` автоматически подхватит данные Bing и отобразит блок Bing на `/dashboard/`.
