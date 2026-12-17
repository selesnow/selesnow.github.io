---
title: 'AcpGram: агенты и Git прямо в Telegram'
title_ua: 'AcpGram: агенти й Git прямо в Telegram'
title_en: 'AcpGram: agents and Git right inside Telegram'
date: '2026-12-17'
slug: acpgram-agenty-i-git-v-telegram
tags:
- AcpGram
- AI
- Telegram
- GitHub
- Vibe coding
categories:
- AI
description: 'Кодовые агенты на вашем ноутбуке или сервере под управлением из Telegram, встроенный Git без токенов в переписке и полный цикл работы над проектом в трёхминутном ролике.'
description_ua: 'Кодові агенти на вашому ноутбуці чи сервері під керуванням із Telegram, вбудований Git без токенів у переписці та повний цикл роботи над проєктом у трихвилинному ролику.'
description_en: 'Coding agents on your laptop or server controlled from Telegram, built-in Git without tokens in the chat and a full project workflow in a three-minute video.'
---

<!-- ru -->

**AcpGram** — шлюз, который позволяет управлять кодовыми агентами, установленными на вашем ноутбуке или сервере, прямо через Telegram. Помимо удалённого управления, в AcpGram встроен полноценный Git: подключение GitHub и GitLab, клонирование, просмотр дифов, коммиты, ветки и Pull Request — всё из чата, без терминала и без токенов в переписке.

## Полный цикл за три минуты

В ролике показан весь путь работы над проектом из Telegram:

{{video: https://youtube.com/shorts/ZhYwV-bxzIY}}

- подключаем GitHub по коду, без токена;
- клонируем репозиторий из списка, с поиском по названию;
- просим агента доработать README обычным сообщением;
- смотрим, что изменилось: файлы, +/− строк и построчный diff по каждому;
- одной кнопкой сохраняем и отправляем на сервер — служебные файлы и секреты в коммит не попадают;
- забираем правки, сделанные с другого устройства;
- создаём ветку и открываем Pull Request — ссылка готова сразу.

Ещё в AcpGram есть теги, stash, история, submodules и подключение собственных Git-серверов — об этом в следующих роликах.

## Установка

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/selesnow/acpgram/main/install.ps1 | iex
```

Linux и macOS:

```bash
curl -fsSL https://raw.githubusercontent.com/selesnow/acpgram/main/install.sh | bash
```

После установки запустите мастер `acpgram setup`: он поможет создать Telegram-бота, подключить движок и оформить службу.

## Где смотреть дальше

- [Страница AcpGram](https://alexey-seleznev.pro/acpgram/) — возможности, скриншоты и установка в пять шагов.
- [Документация](https://alexey-seleznev.pro/acpgram/docs/) — подробно про [вход в Git без токена](https://alexey-seleznev.pro/acpgram/docs/#git-signin), [клонирование](https://alexey-seleznev.pro/acpgram/docs/#git-clone), [изменения и диффы](https://alexey-seleznev.pro/acpgram/docs/#git-changes), [ветки](https://alexey-seleznev.pro/acpgram/docs/#git-branches), [Pull Request](https://alexey-seleznev.pro/acpgram/docs/#git-mr) и [расширенные операции Git](https://alexey-seleznev.pro/acpgram/docs/#git-advanced).
- [Предыдущая статья про AcpGram 1.40](https://alexey-seleznev.pro/blog/acpgram-1-40-chto-izmenilos-posle-1-30/) — что изменилось между версиями 1.30 и 1.40.

<!-- ua -->

**AcpGram** — шлюз, який дозволяє керувати кодовими агентами, встановленими на вашому ноутбуці чи сервері, прямо через Telegram. Крім віддаленого керування, в AcpGram вбудовано повноцінний Git: підключення GitHub і GitLab, клонування, перегляд дифів, коміти, гілки та Pull Request — усе з чату, без терміналу й без токенів у переписці.

## Повний цикл за три хвилини

У ролику показано весь шлях роботи над проєктом із Telegram:

{{video: https://youtube.com/shorts/ZhYwV-bxzIY}}

- підключаємо GitHub за кодом, без токена;
- клонуємо репозиторій зі списку, із пошуком за назвою;
- просимо агента доопрацювати README звичайним повідомленням;
- дивимося, що змінилося: файли, +/− рядків і построковий diff по кожному;
- однією кнопкою зберігаємо й надсилаємо на сервер — службові файли та секрети до коміту не потрапляють;
- забираємо правки, зроблені з іншого пристрою;
- створюємо гілку й відкриваємо Pull Request — посилання готове одразу.

Ще в AcpGram є теги, stash, історія, submodules і підключення власних Git-серверів — про це в наступних роликах.

## Встановлення

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/selesnow/acpgram/main/install.ps1 | iex
```

Linux і macOS:

```bash
curl -fsSL https://raw.githubusercontent.com/selesnow/acpgram/main/install.sh | bash
```

Після встановлення запустіть майстер `acpgram setup`: він допоможе створити Telegram-бота, підключити рушій і оформити службу.

## Де дивитися далі

- [Сторінка AcpGram](https://alexey-seleznev.pro/acpgram/) — можливості, скриншоти та встановлення в п’ять кроків.
- [Документація](https://alexey-seleznev.pro/acpgram/docs/) — докладно про [вхід у Git без токена](https://alexey-seleznev.pro/acpgram/docs/#git-signin), [клонування](https://alexey-seleznev.pro/acpgram/docs/#git-clone), [зміни й дифи](https://alexey-seleznev.pro/acpgram/docs/#git-changes), [гілки](https://alexey-seleznev.pro/acpgram/docs/#git-branches), [Pull Request](https://alexey-seleznev.pro/acpgram/docs/#git-mr) та [розширені операції Git](https://alexey-seleznev.pro/acpgram/docs/#git-advanced).
- [Попередня стаття про AcpGram 1.40](https://alexey-seleznev.pro/blog/acpgram-1-40-chto-izmenilos-posle-1-30/) — що змінилося між версіями 1.30 та 1.40.

<!-- en -->

**AcpGram** is a gateway that lets you control coding agents installed on your laptop or server directly from Telegram. Beyond remote control, AcpGram has a full Git integration built in: connecting GitHub and GitLab, cloning, viewing diffs, commits, branches and Pull Requests — all from the chat, with no terminal and no tokens pasted into messages.

## The full cycle in three minutes

The video walks through the whole project workflow from Telegram:

{{video: https://youtube.com/shorts/ZhYwV-bxzIY}}

- connect GitHub with a code, no token;
- clone a repository from the list, with search by name;
- ask the agent to improve the README in a plain message;
- see what changed: files, +/− lines and a line-by-line diff for each;
- save and push with one button — service files and secrets never get into the commit;
- pull changes made on another device;
- create a branch and open a Pull Request — the link is ready right away.

AcpGram also has tags, stash, history, submodules and connections to your own Git servers — more on those in the next videos.

## Installation

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/selesnow/acpgram/main/install.ps1 | iex
```

Linux and macOS:

```bash
curl -fsSL https://raw.githubusercontent.com/selesnow/acpgram/main/install.sh | bash
```

After installation, run the `acpgram setup` wizard: it helps you create the Telegram bot, connect an engine and set up the service.

## Where to go next

- [AcpGram page](https://alexey-seleznev.pro/acpgram/) — features, screenshots and installation in five steps.
- [Documentation](https://alexey-seleznev.pro/acpgram/docs/) — details on [Git sign-in without a token](https://alexey-seleznev.pro/acpgram/docs/#git-signin), [cloning](https://alexey-seleznev.pro/acpgram/docs/#git-clone), [changes and diffs](https://alexey-seleznev.pro/acpgram/docs/#git-changes), [branches](https://alexey-seleznev.pro/acpgram/docs/#git-branches), [Pull Requests](https://alexey-seleznev.pro/acpgram/docs/#git-mr) and [advanced Git operations](https://alexey-seleznev.pro/acpgram/docs/#git-advanced).
- [Previous article on AcpGram 1.40](https://alexey-seleznev.pro/blog/acpgram-1-40-chto-izmenilos-posle-1-30/) — what changed between versions 1.30 and 1.40.
