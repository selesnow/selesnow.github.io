---
title: 'AcpGram: командная работа с код-агентами через Telegram'
title_ua: 'AcpGram: командна робота з код-агентами через Telegram'
title_en: 'AcpGram: team work with coding agents via Telegram'
date: '2026-12-28'
slug: acpgram-komandnaya-rabota
tags:
- AcpGram
- AI
- Telegram
- Vibe coding
categories:
- AI
description: 'Как пустить команду к AcpGram: приглашения, уровни доступа, личные входы и модели, свои папки проектов, лимиты и расход по каждому сотруднику.'
description_ua: 'Як надати команді доступ до AcpGram: запрошення, рівні доступу, особисті входи й моделі, свої папки проєктів, ліміти та витрати за кожним співробітником.'
description_en: 'How to open AcpGram to a team: invitations, access levels, personal logins and models, own project folders, limits and usage per teammate.'
---

<!-- ru -->

**AcpGram** можно поставить на общий сервер и пустить к нему всю команду — в том числе тех, кто не работает в терминале: всё управление идёт из Telegram. Каждый сотрудник пишет задачи агенту в своём чате, а администратор решает, кому что доступно. В этом ролике — обзор командной работы:

{{video: https://youtube.com/shorts/LSyeHI1zh9A}}

## Как добавить сотрудника

По умолчанию бот отвечает только владельцу (настройка `ALLOWED_USER_ID`). Остальных добавляют тремя способами:

- **Одноразовая ссылка.** `/invite` спрашивает уровень доступа и создаёт ссылку, которая действует 24 часа.
- **Приглашение из контактов.** Там же кнопка «👥 Пригласить из контактов» — можно подключить до 10 человек сразу.
- **Запрос доступа.** Человек пишет боту, администратор получает заявку и одобряет или отклоняет её кнопками.

Команда `/users` показывает список сотрудников. В карточке — уровень доступа, доступные агенты и модели, папка проектов и кнопка отзыва доступа.

## Уровни доступа

| Уровень | Что может агент |
|---|---|
| Чтение | только читает и анализирует, ничего не меняет |
| Обычный | спрашивает разрешение на правки и команды, запросы приходят сотруднику |
| Полный | работает с минимумом подтверждений или совсем без них |
| Администратор | полный доступ и управление сотрудниками |

Уровень «Полный» давайте только тем, кому доверяете: без песочницы агент работает с правами учётной записи бота и может менять файлы за пределами проекта.

## Свои агенты, модели и вход

- Новому сотруднику доступен только агент по умолчанию, остальных администратор включает переключателями в его карточке.
- Модели тоже ограничиваются в карточке. Если агент всё же выйдет на запрещённую модель, запрос остановится.
- У Claude Code, Codex, OpenCode, Grok и Antigravity у каждого сотрудника свой вход в свою учётную запись: подписка, лимиты и ключи администратора ему не передаются. Для Gemini, Qwen и Copilot по умолчанию вход общий, но сотрудник может прислать свой ключ через `/login` — бот удалит сообщение с ключом из чата.

## Свои папки и безопасность

- `USER_WORKSPACES=1` вместе с `PROJECTS_ROOT` даёт каждому сотруднику личную папку `<корень>/<Telegram ID>`. В `/users` можно назначить и любую существующую папку внутри корня — сотрудник не увидит чужие проекты и не поднимется выше своего пространства.
- На Linux агента можно изолировать песочницей (`AGENT_SANDBOX=bwrap`), чтобы он не выходил за пределы рабочей папки.

## Контроль и лимиты

- `/active` — кто работает прямо сейчас и кнопки завершения сессий.
- Одновременно у команды работает не больше трёх агентов сотрудников (`MAX_AGENTS`), администратор в лимит не входит; у одного сотрудника — до двух агентов, у администратора — до четырёх. Простаивающая сессия закрывается через 30 минут (`IDLE_MINUTES`).
- `/usage` — запросы, токены и стоимость по каждому сотруднику за 24 часа, 7 и 30 дней.
- `/settings` — администратор меняет основные параметры `.env` прямо из Telegram. Секреты и API-ключи в чат не попадают.

## Если бот работает в группе

В режиме приложения бота можно подключить к рабочей группе: доступ выдаётся по членству, бот отвечает на **@упоминание** и реплай, а у каждого участника свой диалог. Подробности — в разделе [«Рабочие группы»](https://alexey-seleznev.pro/acpgram/docs/#app-groups).

## Где смотреть дальше

- [Документация: работа в команде](https://alexey-seleznev.pro/acpgram/docs/#team) — приглашения, уровни доступа, папки, лимиты и `/usage` подробно.
- [Страница AcpGram](https://alexey-seleznev.pro/acpgram/) — возможности, скриншоты и установка в пять шагов.
- [Предыдущая статья: агенты и Git прямо в Telegram](https://alexey-seleznev.pro/blog/acpgram-agenty-i-git-v-telegram/) — полный цикл работы над проектом из чата.

<!-- ua -->

**AcpGram** можна встановити на спільний сервер і надати доступ усій команді — зокрема тим, хто не працює в терміналі: усе керування відбувається з Telegram. Кожен співробітник пише завдання агенту у своєму чаті, а адміністратор вирішує, кому що доступно. У цьому ролику — огляд командної роботи:

{{video: https://youtube.com/shorts/LSyeHI1zh9A}}

## Як додати співробітника

За замовчуванням бот відповідає лише власнику (налаштування `ALLOWED_USER_ID`). Решту додають трьома способами:

- **Одноразове посилання.** `/invite` запитує рівень доступу й створює посилання, яке діє 24 години.
- **Запрошення з контактів.** Там само кнопка «👥 Запросити з контактів» — можна підключити до 10 людей одразу.
- **Запит доступу.** Людина пише боту, адміністратор отримує заявку і схвалює або відхиляє її кнопками.

Команда `/users` показує список співробітників. У картці — рівень доступу, доступні агенти й моделі, папка проєктів і кнопка відкликання доступу.

## Рівні доступу

| Рівень | Що може агент |
|---|---|
| Читання | лише читає й аналізує, нічого не змінює |
| Звичайний | запитує дозвіл на редагування й команди; запити надходять співробітнику |
| Повний | працює з мінімумом підтверджень або зовсім без них |
| Адміністратор | повний доступ і керування співробітниками |

Рівень «Повний» надавайте лише тим, кому довіряєте: без пісочниці агент працює з правами облікового запису бота й може змінювати файли за межами проєкту.

## Свої агенти, моделі та вхід

- Новому співробітнику доступний лише агент за замовчуванням, решту адміністратор вмикає перемикачами в його картці.
- Моделі теж обмежуються в картці. Якщо агент усе ж використає заборонену модель, запит зупиниться.
- У Claude Code, Codex, OpenCode, Grok і Antigravity у кожного співробітника свій вхід до своєї облікової записи: підписка, ліміти й ключі адміністратора йому не передаються. Для Gemini, Qwen і Copilot за замовчуванням вхід спільний, але співробітник може надіслати свій ключ через `/login` — бот видалить повідомлення з ключем із чату.

## Свої папки й безпека

- `USER_WORKSPACES=1` разом із `PROJECTS_ROOT` дає кожному співробітнику особисту папку `<корінь>/<Telegram ID>`. У `/users` можна призначити й будь-яку наявну папку всередині кореня — співробітник не побачить чужі проєкти й не підніметься вище свого простору.
- На Linux агента можна ізолювати пісочницею (`AGENT_SANDBOX=bwrap`), щоб він не виходив за межі робочої папки.

## Контроль і ліміти

- `/active` — хто працює просто зараз і кнопки завершення сесій.
- Одночасно в команди працює не більше трьох агентів співробітників (`MAX_AGENTS`), адміністратор у ліміт не входить; в одного співробітника — до двох агентів, в адміністратора — до чотирьох. Сесія простою закривається через 30 хвилин (`IDLE_MINUTES`).
- `/usage` — запити, токени й вартість за кожним співробітником за 24 години, 7 і 30 днів.
- `/settings` — адміністратор змінює основні параметри `.env` прямо з Telegram. Секрети й API-ключі до чату не потрапляють.

## Якщо бот працює в групі

У режимі застосунку бота можна підключити до робочої групи: доступ видається за членством, бот відповідає на **@згадку** й реплай, а в кожного учасника свій діалог. Докладніше — у розділі [«Робочі групи»](https://alexey-seleznev.pro/acpgram/docs/#app-groups).

## Де дивитися далі

- [Документація: робота в команді](https://alexey-seleznev.pro/acpgram/docs/#team) — запрошення, рівні доступу, папки, ліміти та `/usage` докладно.
- [Сторінка AcpGram](https://alexey-seleznev.pro/acpgram/) — можливості, скріншоти й встановлення в п’ять кроків.
- [Попередня стаття: агенти й Git прямо в Telegram](https://alexey-seleznev.pro/blog/acpgram-agenty-i-git-v-telegram/) — повний цикл роботи над проєктом із чату.

<!-- en -->

You can install **AcpGram** on a shared server and open it to the whole team — including people who never touch a terminal: everything is controlled from Telegram. Each teammate sends tasks to the agent in their own chat, and the administrator decides who can do what. This video gives an overview of team work:

{{video: https://youtube.com/shorts/LSyeHI1zh9A}}

## How to add a teammate

By default the bot answers only the owner (the `ALLOWED_USER_ID` setting). Others are added in three ways:

- **One-time link.** `/invite` asks for the access level and creates a link valid for 24 hours.
- **Invite from contacts.** The same screen has the “👥 Invite from contacts” button — up to 10 people at once.
- **Access request.** The person writes to the bot, and the administrator gets a request and approves or rejects it with buttons.

The `/users` command lists your teammates. A card shows the access level, available agents and models, the project folder and a revoke access button.

## Access levels

| Level | What the agent can do |
|---|---|
| Read-only | only reads and analyzes, changes nothing |
| Standard | asks permission for edits and commands; requests go to the teammate |
| Full | works with minimal confirmations or none at all |
| Administrator | full access and teammate management |

Give the “Full” level only to people you trust: without the sandbox the agent runs with the bot account’s rights and can change files outside the project.

## Personal agents, models and logins

- A new teammate only gets the default agent; the administrator enables the rest with toggles on their card.
- Models can be limited on the card too. If the agent does use a disallowed model, the request is stopped.
- With Claude Code, Codex, OpenCode, Grok and Antigravity every teammate signs in to their own account: the administrator’s subscription, limits and keys are not passed to them. Gemini, Qwen and Copilot share a login by default, but a teammate can send their own key via `/login` — the bot deletes the message with the key from the chat.

## Own folders and security

- `USER_WORKSPACES=1` together with `PROJECTS_ROOT` gives each teammate a personal folder `<root>/<Telegram ID>`. In `/users` you can also assign any existing folder inside the root — a teammate never sees other people’s projects and cannot go above their own space.
- On Linux the agent can be isolated with a sandbox (`AGENT_SANDBOX=bwrap`) so it cannot leave the working folder.

## Control and limits

- `/active` — who is working right now, with buttons to end sessions.
- The team runs no more than three teammate agents at once (`MAX_AGENTS`); the administrator is not counted. One teammate can have up to two agents, the administrator up to four. An idle session closes after 30 minutes (`IDLE_MINUTES`).
- `/usage` — requests, tokens and cost per teammate over 24 hours, 7 and 30 days.
- `/settings` — the administrator edits the main `.env` settings right from Telegram. Secrets and API keys never appear in the chat.

## When the bot works in a group

In application mode the bot can be connected to a work group: access is granted by membership, the bot replies to **@mentions** and replies, and every participant has their own dialog. See [“Work groups”](https://alexey-seleznev.pro/acpgram/docs/#app-groups) for details.

## Where to go next

- [Documentation: team work](https://alexey-seleznev.pro/acpgram/docs/#team) — invitations, access levels, folders, limits and `/usage` in detail.
- [AcpGram page](https://alexey-seleznev.pro/acpgram/) — features, screenshots and installation in five steps.
- [Previous article: agents and Git right inside Telegram](https://alexey-seleznev.pro/blog/acpgram-agenty-i-git-v-telegram/) — the full project workflow from the chat.
