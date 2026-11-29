# SEO-дневник alexey-seleznev.pro

Рабочий журнал по SEO и AI SEO: выполненные правки, замеры из Search Console и GA4 в динамике, наблюдения, контрольные даты и бэклог будущих внедрений.
Файл лежит в `_build/` (Jekyll его не публикует), но репозиторий публичный — **никаких ключей, токенов, персональных данных и сырых CSV-выгрузок сюда не добавлять**, только агрегированные цифры и технические заметки.

Связка с инструментами:
- Дашборд: `/dashboard/` (генератор `_build/dashboard.py`, данные `dashboard/data.json`, снимки индексации `dashboard/history.json`).
- Новые SEO-правки на сайте также добавляй в `EVENTS` в `_build/dashboard.py`, чтобы на графиках дашборда появлялись вертикальные отметки.
- Процедура ведения дневника: навык `.claude/skills/seo-diary/SKILL.md`.

---

## Точка отсчёта (2026-11-21) и важные оговорки

- **Search Console** (история ресурса `sc-domain:alexey-seleznev.pro` начинается только с **2026-10-24**): 2 клика, 192 показа, CTR 1.0%, средняя позиция 10.3; `/blog/` — 0 показов, 0 кликов.
- **GA4** (за 90 дней до 2026-11-20): 2 233 сессии, Organic Search — 787 (Google organic — 186), AI Assistant — 3; языки: русский 1 091, английский 949.
- **Индексация** (`2026-11-21`): 189 из 211 URL из `sitemap.xml` проиндексированы (22 не в индексе, из них 3 корня курсов со статусом «копия, канонический не выбран»).
- **Шум в данных (учитывать при каждом анализе):**
  - В GA4 трафик из США, Сингапура и Китая (вовлечённость 10–17%) и всплески `Direct` — преимущественно боты; оценивать живой трафик по `engagedSessions`, `Organic Search` и целевым странам.
  - В GSC часть показов приходится на случайные/технические запросы (`ai43073`, `ai43042`, `{{ viewingclipcount }}`), их нужно отделять от целевых.

---

## Контрольные даты

| Дата | Что проверить | Инструмент | Статус |
|---|---|---|---|
| **~2026-12-06** | Полный срез индексации 211 URL в GSC (ушли ли 3 дубля курсов и проиндексировались ли 3 статьи блога) + первые данные из Bing Webmaster API (`InIndex`, клики, показы) | `python _build/dashboard.py --index` | Ожидает |
| **~2026-12-20** | Разбор CTR страниц в топ-5–10 с нулевыми кликами (главная `/`, `/rgoogleads/ru.html`, топ-статьи блога) + проверка индексации 5 отправленных URL в Brave Search (`site:alexey-seleznev.pro`) | `gsc.py query --dims page,query` + Brave Search | Ожидает |
| **~2027-01-03** | Сравнение с точкой отсчёта (накопится ~2 месяца истории GSC): клики, показы, позиции, блог, AI-переходы | `python _build/dashboard.py` | Ожидает |

---

## Бэклог и рекомендации на будущее

### Высокий приоритет
- [x] **Ускорить переобход 3 корней курсов в GSC UI (2026-11-29):** вручную запрошена индексация для `r_package_course/`, `build_telegram_bot_using_r/`, `r4excel_users/`. Проверить результат на срезе `~2026-12-06`.
- [x] **Импорт в Bing Webmaster Tools (2026-11-29):** сайт импортирован в Bing, `sitemap.xml` принят (`Success`, 212 URL), добавлен навык `bing-data`, подключён API-ключ (`~/.config/seo-access/bing-api-key.txt`) и блок Bing в `/dashboard/`. Первые цифры кликов/показов и `InIndex` проверить на срезе `~2026-12-06`.
- [x] **Индексация в Brave Search (AI SEO для Claude, 2026-11-29):** проверка `site:alexey-seleznev.pro` показала всего 5 старых страниц; через `search.brave.com/submit-url` отправлены 5 ключевых URL (`/`, `/acpgram/`, `/courses/`, `/opensource/`, `/blog/`). Перепроверить индексацию на срезе `~2026-12-20`.

### Средний приоритет (после накопления данных)
- [ ] **Оптимизация `title` и `meta description` для повышения CTR** у страниц в топ-5–10 с показами без кликов:
  - `/` (82 показа, 0 кликов, поз. 9.1)
  - `/rgoogleads/ru.html` (55 показов, 0 кликов, поз. 6.4)
  - `/blog/kak-uskorit-rabotu-s-api-na-yazyke-r-s-pomoschyu-parallelnyh-vychislen-2/` (39 показов, 0 кликов, поз. 4.7)
- [ ] **Проверить 3 непроиндексированные статьи блога** (`pishem-telegram-bota-...`, `keys-kak-provesti-analiz-konkurentov-...`, `kak-postroit-svodnye-tablitsy-...`) на срезе `~2026-12-06`; если останутся «просканирована, но не проиндексирована», усилить внутреннюю перелинковку и/или доработать текст.
- [x] **AI SEO / GEO — FAQ и `FAQPage` JSON-LD на флагманских страницах (2026-11-29):** проверено, что `robots.txt` открыт для всех AI-краулеров и `/acpgram/` уже имеет FAQ + `FAQPage`; добавлены трёхъязычные FAQ-блоки и `FAQPage` JSON-LD на `/courses/` и `/opensource/`, а в `/dashboard/` добавлен расчёт брендовых запросов (`gsc_brand`) как косвенного индикатора AI-упоминаний. Для новых статей блога — продолжать добавлять краткий answer-блок в начале.

---

## Журнал работ и замеров

### 2026-11-29 — Недельный замер после правок 21–22.11

**Что сделано:**
- Обновлён дашборд (`python _build/dashboard.py`, данные GSC до `2026-11-26`, GA4 до `2026-11-28`).
- Проведён точечный `gsc.py inspect` трёх корней курсов после правки canonical от 22.11; вручную в Google Search Console UI запрошена переиндексация для:
  - `https://alexey-seleznev.pro/r_package_course/`
  - `https://alexey-seleznev.pro/build_telegram_bot_using_r/`
  - `https://alexey-seleznev.pro/r4excel_users/`
- Сайт импортирован в **Bing Webmaster Tools** (`https://alexey-seleznev.pro/` подтверждён, `sitemap.xml` принят со статусом `Success`, **212 URL**, `lastCrawled=2026-11-29`).
- Добавлен навык `bing-data` (`.claude/skills/bing-data/`), подключён Bing Webmaster API в `_build/dashboard.py` и добавлен блок Bing на `/dashboard/` (важно для AI SEO — индекс Bing используют ChatGPT и Copilot). Событие `2026-11-29` добавлено в `EVENTS` дашборда.
- **GEO-оптимизация флагманских страниц:** добавлены трёхъязычные FAQ-аккордеоны (`<details>`) и разметка `schema.org` `FAQPage` JSON-LD на `/courses/` и `/opensource/` (на `/acpgram/` FAQ + `FAQPage` уже есть, `robots.txt` открыт для всех AI-краулеров). В дашборд добавлен расчёт брендовых запросов Google (`gsc_brand`) как косвенный индикатор AI-упоминаний.
- **Brave Search (индекс для Claude):** проверка `site:alexey-seleznev.pro` показала всего 5 старых подстраниц (`appauth`, `galigor`, `rgoogleads/ru.html`, `build_telegram_bot_using_r/решение-задач.html`, `rtgstat`); вручную через `https://search.brave.com/submit-url` отправлены на индексацию 5 ключевых URL:
  - `https://alexey-seleznev.pro/`
  - `https://alexey-seleznev.pro/acpgram/`
  - `https://alexey-seleznev.pro/courses/`
  - `https://alexey-seleznev.pro/opensource/`
  - `https://alexey-seleznev.pro/blog/`
- Заведён этот SEO-дневник (`_build/SEO_DIARY.md`), навык `.claude/skills/seo-diary/` и единый файл инструкций `AGENTS.md`.

**Динамика GSC (90 дн. / с 2026-10-24, к точке отсчёта 21.11):**
- Клики: **4** (было 2, ×2). Показы: **403** (было 192, ×2.1; за 28 дн. — 395). CTR: **1.0%**. Средняя позиция: **10.5** (было 10.3).
- Посуточные показы выросли в ~3 раза: с 3–13/день до **28 (22.11) → 26 (23.11) → 35 (24.11) → 32 (25.11) → 43 (26.11, +1 клик)**.
- **Блог (`/blog/`):** прорыв с **0 до 138 показов и 1 клика** (ср. поз. **12.3**) — около трети всех показов сайта за неделю. Лидеры:
  - `/blog/chatgpt-dlya-analitika-dannyh-.../` — 18 показов, 1 клик, поз. 3.2
  - `/blog/kak-uskorit-rabotu-s-api-na-yazyke-r-.../` — 39 показов, 0 кликов, поз. 4.7
  - `/blog/kak-nachat-rabotat-s-google-bigquery/` — 8 показов, поз. 4.1
  - `/blog/kak-nastroit-zapusk-r-skriptov-po-raspisaniyu-.../` — 7 показов, поз. 4.7
  - `/blog/acpgram-1-30-proekty-fayly-i-git-iz-telegram/` — 5 показов, поз. 4.0
- Главная `/`: 51 → **82 показа**, поз. 10.3 → **9.1** (0 кликов). `/acpgram/`: 17 → **30 показов**, 1 → **2 клика**, поз. 9.0 → **7.3**. Подросли брендовые запросы (`seleznevgpt`, `seleznev gpt`, `alexey seleznev`).
- Шумные запросы: `ai43073` (17), `ai43042` (16), `{{ viewingclipcount }}` (12) — учитывать при оценке.

**Динамика GA4 (до 2026-11-28):**
- За 28 дн. к пред. 28 дн.: **1 316** vs 571 сессий (+130%), вовлечённые: **376** vs 198 (+90%).
- За 90 дн.: **2 479** сессий (было 2 233), Organic Search — **800** (было 787), Google organic — **183** (было 186; за 28 дн. 73 сессии с вовлечённостью **62%**).
- **Organic Social** вырос до **65 сессий** на неделе 23.11 (обычно 0–5): живые переходы из Facebook (`facebook.com` 39 / 20 вовлеч., `m.facebook.com` 18), LinkedIn (15 / 9 вовлеч.), Telegram `R4marketing` (16 / 13 вовлеч.).
- **Direct** вырос до 205 на неделе 23.11, но вовлечённость за 28 дн. всего **19%** (149/771) — преимущественно боты (US 555 / 15%, SG 208 / 17%, CN 100 / 11%).
- **Блог в GA4:** 14 посадочных сессий за 28 дн. (в основном статьи про `acpgram`).
- **AI-трафик:** 2 сессии за 90 дн. (+1 вовлечённая на неделе 16.11); за 180 дн. — `chatgpt.com` (4), `claude.ai` (2), `perplexity.ai` (1). Оценивать `llms.txt` рано.

**Индексация (точечная проверка 3 корней курсов):**
- `/r_package_course/` (`lastCrawlTime: 2026-10-30`), `/build_telegram_bot_using_r/` (`2026-11-01`), `/r4excel_users/` (`2026-11-09`) — Google ещё не переобходил после правки canonical от 22.11, `userCanonical: —`, `googleCanonical` по-прежнему на `bookdown.org` / `selesnow.github.io`.

---

### 2026-11-22 — Canonical на курсах/пакетах и плашки на старом WordPress

**Что сделано:**
- Добавлены теги `canonical` на корнях курсов и пакетов (исправление дублей с `bookdown.org` и `selesnow.github.io`).
- Через WordPress.com REST API (`_blog/migration/wp_notice.py`) добавлена плашка переезда на `/blog/<slug>/` во всех 146 записях `alexeyseleznev.wordpress.com` и закреплена запись «Блог переехал».
- Событие добавлено в `EVENTS` в `_build/dashboard.py`.

**Индексация (`dashboard/history.json`):**
- Проиндексировано **190 / 211** URL (+1 к 21.11). Не в индексе: 21 URL (3 дубля курсов без canonical, 4 просканированы но не проиндексированы, 5 обнаружены, 9 неизвестны Google).

---

### 2026-11-21 — SEO-правки блога, `llms.txt` и запуск дашборда

**Что сделано:**
- Внесены SEO-правки в блог (`/blog/`) и добавлен `llms.txt`.
- Запущен служебный дашборд `/dashboard/`, зафиксирована точка отсчёта (`BASELINE` в `_build/dashboard.py`).
- Снят первый срез индексации: **189 / 211** URL проиндексированы.
