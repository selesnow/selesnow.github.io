---
title: 'AcpGram 1.40: что изменилось после 1.30'
title_ua: 'AcpGram 1.40: що змінилося після 1.30'
title_en: 'AcpGram 1.40: what has changed since 1.30'
date: '2026-12-09'
slug: acpgram-1-40-chto-izmenilos-posle-1-30
tags:
- AcpGram
- AI
- Telegram
- GitHub
- Безопасность
- Vibe coding
categories:
- AI
description: 'Что нового в AcpGram после версии 1.30: восемь движков вместо пяти, ключи API вне агента, расширенный Git в Telegram, кнопки и темы в диалоге, настройки безопасности для команды и обновление установщика.'
description_ua: 'Що нового в AcpGram після версії 1.30: вісім рушіїв замість п’яти, ключі API поза агентом, розширений Git у Telegram, кнопки і теми в діалозі, налаштування безпеки для команди та оновлення інсталятора.'
description_en: 'What is new in AcpGram after 1.30: eight engines instead of five, API keys kept away from the agent, an extended Git menu in Telegram, reply buttons and topics in the chat, security settings for teams and an updated installer.'
---

<!-- ru -->

В [прошлой статье](https://alexey-seleznev.pro/blog/acpgram-1-30-proekty-fayly-i-git-iz-telegram/) я рассказывал про AcpGram 1.30.0: Git в Telegram, файлы проекта и секреты, новый проект кнопкой. С тех пор вышло больше семидесяти версий, с 1.30.0 до 1.40.1. Одни из них добавляли большие возможности, другие исправляли то, что сломалось на реальных проектах, третьи были внутренней работой без видимых изменений для пользователя.

Здесь я пишу в первую очередь про то, что заметит пользователь бота, а внутренние правки упоминаю коротко в самом конце.

Если AcpGram у вас уже стоит, обновиться можно одной командой. Для установщика:

```sh
acpgram update
acpgram service restart
```

Для npm:

```sh
npm install -g acpgram@latest
acpgram service restart
```

Настройки и история сессий сохраняются. Если AcpGram ещё не установлен, начните с [шагов на странице проекта](https://alexey-seleznev.pro/acpgram/#install).

Полный список изменений по версиям есть на [странице релизов](https://github.com/selesnow/acpgram/releases), а подробности по каждой версии — в файле [NEWS.md](https://github.com/selesnow/acpgram/blob/main/NEWS.md).

## Восемь агентов вместо пяти

Уже в 1.30 AcpGram работал с пятью движками: Claude Code, Codex, Gemini CLI, Antigravity CLI и OpenCode. Бот сразу подтягивает все поддерживаемые движки и позволяет переключаться между ними прямо в чате через `/engine`. Теперь их восемь. Добавились три новых.

**Grok Build CLI (`grok`)** появился в 1.37.0. Выбирается через `/engine`, движком по умолчанию не становится. Вход через ключ xAI (`XAI_API_KEY`). Сессии и память каждого сотрудника лежат в его личной папке, общий локальный вход через `~/.grok` больше не используется. Для общего сервера это важно: один сотрудник не видит истории другого.

**Qwen Code (`qwen`)** появился в 1.36.0. По умолчанию работает с бесплатными моделями OpenRouter, список моделей задаётся в `QWEN_MODELS`. Если у вас уже настроен Qwen Code, AcpGram сам возьмёт модели из его `settings.json`, при этом секретные ключи из глобального конфига не копируются. Версия CLI должна быть не ниже `0.29.0`, более старую бот не запустит.

**GitHub Copilot CLI (`copilot`)** появился в 1.40.0, это восьмой движок. Для входа нужен токен `COPILOT_GITHUB_TOKEN`: fine-grained PAT с правом **Copilot Requests** или результат `gh auth token`. Классический токен `ghp_` не подходит. Токен передаётся только самому Copilot и скрывается из окружения его командам. Владельцам бесплатного Copilot Free тоже подойдёт: бот понимает каталог, в котором доступна только модель «auto».

Все движки работают через один и тот же интерфейс: уровни доступа «Чтение», «Обычный» и «Полный», стриминг ответа, подтверждения кнопками, расход токенов. Бот проверяет версию CLI каждого движка при запуске. Настройка `ENGINE_VERSION_POLICY=warn` переводит проверку в режим предупреждений, а переменные `<ID>_MIN_VERSION` задают минимальную версию. В `/engine` теперь видно, почему движок недоступен, а не просто «не работает».

## Ключи API вне агента

Раньше ключ провайдера (OpenAI, Anthropic, Google, OpenRouter) передавался агенту в окружении. Это значит, что агент, а значит и модель, мог его увидеть, и любой вывод команды мог его раскрыть.

В 1.38.0 появился режим `API_KEY_PROXY=1`. Бот поднимает локальный прокси на `127.0.0.1`. Агент получает короткоживущий токен, а настоящий ключ остаётся внутри процесса бота и подставляется только при запросе к разрешённому провайдеру. Поддерживаются Gemini, Claude, Antigravity, Codex и Qwen. Grok и OpenCode в этом режиме недоступны. Если прокси не запустился, бот не стартует: лучше остановиться, чем работать без защиты.

Включение прокси без песочницы показывает администратору однократное предупреждение, потому что без изоляции агент всё равно может прочитать файлы, где лежат ключи.

## Git в Telegram: расширенное меню

В 1.30 появился `/git` с базовыми действиями: клонирование, изменения, сохранение и отправка, ветки, отмена, публикация проекта и запрос на слияние. В 1.39.0 добавилось меню **«🧰 Дополнительно»**, а на главный экран вынесены «💾 Коммит без отправки» и «🔄 Проверить обновления».

Что теперь можно сделать с телефона:

- **Коммит без отправки** с выбором файлов и своим сообщением. Удобно, когда нужно разбить работу агента на несколько коммитов.
- **Исправить последний коммит** и посмотреть **историю коммитов** с изменениями каждого из них.
- **Откатить или перенести коммит** (cherry-pick).
- **Stash**: спрятать изменения, включая новые файлы, и вернуть их позже.
- **Слияние и rebase** с показом конфликтов.
- **Теги** и **удалённые репозитории** (remote), если их несколько.
- **Список запросов на слияние** со статусом: что открыто, а что закрыто.
- **Состояние субмодулей**, **Git LFS** и настройки подписи коммитов.

Все новые операции идут через те же проверки, что и старые: блокировка на репозиторий, только HTTPS, файлы с секретами не попадают в коммиты. Операции с ветками и тегами теперь учитывают не только `origin`, но и тот remote, с которым связана ветка. Список защищённых веток можно задать в `GIT_PROTECTED_BRANCHES`.

В 1.39.3 исправлена безопасность чтения. Операции истории, stash, веток и тегов не запускают внешние `textconv`, `command` и `external`, прописанные в локальном конфиге репозитория. Такой конфиг, попавший в клонированный репозиторий, мог выполнить чужую команду при просмотре диффа.

Кнопку «🔄 Обновить токен» в карточке аккаунта тоже добавили в 1.39.0: новый токен можно поставить вместо старого, не отключая аккаунт. Сообщение с токеном сразу удаляется из чата.

Отдельно про вход агента в Git. С 1.34.4 мастер настройки и `.env.example` по умолчанию ставят `GIT_AGENT_AUTH=1`: агент сам получает и отправляет изменения. Это удобно, но токен в этом режиме виден агенту и может попасть в запрос к модели. Если вам это не подходит, поставьте `GIT_AGENT_AUTH=0`: тогда клонирование, получение и отправку делает бот.

## Разговор с агентом

Здесь изменений больше всего, и большинство из них незаметны, пока всё работает. Заметны они в тот момент, когда что-то пошло не так.

- **Вопросы и планы Grok приходят кнопками.** Если агент Grok спрашивает уточнение или предлагает план, варианты появляются в Telegram. Если кнопок нет, агент получает отказ и не зависает.
- **Кнопки быстрого ответа** теперь работают стабильно. В подсказке агенту бот явно просит ставить метку `[[ask: ...]]` отдельной строкой и не оборачивать её в кавычки или блоки кода: внутри кода кнопки не появляются.
- **Очередь сообщений** исправлена. Сессия остаётся занятой до фактической доставки ответа, поэтому сообщение, пришедшее в этот момент, уходит в очередь, а не запускает второй ход в той же сессии.
- **Контекстное окно.** Если движок присылает данные об использовании контекста, в подвале ответа появляется процент заполнения. Если данных нет, подвал не меняется.
- **Команды агента** больше не принимаются за опечатку. Собственные команды движка (например, у Grok это `/compact`, `/effort`, `/plan`) передаются агенту.
- **Возврат к старой сессии.** Если агент не смог загрузить историю (`session/load`), бот один раз создаёт новую сессию и сообщает, что история недоступна. Раньше бот повторял загрузку, пока она не сработает.
- **Файлы от агента.** Агент получает напоминание копировать сгенерированные изображения и другие файлы в папку, которую бот может отправить, и отдаёт их в Telegram файлом.
- **Длинные диффы** в `/git` и длинные команды в запросах разрешения сворачиваются. Виден начальный кусок и сразу кнопки действий, а полный текст раскрывается по нажатию.
- **Перезапуск.** Запросы, которые шли в момент перезапуска службы, помечаются как прерванные, и вы получаете понятное сообщение вместо тишины.
- **Итоговый ответ** повторно отправляется при временном сбое Telegram, а обычным текстом уходит только после ошибки разметки.

## Темы, клавиатура и приглашения

Пока бот работал в одном чате, большой нужды в этом не было. Когда им пользуются несколько человек и темы, появились удобства.

**Reply-клавиатура.** `/start` подключает меню с базовыми командами: «Проект», «Файлы», Git, «Движок», «Модель», «Сессии», «Новая сессия», «Стоп», «Завершить сессию», «Язык» и «Документация». У администратора есть отдельный ряд: «Сотрудники», «Активные», «Пригласить», «Расход». В режиме диалогов добавляется переключатель тем. Кнопки подписаны на вашем языке. Клавиатура подключается один раз и не мешает при смене языка. Вернуть её можно командой `/keyboard`, а `/keyboard off` убирает совсем. После нажатия клавиатура сворачивается в иконку и не занимает весь экран.

**Темы по просьбе агента.** В режиме диалогов агент может создать отдельную тему меткой `[[topic: Название]]`. Бот создаёт тему сам, привязывает её к текущему проекту и движку, пишет в неё приветствие и присылает ссылку. За один ответ создаётся не больше трёх тем.

**Настройки бота без BotFather.** В мастере настройки (`acpgram setup`) и в `/topics` для администратора появилось управление настройками через Bot API: включение тем в личном чате, боковая панель тем, право пользователей создавать темы и запрет добавления бота в группы. Раньше всё это приходилось делать у @BotFather.

**Приглашения из контактов.** Вместе с одноразовой ссылкой в `/invite` появилась кнопка «Пригласить из контактов (до 10)». Открывается окно на 15 минут: всех, кого вы добавите из контактов за это время, бот сразу подключает с выбранным уровнем доступа. Если человек пришёл по ссылке не в окне `/invite`, администратору приходит карточка выбора уровня, а приглашённый не видит слова «нет доступа».

Ещё одна мелочь: кнопки в диалоге теперь распознаются на любом из трёх языков. Смена языка или `/topics` больше не отправляет агенту нажатия старых кнопок как обычный текст.

## Безопасность и настройки для команды

В 1.30 я писал про личные пространства и песочницу на Linux. С тех пор добавилась работа с секретами и ограничения, которые полезны, если бот работает на общем сервере.

- **Скрыть переменные от агента.** `AGENT_ENV_HIDE` перечисляет переменные окружения, которые не передаются агенту. `AGENT_ENV_PASS`, наоборот, разрешает нужные. В песочнице агенту передаётся минимальный набор системных переменных и ключи его движка.
- **Песочница администратора.** По умолчанию администратор работает без песочницы. `ADMIN_SANDBOX=1` изолирует и его агента в папках внутри `PROJECTS_ROOT`. Мастер настройки предлагает эту опцию на Linux.
- **Ограничение моделей.** Если агент фактически использовал модель, которой нет в списке, разрешённом администратором, запрос останавливается, а сессия закрывается с понятным сообщением.
- **Лимиты и очистка.** Четыре новые настройки, все выключены по умолчанию: `UPLOADS_QUOTA_MB` ограничивает место под загрузки, `TURN_IDLE_MINUTES` завершает зависший запрос без активности, `HISTORY_KEEP_DAYS` и `LOGS_KEEP` включают очистку старой истории и архивов журнала.
- **Предупреждения администратору.** Бот один раз напишет в чат, если сотрудники работают без песочницы, администратор работает без песочницы в общей папке или `.env` доступен локальным группам Windows. Повторного предупреждения после исправления не будет.
- **Секреты переживают перезапуск.** Ожидание ввода секрета хранится в базе. Если служба перезапустилась, бот не примет старый токен и попросит нажать кнопку заново.
- **Уровень «Чтение»** скрывает в `/files` служебные папки движков (`.claude`, `.gemini`, `.codex`, `.opencode`), и агенту их не видно через бот.

И одно изменение, которое нужно знать тем, кто даёт полный доступ. В 1.40.1 режим «Полный» для Gemini CLI и Antigravity CLI стал полным автопилотом: агент не спрашивает подтверждений. Для Gemini на уровне администратора раньше использовался режим `autoEdit`, теперь `yolo`; его можно переопределить через `GEMINI_ADMIN_MODE` или `ACP_MODE`. Для Antigravity в `agy acp` добавлен флаг `--dangerously-skip-permissions`, он передаётся на уровне «Полный» и для администратора при `AGY_ADMIN_MODE=accept-edits`.

Если пользователю выдан полный доступ, а агент на сервере работает без песочницы, он может изменить всё, до чего дотянется учётная запись бота. Для команды, где есть сотрудники с полным доступом, я бы включил `AGENT_SANDBOX=bwrap` и `USER_WORKSPACES=1`.

## Установка и обновление

- **Установщик для Windows** сам ставит nssm, если его нет в системе (1.31.1). Файл скачивается из официального релиза, контрольная сумма проверяется, права администратора не нужны. Путь к nssm можно задать в `NSSM_PATH`.
- **`acpgram update`** снова работает. В 1.36.x выяснилось, что после перехода на загрузку установщика из релиза сам установщик не попадал в релиз, и обновление падало с ошибкой 404. Теперь оба установщика (для Windows и для Linux/macOS) прикладываются к релизу и проверяются подписями.
- **Команда `/help`** (1.31.0) присылает ссылку на страницу справки с ИИ-чатом и открывается прямо в Telegram. Кнопка меню бота ведёт туда же, её не надо настраивать в BotFather.
- **OpenCode** теперь видит новые модели сразу после `opencode auth login`: каталог обновляется при смене авторизации (1.39.5).
- **Google для OpenCode.** `GOOGLE_API_KEY` передаётся процессу OpenCode как ключ провайдера Google (1.34.0).
- **Языки ошибок.** Сообщения о проверке движков, таймаутах, входе, песочнице и ошибках Git теперь на русском, украинском и английском. В журналах службы и в командах терминала тексты остаются русскими.

## Мелочи

Список короткий, но каждая из этих вещей однажды спасёт вам время:

- Пути сервера в сообщениях об ошибках маскируются, а подробности уходят только в журнал.
- Сообщения от незнакомцев и уведомления администратору больше не заваливают чат.
- Для Grok ключ не просят присылать в чат: если `XAI_API_KEY` не задан, бот объясняет, что его нужно добавить в настройки.
- Если у Qwen задан только `OPENAI_API_KEY`, а OpenRouter и `QWEN_MODELS` не настроены, он берёт модели OpenAI, а не модели OpenRouter: раньше это давало ошибку `400 invalid model ID`.
- Для Grok в `/users` уровни доступа описаны словами: «Чтение» только читает файлы и ищет, «Обычный» спрашивает подтверждения, «Полный» не спрашивает ничего.

## Что осталось за кадром

Большая часть работы за эти версии не видна пользователю: ядро разнесено по модулям и доменам, добавлен контракт адаптера для движков, проверки типов и линтер, сотни тестов (сейчас их больше восьмисот), аудит безопасности в несколько этапов, проверка сборки для публичного релиза и подписи релизов Sigstore. Для вас это значит, что бот стал предсказуемее, но интерфейс почти не менялся из-за этой работы.

Если нашли ошибку или не хватает возможности, напишите в [GitHub Issues](https://github.com/selesnow/acpgram/issues). Если AcpGram вам полезен, поставьте [звезду на GitHub](https://github.com/selesnow/acpgram): это помогает проекту.

<!-- ua -->

У [попередній статті](https://alexey-seleznev.pro/blog/acpgram-1-30-proekty-fayly-i-git-iz-telegram/) я розповідав про AcpGram 1.30.0: Git у Telegram, файли проєкту та секрети, новий проєкт кнопкою. Відтоді вийшло понад сімдесят версій, з 1.30.0 до 1.40.1. Одні з них додавали великі можливості, інші виправляли те, що ламалося в реальних проєктах, треті були внутрішньою роботою без помітних змін для користувача.

Тут я пишу насамперед про те, що помітить користувач бота, а внутрішні правки згадую коротко наприкінці.

Якщо AcpGram уже встановлено, оновитися можна однією командою. Для інсталятора:

```sh
acpgram update
acpgram service restart
```

Для npm:

```sh
npm install -g acpgram@latest
acpgram service restart
```

Налаштування та історія сесій зберігаються. Якщо AcpGram ще не встановлено, почніть з [кроків на сторінці проєкту](https://alexey-seleznev.pro/acpgram/#install).

Повний список змін за версіями є на [сторінці релізів](https://github.com/selesnow/acpgram/releases), а деталі по кожній версії — у файлі [NEWS.md](https://github.com/selesnow/acpgram/blob/main/NEWS.md).

## Вісім агентів замість п’яти

Уже в 1.30 AcpGram працював із п’ятьма рушіями: Claude Code, Codex, Gemini CLI, Antigravity CLI та OpenCode. Бот одразу підтягує всі підтримувані рушії і дозволяє перемикатися між ними прямо в чаті через `/engine`. Тепер їх вісім. Додалися три нові.

**Grok Build CLI (`grok`)** з’явився у 1.37.0. Обирається через `/engine`, рушієм за замовчуванням не стає. Вхід через ключ xAI (`XAI_API_KEY`). Сесії та пам’ять кожного співробітника лежать у його особистій папці, спільний локальний вхід через `~/.grok` більше не використовується. Для спільного сервера це важливо: один співробітник не бачить історії іншого.

**Qwen Code (`qwen`)** з’явився у 1.36.0. За замовчуванням працює з безкоштовними моделями OpenRouter, список моделей задається в `QWEN_MODELS`. Якщо Qwen Code уже налаштовано, AcpGram сам візьме моделі з його `settings.json`, при цьому секретні ключі з глобального конфігу не копіюються. Версія CLI має бути не нижчою за `0.29.0`, старішу бот не запустить.

**GitHub Copilot CLI (`copilot`)** з’явився у 1.40.0, це восьмий рушій. Для входу потрібен токен `COPILOT_GITHUB_TOKEN`: fine-grained PAT із правом **Copilot Requests** або результат `gh auth token`. Класичний токен `ghp_` не підходить. Токен передається лише самому Copilot і приховується від його команд у середовищі. Власникам безкоштовного Copilot Free теж підійде: бот розуміє каталог, у якому доступна лише модель «auto».

Усі рушії працюють через один і той самий інтерфейс: рівні доступу «Читання», «Звичайний» і «Повний», потокова відповідь, підтвердження кнопками, облік витрат токенів. Бот перевіряє версію CLI кожного рушія під час запуску. Налаштування `ENGINE_VERSION_POLICY=warn` переводить перевірку в режим попереджень, а змінні `<ID>_MIN_VERSION` задають мінімальну версію. У `/engine` тепер видно, чому рушій недоступний, а не просто «не працює».

## Ключі API поза агентом

Раніше ключ провайдера (OpenAI, Anthropic, Google, OpenRouter) передавався агенту в середовищі. Це означає, що агент, а отже й модель, міг його побачити, а будь-який вивід команди міг його розкрити.

У 1.38.0 з’явився режим `API_KEY_PROXY=1`. Бот піднімає локальний проксі на `127.0.0.1`. Агент отримує короткоживучий токен, а справжній ключ залишається всередині процесу бота і підставляється лише під час запиту до дозволеного провайдера. Підтримуються Gemini, Claude, Antigravity, Codex і Qwen. Grok та OpenCode в цьому режимі недоступні. Якщо проксі не запустився, бот не стартує: краще зупинитися, ніж працювати без захисту.

Увімкнення проксі без пісочниці показує адміністратору одноразове попередження, бо без ізоляції агент однаково може прочитати файли, де лежать ключі.

## Git у Telegram: розширене меню

У 1.30 з’явився `/git` із базовими діями: клонування, зміни, збереження та відправка, гілки, скасування, публікація проєкту та запит на злиття. У 1.39.0 додалося меню **«🧰 Додатково»**, а на головний екран винесено «💾 Коміт без відправки» і «🔄 Перевірити оновлення».

Що тепер можна зробити з телефона:

- **Коміт без відправки** з вибором файлів і власним повідомленням. Зручно, коли роботу агента потрібно розбити на кілька комітів.
- **Виправити останній коміт** і переглянути **історію комітів** зі змінами кожного з них.
- **Відкотити або перенести коміт** (cherry-pick).
- **Stash**: сховати зміни, включно з новими файлами, і повернути їх пізніше.
- **Злиття і rebase** з показом конфліктів.
- **Теги** та **віддалені репозиторії** (remote), якщо їх кілька.
- **Список запитів на злиття** зі статусом: що відкрито, а що закрито.
- **Стан субмодулів**, **Git LFS** і налаштування підпису комітів.

Усі нові операції йдуть через ті самі перевірки, що й старі: блокування на репозиторій, лише HTTPS, файли з секретами не потрапляють у коміти. Операції з гілками і тегами тепер враховують не лише `origin`, а й той remote, з яким пов’язана гілка. Список захищених гілок можна задати в `GIT_PROTECTED_BRANCHES`.

У 1.39.3 виправлено безпеку читання. Операції історії, stash, гілок і тегів не запускають зовнішні `textconv`, `command` та `external`, прописані в локальному конфігу репозиторію. Такий конфіг, що потрапив у клонований репозиторій, міг виконати чужу команду під час перегляду диффа.

Кнопку «🔄 Оновити токен» у картці акаунта теж додали в 1.39.0: новий токен можна поставити замість старого, не відключаючи акаунт. Повідомлення з токеном одразу видаляється з чату.

Окремо про вхід агента в Git. З 1.34.4 майстер налаштування і `.env.example` за замовчуванням ставлять `GIT_AGENT_AUTH=1`: агент сам отримує і відправляє зміни. Це зручно, але токен у цьому режимі видно агенту, і він може потрапити в запит до моделі. Якщо це вам не підходить, поставте `GIT_AGENT_AUTH=0`: тоді клонування, отримання і відправку робить бот.

## Розмова з агентом

Тут найбільше змін, і більшість із них непомітні, поки все працює. Помітні вони тоді, коли щось пішло не так.

- **Питання і плани Grok приходять кнопками.** Якщо агент Grok ставить уточнювальне питання або пропонує план, варіанти з’являються в Telegram. Якщо кнопок немає, агент отримує відмову і не зависає.
- **Кнопки швидкої відповіді** тепер працюють стабільно. У підказці агенту бот прямо просить ставити мітку `[[ask: ...]]` окремим рядком і не загортати її в лапки чи блоки коду: усередині коду кнопки не з’являються.
- **Черга повідомлень** виправлена. Сесія лишається зайнятою до фактичної доставки відповіді, тож повідомлення, що прийшло в цей момент, іде в чергу, а не запускає другий хід у тій самій сесії.
- **Контекстне вікно.** Якщо рушій надсилає дані про використання контексту, у підвалі відповіді з’являється відсоток заповнення. Якщо даних немає, підвал не змінюється.
- **Команди агента** більше не сприймаються як помилка в команді. Власні команди рушія (наприклад, у Grok це `/compact`, `/effort`, `/plan`) передаються агенту.
- **Повернення до старої сесії.** Якщо агент не зміг завантажити історію (`session/load`), бот один раз створює нову сесію і повідомляє, що історія недоступна. Раніше бот повторював завантаження, доки воно не спрацює.
- **Файли від агента.** Агент отримує нагадування копіювати згенеровані зображення та інші файли в папку, яку бот може надіслати, і віддає їх у Telegram файлом.
- **Довгі дифи** в `/git` і довгі команди в запитах дозволу згортаються. Видно початок і одразу кнопки дій, а повний текст розгортається натисканням.
- **Перезапуск.** Запити, що виконувалися в момент перезапуску служби, позначаються як перервані, і ви отримуєте зрозуміле повідомлення замість тиші.
- **Підсумкова відповідь** повторно надсилається під час тимчасового збою Telegram, а звичайним текстом іде лише після помилки розмітки.

## Теми, клавіатура і запрошення

Поки бот працював в одному чаті, великої потреби в цьому не було. Коли ним користуються кілька людей і теми, з’явилися зручності.

**Reply-клавіатура.** `/start` підключає меню з базовими командами: «Проєкт», «Файли», Git, «Рушій», «Модель», «Сесії», «Нова сесія», «Стоп», «Завершити сесію», «Мова» і «Документація». У адміністратора є окремий ряд: «Співробітники», «Активні», «Запросити», «Витрати». У режимі діалогів додається перемикач тем. Кнопки підписані вашою мовою. Клавіатура підключається один раз і не заважає під час зміни мови. Повернути її можна командою `/keyboard`, а `/keyboard off` прибирає повністю. Після натискання клавіатура згортається в іконку і не займає весь екран.

**Теми за проханням агента.** У режимі діалогів агент може створити окрему тему міткою `[[topic: Назва]]`. Бот створює тему сам, прив’язує її до поточного проєкту і рушія, пише в неї привітання і надсилає посилання. За одну відповідь створюється не більше трьох тем.

**Налаштування бота без BotFather.** У майстрі налаштування (`acpgram setup`) і в `/topics` для адміністратора з’явилося керування налаштуваннями через Bot API: увімкнення тем у приватному чаті, бічна панель тем, право користувачів створювати теми і заборона додавання бота до груп. Раніше все це доводилося робити в @BotFather.

**Запрошення з контактів.** Разом з одноразовим посиланням у `/invite` з’явилася кнопка «Запросити з контактів (до 10)». Відкривається вікно на 15 хвилин: усіх, кого ви додасте з контактів за цей час, бот одразу підключає з обраним рівнем доступу. Якщо людина прийшла за посиланням поза вікном `/invite`, адміністратору приходить картка вибору рівня, а запрошений не бачить слів «немає доступу».

Ще одна дрібниця: кнопки в діалозі тепер розпізнаються будь-якою з трьох мов. Зміна мови або `/topics` більше не надсилає агенту натискання старих кнопок як звичайний текст.

## Безпека і налаштування для команди

В 1.30 я писав про особисті простори і пісочницю на Linux. Відтоді додалася робота з секретами і обмеження, корисні, коли бот працює на спільному сервері.

- **Приховати змінні від агента.** `AGENT_ENV_HIDE` перелічує змінні середовища, які не передаються агенту. `AGENT_ENV_PASS`, навпаки, дозволяє потрібні. У пісочниці агенту передається мінімальний набір системних змінних і ключі його рушія.
- **Пісочниця адміністратора.** За замовчуванням адміністратор працює без пісочниці. `ADMIN_SANDBOX=1` ізолює і його агента в папках усередині `PROJECTS_ROOT`. Майстер налаштування пропонує цю опцію на Linux.
- **Обмеження моделей.** Якщо агент фактично використав модель, якої немає в списку, дозволеному адміністратором, запит зупиняється, а сесія закривається з зрозумілим повідомленням.
- **Ліміти і очищення.** Чотири нові налаштування, усі вимкнені за замовчуванням: `UPLOADS_QUOTA_MB` обмежує місце під завантаження, `TURN_IDLE_MINUTES` завершує завислий запит без активності, `HISTORY_KEEP_DAYS` і `LOGS_KEEP` вмикають очищення старої історії та архівів журналу.
- **Попередження адміністратору.** Бот один раз напише в чат, якщо співробітники працюють без пісочниці, адміністратор працює без пісочниці у спільній папці або `.env` доступний локальним групам Windows. Повторного попередження після виправлення не буде.
- **Секрети переживають перезапуск.** Очікування введення секрету зберігається в базі. Якщо служба перезапустилася, бот не прийме старий токен і попросить натиснути кнопку знову.
- **Рівень «Читання»** приховує в `/files` службові папки рушіїв (`.claude`, `.gemini`, `.codex`, `.opencode`), і агент не бачить їх через бот.

І одна зміна, яку треба знати тим, хто дає повний доступ. У 1.40.1 режим «Повний» для Gemini CLI і Antigravity CLI став повним автопілотом: агент не питає підтверджень. Для Gemini на рівні адміністратора раніше використовувався режим `autoEdit`, тепер `yolo`; його можна перевизначити через `GEMINI_ADMIN_MODE` або `ACP_MODE`. Для Antigravity у `agy acp` додано прапорець `--dangerously-skip-permissions`, він передається на рівні «Повний» і для адміністратора за `AGY_ADMIN_MODE=accept-edits`.

Якщо користувачу видано повний доступ, а агент на сервері працює без пісочниці, він може змінити все, до чого дотягнеться обліковий запис бота. Для команди, де є співробітники з повним доступом, я б увімкнув `AGENT_SANDBOX=bwrap` і `USER_WORKSPACES=1`.

## Встановлення і оновлення

- **Інсталятор для Windows** сам встановлює nssm, якщо його немає в системі (1.31.1). Файл завантажується з офіційного релізу, контрольна сума перевіряється, права адміністратора не потрібні. Шлях до nssm можна задати в `NSSM_PATH`.
- **`acpgram update`** знову працює. У 1.36.x з’ясувалося, що після переходу на завантаження інсталятора з релізу сам інсталятор не потрапляв до релізу, і оновлення падало з помилкою 404. Тепер обидва інсталятори (для Windows і для Linux/macOS) додаються до релізу і перевіряються підписами.
- **Команда `/help`** (1.31.0) надсилає посилання на сторінку довідки з ШІ-чатом і відкривається прямо в Telegram. Кнопка меню бота веде туди ж, її не потрібно налаштовувати в BotFather.
- **OpenCode** тепер бачить нові моделі одразу після `opencode auth login`: каталог оновлюється під час зміни авторизації (1.39.5).
- **Google для OpenCode.** `GOOGLE_API_KEY` передається процесу OpenCode як ключ провайдера Google (1.34.0).
- **Мови помилок.** Повідомлення про перевірку рушіїв, тайм-аути, вхід, пісочницю та помилки Git тепер українською, російською та англійською. У журналах служби і в командах терміналу тексти лишаються російською.

## Дрібниці

Список короткий, але кожна з цих речей колись заощадить вам час:

- Шляхи сервера в повідомленнях про помилки маскуються, а подробиці потрапляють лише в журнал.
- Повідомлення від незнайомців і сповіщення адміністратору більше не засмічують чат.
- Для Grok ключ не просять надсилати в чат: якщо `XAI_API_KEY` не задано, бот пояснює, що його треба додати в налаштування.
- Якщо для Qwen задано лише `OPENAI_API_KEY`, а OpenRouter і `QWEN_MODELS` не налаштовано, він бере моделі OpenAI, а не моделі OpenRouter: раніше це давало помилку `400 invalid model ID`.
- Для Grok у `/users` рівні доступу описано словами: «Читання» лише читає файли і шукає, «Звичайний» питає підтвердження, «Повний» не питає нічого.

## Що залишилося за кадром

Велика частина роботи за ці версії не видна користувачу: ядро розділено на модулі і домени, додано контракт адаптера для рушіїв, перевірки типів і лінтер, сотні тестів (зараз їх понад вісімсот), аудит безпеки в кілька етапів, перевірка збірки для публічного релізу та підписи релізів Sigstore. Для вас це означає, що бот став передбачуванішим, але інтерфейс майже не змінився через цю роботу.

Якщо знайшли помилку або не вистачає можливості, напишіть у [GitHub Issues](https://github.com/selesnow/acpgram/issues). Якщо AcpGram вам корисний, поставте [зірку на GitHub](https://github.com/selesnow/acpgram): це допомагає проєкту.

<!-- en -->

In the [previous article](https://alexey-seleznev.pro/blog/acpgram-1-30-proekty-fayly-i-git-iz-telegram/) I wrote about AcpGram 1.30.0: Git in Telegram, project files and secrets, a new project with one button. Since then more than seventy releases have shipped, from 1.30.0 to 1.40.1. Some added big features, some fixed what broke on real projects, and some were internal work with no visible change for users.

Here I focus first on what a bot user will notice, and I mention internal changes briefly at the end.

If AcpGram is already installed, you can update with one command. For the installer:

```sh
acpgram update
acpgram service restart
```

For npm:

```sh
npm install -g acpgram@latest
acpgram service restart
```

Your settings and session history are kept. If AcpGram is not installed yet, start with [the five steps on the project page](https://alexey-seleznev.pro/acpgram/#install).

The full list of changes by version is on the [releases page](https://github.com/selesnow/acpgram/releases), and the details for each version are in [NEWS.md](https://github.com/selesnow/acpgram/blob/main/NEWS.md).

## Eight agents instead of five

Already in 1.30 AcpGram worked with five engines: Claude Code, Codex, Gemini CLI, Antigravity CLI and OpenCode. The bot picks up all the engines it supports and lets you switch between them right in the chat with `/engine`. Now there are eight. Three were added.

**Grok Build CLI (`grok`)** arrived in 1.37.0. You pick it with `/engine`; it does not become the default engine. It signs in with an xAI key (`XAI_API_KEY`). Each team member's sessions and memory live in their own folder. The shared local login through `~/.grok` is no longer used. This matters on a shared server: one person cannot see another's history.

**Qwen Code (`qwen`)** arrived in 1.36.0. By default it uses free OpenRouter models; the list is set in `QWEN_MODELS`. If Qwen Code is already configured, AcpGram takes the models from its `settings.json`, and secret keys from the global config are not copied. The CLI version must be 0.29.0 or newer; the bot will not start an older one.

**GitHub Copilot CLI (`copilot`)** arrived in 1.40.0 and is the eighth engine. Sign-in needs the `COPILOT_GITHUB_TOKEN` token: a fine-grained PAT with the **Copilot Requests** permission, or the output of `gh auth token`. A classic `ghp_` token will not work. The token is passed only to Copilot itself and is hidden from its commands' environment. Owners of the free Copilot plan are covered too: the bot understands a catalog where only the "auto" model is available.

All engines share one interface: access levels "Read", "Normal" and "Full", streamed replies, confirmations as buttons, and token usage tracking. The bot checks each engine's CLI version at startup. The setting `ENGINE_VERSION_POLICY=warn` switches the check to warnings only, and the `<ID>_MIN_VERSION` variables set the minimum version. `/engine` now shows why an engine is unavailable instead of just saying it does not work.

## API keys kept away from the agent

Previously the provider key (OpenAI, Anthropic, Google, OpenRouter) was passed to the agent in its environment. That means the agent, and therefore the model, could see it, and any command output could reveal it.

Version 1.38.0 added the `API_KEY_PROXY=1` mode. The bot starts a local proxy on `127.0.0.1`. The agent gets a short-lived token, while the real key stays inside the bot process and is only added to requests sent to an allowed provider. Gemini, Claude, Antigravity, Codex and Qwen are supported. Grok and OpenCode are not available in this mode. If the proxy fails to start, the bot does not start either: it is better to stop than to run without protection.

Turning the proxy on without a sandbox shows the administrator a one-time warning, because without isolation the agent can still read the files that hold the keys.

## Git in Telegram: an extended menu

Version 1.30 brought `/git` with the basics: cloning, changes, save and push, branches, undo, publishing a project and merge requests. Version 1.39.0 added an **"🧰 Advanced"** menu, and "💾 Commit without push" and "🔄 Check for updates" moved to the main screen.

Now you can do the following from your phone:

- **Commit without pushing**, choosing files and writing your own message. Handy when the agent's work should be split into several commits.
- **Amend the last commit** and browse the **commit history** with the changes of each commit.
- **Revert or cherry-pick a commit.**
- **Stash**: set changes aside, including new files, and bring them back later.
- **Merge and rebase** with conflicts shown.
- **Tags** and **remote repositories**, if you have several.
- **A list of merge requests** with their status: what is open and what is closed.
- **Submodule status**, **Git LFS** and commit signing settings.

All the new operations go through the same checks as the old ones: a lock per repository, HTTPS only, and files with secrets never end up in commits. Branch and tag operations now respect not only `origin` but also the remote a branch is linked to. The list of protected branches can be set in `GIT_PROTECTED_BRANCHES`.

Version 1.39.3 fixed read safety. History, stash, branch and tag operations no longer run external `textconv`, `command` and `external` settings from the repository's local config. A config like that, arriving with a cloned repository, could have run someone else's command while you were viewing a diff.

The "🔄 Update token" button in the account card also came in 1.39.0: you can replace a token without disconnecting the account. The message with the token is deleted from the chat right away.

A note on the agent's Git access. Since 1.34.4 the setup wizard and `.env.example` default to `GIT_AGENT_AUTH=1`: the agent fetches and pushes changes itself. This is convenient, but in this mode the token is visible to the agent and could end up in a request to the model. If that does not suit you, set `GIT_AGENT_AUTH=0`: then the bot does cloning, fetching and pushing.

## Talking to the agent

This is where most of the changes are, and most of them stay invisible while everything works. They become noticeable when something goes wrong.

- **Grok's questions and plans come as buttons.** When the Grok agent asks a clarifying question or proposes a plan, the options appear in Telegram. If there are no buttons, the agent gets a refusal and does not hang.
- **Quick-reply buttons** now work reliably. The prompt to the agent explicitly asks it to put the `[[ask: ...]]` marker on its own line and not wrap it in quotes or code blocks: inside code, buttons do not appear.
- **The message queue** is fixed. The session stays busy until the reply is actually delivered, so a message arriving at that moment goes into the queue instead of starting a second turn in the same session.
- **Context window.** When an engine reports context usage, the reply footer shows the fill percentage. If there is no data, the footer does not change.
- **Agent commands** are no longer mistaken for a typo. An engine's own commands (for example, Grok's `/compact`, `/effort`, `/plan`) are passed to the agent.
- **Returning to an old session.** If the agent cannot load the history (`session/load`), the bot creates a new session once and tells you the history is unavailable. Previously it kept retrying the load.
- **Files from the agent.** The agent is reminded to copy generated images and other files into the folder the bot can send, and they are delivered to Telegram as files.
- **Long diffs** in `/git` and long commands in permission requests are collapsed. You see the beginning and the action buttons right away, and the full text expands on tap.
- **Restarts.** Requests that were running when the service restarted are marked as interrupted, and you get a clear message instead of silence.
- **The final reply** is sent again after a temporary Telegram failure, and falls back to plain text only after a markup error.

## Topics, keyboard and invitations

While the bot worked in a single chat, there was little need for this. Once several people and topics are involved, these conveniences matter.

**Reply keyboard.** `/start` shows a menu of the basic commands: "Project", "Files", Git, "Engine", "Model", "Sessions", "New session", "Stop", "End session", "Language" and "Docs". Administrators get an extra row: "Team", "Active", "Invite", "Usage". In topic mode a topic switch is added. The buttons are labelled in your language. The keyboard is attached once and is not affected by a language change. You can bring it back with `/keyboard`, and `/keyboard off` removes it completely. After a tap the keyboard collapses into an icon, so it does not take up the whole screen.

**Topics on the agent's request.** In topic mode the agent can open a separate topic with the marker `[[topic: Title]]`. The bot creates the topic itself, links it to the current project and engine, posts a welcome message there and sends you the link. No more than three topics are created per reply.

**Bot settings without BotFather.** The setup wizard (`acpgram setup`) and the administrator's `/topics` screen now manage bot settings through the Bot API: enabling topics in private chats, the topic sidebar, whether users may create topics, and blocking the bot from being added to groups. These used to be configured in @BotFather.

**Invitations from contacts.** Next to the one-time link in `/invite` there is a new button, "Invite from contacts (up to 10)". It opens a 15-minute window: everyone you add from your contacts during that time is connected immediately with the chosen access level. If someone arrives through a link outside the `/invite` window, the administrator gets a card to choose the access level, and the invitee does not see "no access".

One more detail: buttons in the chat are now recognised in all three languages. A language change or `/topics` no longer sends the agent old button presses as plain text.

## Security and settings for teams

In 1.30 I wrote about personal workspaces and the Linux sandbox. Since then, secret handling and limits have been added, which matter when the bot runs on a shared server.

- **Hiding variables from the agent.** `AGENT_ENV_HIDE` lists environment variables that are not passed to the agent. `AGENT_ENV_PASS`, on the other hand, allows the ones you need. In the sandbox the agent gets a minimal set of system variables and the keys for its own engine.
- **Administrator sandbox.** By default the administrator works without a sandbox. `ADMIN_SANDBOX=1` isolates their agent too, within the folders inside `PROJECTS_ROOT`. The setup wizard offers this option on Linux.
- **Model restriction.** If the agent actually used a model that is not on the administrator's allowed list, the request stops and the session closes with a clear message.
- **Limits and cleanup.** Four new settings, all off by default: `UPLOADS_QUOTA_MB` limits the space for uploads, `TURN_IDLE_MINUTES` ends a stalled request with no activity, and `HISTORY_KEEP_DAYS` and `LOGS_KEEP` enable cleanup of old history and log archives.
- **Warnings for the administrator.** The bot posts a one-time warning to the chat if team members work without a sandbox, the administrator works without one in a shared folder, or `.env` is readable by local Windows groups. There is no repeat warning after you fix it.
- **Secrets survive restarts.** A pending secret input is stored in the database. If the service restarts, the bot will not accept an old token and asks you to press the button again.
- **The "Read" level** hides the engines' service folders (`.claude`, `.gemini`, `.codex`, `.opencode`) in `/files`, so the agent cannot see them through the bot.

And one change you need to know if you grant full access. In 1.40.1 the "Full" level for Gemini CLI and Antigravity CLI became full autopilot: the agent asks for no confirmations. For Gemini at the administrator level, the mode used to be `autoEdit`, and it is now `yolo`; you can override it with `GEMINI_ADMIN_MODE` or `ACP_MODE`. For Antigravity, the flag `--dangerously-skip-permissions` is now added to `agy acp` at the "Full" level and for the administrator when `AGY_ADMIN_MODE=accept-edits`.

If a user has full access and the agent on the server runs without a sandbox, it can change anything the bot's account can reach. For a team with members who have full access, I would enable `AGENT_SANDBOX=bwrap` and `USER_WORKSPACES=1`.

## Installation and updates

- **The Windows installer** installs nssm by itself if it is missing (1.31.1). The file is downloaded from the official release, its checksum is verified, and administrator rights are not needed. The path to nssm can be set in `NSSM_PATH`.
- **`acpgram update`** works again. In 1.36.x it turned out that after switching to downloading the installer from the release, the installer itself was not attached to the release, and the update failed with a 404. Now both installers (for Windows and for Linux/macOS) are attached to the release and verified by signatures.
- **The `/help` command** (1.31.0) sends a link to the help page with an AI chat, which opens right in Telegram. The bot's menu button leads there too, and it does not need to be configured in BotFather.
- **OpenCode** now sees new models right after `opencode auth login`: the catalog refreshes when the authorization changes (1.39.5).
- **Google for OpenCode.** `GOOGLE_API_KEY` is passed to the OpenCode process as the Google provider key (1.34.0).
- **Error languages.** Messages about engine checks, timeouts, sign-in, the sandbox and Git errors are now in Russian, Ukrainian and English. The service logs and terminal commands stay in Russian.

## Small things

The list is short, but each of these will save you time at some point:

- Server paths in error messages are masked, and the details go only to the log.
- Messages from strangers and administrator notifications no longer flood the chat.
- For Grok the key is not requested in the chat: if `XAI_API_KEY` is not set, the bot explains that it needs to be added to the settings.
- If Qwen has only `OPENAI_API_KEY` set and neither OpenRouter nor `QWEN_MODELS` is configured, it uses OpenAI models rather than OpenRouter models. Previously this gave a `400 invalid model ID` error.
- For Grok in `/users`, the access levels are described in plain words: "Read" only reads files and searches, "Normal" asks for confirmations, "Full" asks for nothing.

## What stayed behind the scenes

Much of the work in these versions is invisible to users: the core was split into modules and domains, a contract for engine adapters was added, along with type checks and a linter, hundreds of tests (now more than eight hundred), several rounds of security audit, build checks for public releases and Sigstore release signatures. For you this means the bot has become more predictable, but the interface has barely changed because of this work.

If you find a bug or miss a feature, write to [GitHub Issues](https://github.com/selesnow/acpgram/issues). If AcpGram is useful to you, give it a [star on GitHub](https://github.com/selesnow/acpgram): it helps the project.
