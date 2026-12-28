## What AcpGram is {#intro}

AcpGram is a bridge between Telegram and coding agents. You install it on your computer or server, and it runs an agent there: Claude Code, OpenAI Codex, Gemini CLI, Antigravity CLI, OpenCode, Qwen Code, Grok Build CLI or GitHub Copilot CLI. You send a task to the bot in Telegram, the agent reads files, runs commands and edits code in the selected project, and the progress, confirmation requests and result arrive in the chat.

AcpGram does not replace the agent and does no “thinking” of its own. It is a remote control: one bot with a shared interface and commands, in which you switch the agent, model, project and session.

The project is free and open source (MIT license). You pay only for the agent itself — a subscription or its provider’s API, just as you do when working in the terminal. With OpenCode you can start without paying anything: it has free models that need no key.
News channel in Telegram: [@acpgram](https://t.me/acpgram).


### How it works {#how-it-works}

1. **Telegram.** You write to the bot from your phone or computer.
2. **AcpGram.** The bot runs on your machine and connects to Telegram itself. You need no public IP, no open ports and no cloud intermediary.
3. **Agent.** AcpGram starts the agent as a subprocess on the same machine and talks to it over the open [Agent Client Protocol](https://agentclientprotocol.com) (ACP).

The agent works where AcpGram is installed. While that machine is off or asleep, the bot does not answer. After a reboot, the service starts the bot by itself.

To control several machines, create a separate bot for each one and install AcpGram on each with its own token.

### Supported agents {#agents}

| Agent | What the machine needs | Authorization |
|---|---|---|
| Claude Code | Claude Code and the `claude-agent-acp` bridge | account sign-in, `ANTHROPIC_API_KEY`, or `/login` (subscription token) |
| OpenAI Codex | Codex CLI and the `codex-acp` bridge | `codex login`, `OPENAI_API_KEY`, or sign-in from the bot — `/login` |
| Gemini CLI | Gemini CLI only | account sign-in, `GEMINI_API_KEY`, or Vertex AI |
| Antigravity CLI | Antigravity CLI 1.5 or later | a personal Google sign-in for each teammate (also via `/login`), or a Gemini API key |
| OpenCode | OpenCode only | free models without a key, provider keys, or `/login` (GitHub Copilot) |
| Qwen Code | Qwen Code 0.29.0 only | a key for the `QWEN_AUTH_TYPE` sign-in type: OpenRouter/OpenAI/DashScope, Anthropic, Gemini, Vertex AI; your own endpoint via `QWEN_BASE_URL` |
| Grok Build CLI | Grok Build CLI 1.0.92 | `XAI_API_KEY` or sign-in with `/login` (per teammate); selected with `/engine` |
| GitHub Copilot CLI | GitHub Copilot CLI 1.0.122 | `COPILOT_GITHUB_TOKEN`, `GH_TOKEN`, your own provider (BYOK), or `/login`; Copilot Free and paid plans |

One agent is enough. You can connect the others later: AcpGram finds the installed ones by itself.

### Requirements {#requirements}

- Windows, Linux or macOS. Tested on Windows Server and Linux (Ubuntu); macOS uses the same code as Linux.
- Node.js. The one-command installer sets up a private Node.js 24 by itself if no suitable version is found. Installing through npm needs Node.js 22.13 or later; running from source needs Node.js 24.
- For the Windows service — NSSM: the one-command installer sets it up by itself without administrator rights; with npm, run `winget install --id NSSM.NSSM -e`. NSSM is not needed for console runs.
- At least one agent from the table above.
- A Telegram bot and its token from [@BotFather](https://t.me/BotFather).
- For the Git section — `git` installed. For the sandbox on Linux — the `bubblewrap` package.

AcpGram itself has no npm dependencies.

## Installation {#install}

Installation usually takes a few minutes. If your agent already works in the terminal, you need two or three commands.

### Step 1. Prepare the agent {#install-agent}

Choose the agent you use. The `npm` commands require Node.js with npm. If `npm` on Windows says that running scripts is disabled, see [the fix](#powershell-scripts).

**OpenCode** is the easiest start: it works right away on free models, with no keys or accounts.

```sh
npm install -g opencode-ai
```

You can skip this step: if the machine has no agent at all, the AcpGram setup wizard offers to install OpenCode for you.

**Qwen Code.** Installs through npm and connects over ACP via an OpenAI-compatible API. Version 0.29.0 is required: AcpGram checks it at startup and disables CLI auto-update. The easiest start is free OpenRouter models: set `OPENROUTER_API_KEY` in `.env`, and AcpGram prepares Qwen settings automatically.

```sh
npm install -g @qwen-code/qwen-code@0.29.0
```

By default AcpGram uses free OpenRouter models: Nemotron 3.5 Lightning, Nemotron 3 Ultra 550B and ERNIE 5.5 Flash Preview. You can set your own model list in `QWEN_MODELS`, or point Qwen to another OpenAI-compatible endpoint with `QWEN_BASE_URL`. Only `OPENROUTER_API_KEY` and `OPENAI_API_KEY` are supported; another key requires extending the engine keys or passing it through `AGENT_ENV_PASS`.

**Claude Code.** You need Claude Code itself and the bridge that AcpGram uses to talk to it:

```sh
npm install -g @anthropic-ai/claude-code@latest
npm install -g @agentclientprotocol/claude-agent-acp
```

Run `claude` and sign in to your account, or enter the `ANTHROPIC_API_KEY` key in the AcpGram wizard. On Windows, Git for Windows comes in handy.

**OpenAI Codex.** You need Codex CLI and the bridge:

```sh
npm install -g @openai/codex
npm install -g @agentclientprotocol/codex-acp
codex login
```

Instead of `codex login`, you can set `OPENAI_API_KEY`. On Windows, the “Read-only” and “Standard” modes need a working Codex sandbox; if commands fail with the `runner pipe-in` error, use the “Full” level.

**Gemini CLI.** No bridge is needed:

```sh
npm install -g @google/gemini-cli
```

Run `gemini` and authorize, or set `GEMINI_API_KEY`.

**Antigravity CLI.** Version 1.5 or later is required. No bridge is needed; signing in through Google once is enough:

```sh
agy acp --login
```

Instead of signing in, you can work with a Gemini API key: set `GEMINI_API_KEY` and add `"modelProvider": "gemini"` to the Antigravity `settings.json` (`~/.gemini/antigravity-cli/settings.json`).

**Grok Build CLI.** AcpGram supports version 1.0.92 and starts the agent with `grok agent stdio`. No bridge is needed. Enter `XAI_API_KEY` in the AcpGram wizard, or use an existing local sign-in; the `grok.com` browser login is not used. In Docker, `GROK_DISABLE_AUTOUPDATER=1` keeps the version fixed.

```sh
npm install -g @xai-official/grok@1.0.92
grok version
```

Grok cannot be set through `DEFAULT_ENGINE`: select it with `/engine`.

**GitHub Copilot CLI.** AcpGram supports version `1.0.122`, starts the agent with `copilot --acp --stdio` and disables auto-update (`COPILOT_AUTO_UPDATE=false`). Requires GitHub Copilot Free or a paid plan; enter `COPILOT_GITHUB_TOKEN` in the AcpGram wizard or `.env` (a fine-grained PAT with the **Copilot Requests** permission or a token from `gh auth token`; classic `ghp_` tokens do not work).

```sh
npm install -g @github/copilot@1.0.122
copilot --version
```

### Step 2. Create a bot in Telegram {#install-bot}

Open [@BotFather](https://t.me/BotFather), send `/newbot` (or tap “Create a New Bot” in its window), choose a name and copy the token it sends you. This takes a minute.

You do not have to turn on topics in `@BotFather` manually: the setup wizard and `/topics` can enable private chat topics with a sidebar and disallow adding the bot to groups by themselves (see [“Dialogs” mode](#topics)).

{{shot: botfather | The @BotFather window with the “Create a New Bot” button}}

### Step 3. Install AcpGram {#install-acpgram}

**With one command (recommended).** Windows, in PowerShell:

```powershell
irm https://raw.githubusercontent.com/selesnow/acpgram/main/install.ps1 | iex
```

Linux and macOS, in the terminal:

```sh
curl -fsSL https://raw.githubusercontent.com/selesnow/acpgram/main/install.sh | bash
```

The installer downloads the latest release, verifying its checksum, into `%LOCALAPPDATA%\acpgram` (Windows) or `~/.local/share/acpgram` (Linux, macOS), sets up a private Node.js 24 and NSSM for the Windows service without administrator rights if needed, adds the `acpgram` command to `PATH` and starts the setup wizard right away.

**Through npm.** If Node.js 22.13 or later is already installed:

```sh
npm install -g acpgram
acpgram setup
```

> On Windows, NSSM is only needed for the service. The one-command installer sets it up by itself; `ACPGRAM_NO_NSSM=1` skips that installation. With npm, run `winget install --id NSSM.NSSM -e`. NSSM is not needed to run the bot in a console.

> On Windows, PowerShell may say that running scripts is disabled on this system and refuse to start `npm` or `acpgram`. The one-command fix: [Windows: "running scripts is disabled"](#powershell-scripts).

With this kind of installation, the settings (`.env`) and the database (`data/bot.db`) live in `~/.acpgram` (or in the folder from `ACPGRAM_HOME`) and are not lost when the package is updated.

### Step 4. Setup wizard {#setup-wizard}

The wizard starts by itself after installation. You can run it again with the `acpgram setup` command: the current values are filled in.

1. **Bot token.** The wizard checks it with Telegram right away and shows the bot’s name (falling back to an active username if the primary username is disabled).
2. **Telegram bot settings.** If topics, the topic sidebar or group restrictions are not configured yet, the wizard offers to apply the recommended settings in one step — without opening `@BotFather`.
3. **Administrator.** Send your bot any message — the wizard detects your Telegram ID by itself. You can also enter the ID manually.
4. **Projects root** — optional. If you set it, the wizard also asks about [personal workspaces](#workspaces).
5. **Sandbox** — only on Linux and only if `bubblewrap` is installed (see [agent sandbox](#sandbox)). The wizard also offers to enable `ADMIN_SANDBOX=1` to sandbox the administrator’s agent.
6. **Agents.** The wizard finds the installed agents, writes down their full paths (so that they are also found under the service) and offers to choose the default agent. If none is installed, it offers to install OpenCode right away.
7. **API keys** — optional. The token, keys and password are entered hidden.
8. **Saving.** The wizard writes `.env` (readable only by the owner, with `GIT_AGENT_AUTH=1` by default for new installations), creates the database and sends you a test message in Telegram.
9. **Service.** The wizard offers to register the bot as a service so that it starts together with the system.

{{shot: setup-wizard | The AcpGram setup wizard in the terminal}}

After that, open the bot in Telegram and send `/start`.

### Service and autostart {#service}

The service starts the bot together with the system and restarts it after a failure. The wizard usually installs it, but you can also manage it manually:

```sh
acpgram service install
acpgram service status
acpgram service restart
acpgram service stop
acpgram service uninstall
```

| OS | How the service works |
|---|---|
| Windows | a service through [NSSM](https://nssm.cc): the AcpGram installer sets it up by itself, with npm run `winget install --id NSSM.NSSM -e`; terminal run as administrator |
| Linux | `systemd --user`; for the bot to work without anyone logged in, run `sudo loginctl enable-linger $USER` |
| macOS | LaunchAgent (`launchd`) |

On Windows, the service needs the **password** of your account: the agents are signed in under it. If you sign in with a Microsoft account, this is that account’s password, not the Windows PIN. An account without a password cannot run the service. The password is not shown on screen and the bot does not store it.

`acpgram service stop` stops the service without removing it: after a reboot it starts again. The service log is `data/service.log` in the bot’s data folder (on Linux also `journalctl --user -u acpgram -f`).

### Several bots on one server {#multi}

You need this when one server hosts several applications (one installation serves one application) or a working and a test bot. An **instance** is one bot: its own Telegram token, its own data folder (`.env`, `data/`: database, outgoing files, logs, personal sign-ins) and its own service. The code is installed once; instances differ only by the data folder.

```sh
acpgram --home C:\bots\sales\bot setup
acpgram --instance sales service install
acpgram --instance sales service restart
acpgram instances
```

- **Instance name.** `ACPGRAM_INSTANCE` in `.env` (a–z, 0–9, hyphen, up to 32 characters). The service is named `acpgram-<name>` and shown as “AcpGram (<name>)”. Without a name it is the default instance, as before. The setup wizard asks for the name itself when another instance or the `acpgram` service already exists.
- **Choosing an instance.** `--home <folder>` selects by data folder, `--instance <name>` by the list of instances; the flag can go anywhere in the command, both at once are not allowed. The service remembers its own folder, so the folder you run the command from does not matter.
- **The list of instances.** `acpgram instances` shows each bot’s folder, its service, whether it is running and — if `APP_PROJECT` is set — the application project folder (only that setting is read from `.env`, other values and secrets are never shown). The list is stored in `~/.acpgram/instances.json` (no tokens, only a short hash to spot a repeated token) and is shared by one OS account.
- **One token — one bot.** Two bots with the same token cannot work: Telegram answers `409 Conflict`. The bot writes about it to the log and tells the administrator once, then retries with growing pauses (30 s to 5 min). `acpgram instances` and the wizard warn about a repeated token in advance.
- **One application project — one bot.** A project in `APP_PROJECT` is held by a lock in its `.git` folder. While another running bot owns the project, the application is not ready and the administrator sees the reason; after the other bot stops, press “Reload config”.
- **Limits add up.** `MAX_AGENTS` and the other limits apply to each instance separately; the server load is their sum (with several instances, `/settings` reminds you of this). One agent takes about 300–600 MB of RAM; leave about 2 GB for the system. Total `MAX_AGENTS` across all instances: 4 GB of RAM — 3–6, 8 GB — 10–20, 16 GB — 23–45, 32 GB — 50–100.
- **What is shared.** The shared agent sign-in in the OS account home folder (`~/.claude`, `~/.codex`, `~/.gemini`) is common to all bots of that account. For different accounts use personal sign-in or run the services under different OS accounts. Docker is an alternative: one container per bot.

### Updating {#update}

If you installed with the installer:

```sh
acpgram update
acpgram service restart
```

If through npm:

```sh
npm install -g acpgram@latest
acpgram service restart
```

The installer and `acpgram update` download the latest public GitHub release, not the `main` branch. Settings and session history are kept.

### Docker {#docker}

The image already contains all eight agents and the bridges: you do not need to install anything on the host, and the wizard is not needed either. You need Git and Docker with Docker Compose.

```sh
git clone https://github.com/selesnow/acpgram.git
cd acpgram
cp .env.example .env
```

In `.env`, fill in the bot token, your Telegram ID, the agent key and the projects folder. For example, for Gemini CLI:

```sh
TELEGRAM_BOT_TOKEN=YOUR_BOT_TOKEN
ALLOWED_USER_ID=YOUR_TELEGRAM_ID
DEFAULT_ENGINE=gemini
GEMINI_API_KEY=YOUR_API_KEY
GROK_DISABLE_AUTOUPDATER=1
PROJECTS_DIR=./projects
```

```sh
docker compose up -d --build
docker compose logs -f
```

- `PROJECTS_DIR` is the projects folder on the host. In the container it becomes `/projects`: this is the root for `/project`. The agent sees only this folder.
- Authorization uses the keys from `.env`: Gemini — `GEMINI_API_KEY`, Claude Code — `ANTHROPIC_API_KEY` or `/login`, Codex — `OPENAI_API_KEY` or `/login`, Grok Build CLI — `XAI_API_KEY` or `/login`, GitHub Copilot CLI — `COPILOT_GITHUB_TOKEN` or `/login`, OpenCode — no key on free models or `/login`, Qwen Code — a key for `QWEN_AUTH_TYPE`.
- Antigravity CLI: each person has their own Google sign-in — via `/login` in the bot (personal folder), or a Gemini API key and `"modelProvider": "gemini"` in the settings.
- Grok Build CLI is selected with `/engine`, not `DEFAULT_ENGINE`; `GROK_DISABLE_AUTOUPDATER=1` keeps version 1.0.92.
- GitHub Copilot CLI is pinned to `1.0.122` with `COPILOT_AUTO_UPDATE=false`; sessions and settings are stored in `bot-data` (`homes/<id>/.copilot`).
- To build a lighter image, list the agents you need in `ENGINES` (`ENGINES=gemini claude`); `DEFAULT_ENGINE` must be one of those built. Grok cannot be set as `DEFAULT_ENGINE`.
- The bot in the container runs as the `node` user (uid 1000). For the agent to be able to change files, the projects folder must be writable by this uid: `sudo chown -R 1000:1000 <folder>`.
- Settings, sign-ins and agent history are stored in volumes and survive a container update. `docker compose down -v` deletes them.
- If you need R, Python or other tools, make your own `Dockerfile` on top of the image.

Docker or a direct installation? Installed directly, the agent gets everything installed on the machine and works with the rights of the bot’s account. In Docker it is isolated from the system and sees only the projects folder, but its tools are also limited to those in the image. The [agent sandbox](#sandbox) is not supported in Docker.

### Running from source {#from-source}

You need Git and Node.js 24 or later.

```sh
git clone https://github.com/selesnow/acpgram.git
cd acpgram
npm run setup
```

If you declined the service, start the bot with the `npm start` command. The first run without `.env` opens the setup wizard by itself. You can also do without the wizard: copy `.env.example` to `.env`, fill it in and run `npm start`.

### Moving from the installer to npm {#migrate-npm}

On Windows, the installer adds the `%LOCALAPPDATA%\acpgram\bin` folder to `PATH`. If you then install AcpGram through npm, Windows may keep calling the old version.

1. Stop and remove the previous service: `acpgram service uninstall`. Otherwise the token stays in use, and Telegram returns a `Conflict` error.
2. Check which command is called: `Get-Command acpgram`.
3. Remove the old folder from the user `PATH`:

```powershell
[Environment]::SetEnvironmentVariable("Path", (([Environment]::GetEnvironmentVariable("Path", "User") -split ';') | Where-Object { $_ -notlike '*\acpgram\bin' }) -join ';', "User")
```

4. Open a new terminal window and run `acpgram setup`: the wizard finds the previous installation and offers to move `.env` and the database.

## First steps in the bot {#first-steps}

### The /start screen {#start-screen}

The `/start` command shows what you are currently working with: the agent, model, access level and project. Under the message are buttons for the main actions, and below them the list of commands.

{{shot: start | The /start screen: agent, model, access level, project and action buttons}}

The buttons repeat the commands: project, new session, past sessions, agent, model, ending the session, files, Git, language, dialogs mode. The administrator also has teammates, invitation and active sessions. You can bring back the hidden keyboard with `/keyboard` (see the [button menu](#reply-keyboard)).

### Button menu and /keyboard {#reply-keyboard}

The `/start` command attaches the keyboard with the main actions once and remembers that. Later greetings and `/language` do not change it, so the menu does not pop up every time you return to the chat.

If the keyboard is hidden or has disappeared, send `/keyboard`. In [“Dialogs” mode](#topics), it is attached by itself in every new topic together with the greeting.

When the keyboard is attached, Telegram expands it in the chat. You can hide it with Telegram’s keyboard icon in the input field and open it from there; the bot has no separate “Hide menu” button. On some Android clients with topics, the keyboard may appear only inside a topic, not in General: that is a client limitation, the bot sends it correctly.

### How to give a task {#first-task}

1. Choose a project: `/project` (see [Projects](#projects)).
2. Write the task as a regular message, as you would to a colleague: “find out why the authorization test fails and fix it”.
3. Follow the progress and answer permission requests with the buttons.
4. Get the answer and, if needed, files.

You can attach a screenshot, document or archive to a message: the caption becomes the request (see [Files](#files)).

### Progress and the answer {#progress}

While the agent is working, the bot shows a draft message:

- while the agent is starting — Telegram’s animated dots;
- then the reasoning header and the progress: the last five steps, a counter of the rest and the running time;
- if the agent sent the bot its plan — a “Plan: 3/7” block with the items (see [Work plan](#plan));
- as soon as the answer starts coming — the last step and the answer text itself.

{{shot: progress | The draft once the answer starts: the agent’s last step and the text it is writing}}

{{shot: progress-2 | The same draft at another moment: a step the agent has already completed}}

The final answer arrives formatted: headings, lists, tables, code blocks. At the end there is a collapsed “Work log” block with all the steps and a footer: the agent, the actual model, the reasoning level, tokens, context window usage (when the agent reports it), cost (for Claude Code and OpenCode), the project and the response time.

If Telegram fails to accept the final message temporarily, the bot retries; if formatting fails, it sends plain text. If the bot restarts while the agent is working, the request is marked as interrupted: you get a clear message instead of silence.

{{shot: answer | The agent’s final answer: text, the collapsed work log and a footer with the model, tokens, cost, project and time}}

### Work plan {#plan}

Some agents keep a to-do list and send it to the bot. The draft then shows a “Plan: 3/7” block with the items and marks: ✅ done, ▶️ in progress, ▫️ ahead. The block is visible only while the agent works: when the answer arrives, it disappears together with the draft.

This does not always happen, and it depends on the agent, not on the bot:

- **OpenCode** does not send its plan to the bot. It does keep a to-do list, but in the progress it looks like an ordinary “Work plan” step.
- **Claude Code and Codex** can send a plan, but do not do so in every task: often the agent simply writes the list as text in its answer.
- **Gemini CLI and Antigravity CLI:** showing the plan is not confirmed.

If there is no “Plan” block, you can still get a plan: ask the agent to make a to-do list first and mark the items as it goes. It will write the list as text, as in the screenshot below.

{{shot: plan-text | An agent without the “Plan” block: a six-item to-do list written as text in the answer}}

**Claude Code’s planning mode.** Claude Code has a planning mode of its own: the agent first writes a plan, saves it to a file and asks you to approve it. The bot shows this request with Claude Code’s own options: approve and confirm edits manually, approve and work without confirmations, approve and switch to auto mode, or reject. Options that would give the agent more freedom than your access level allows are not shown.

{{shot: plan-approve | Claude Code’s request to approve a plan: options for how to continue and the reject button}}

The request itself does not contain the text of the plan. If you want to read the plan before approving it, ask the agent to send it to the chat first.

### Permission requests {#permissions}

When the agent needs permission for a command or a file edit, the bot sends a request with buttons:

- **“Allow”** — this action only;
- **“Allow for this session”** — this action and the same kind of actions until the end of the session;
- **“Reject”**.

A command is shown as a code block, and a file edit request shows the diff: exactly what the agent will change, not just the path. Long commands and multi-line diffs collapse into an expandable quote with a preview of the beginning, keeping the action buttons immediately visible on screen.

{{shot: permission | A permission request for a command: the command in a code block and the “Allow”, “For this session: this exact command” and “Reject” buttons}}

{{shot: permission-diff | A permission request for a file edit with the diff; below it, the mark that the edit was allowed for this session}}

How “for this session” works:

- the button says exactly what will be allowed;
- file edits are allowed as a whole;
- commands — by program name: once you allow `ls`, all `ls …` commands run without asking;
- for programs with subcommands (`git`, `npm`, `docker` and the like) — by program and subcommand: once you allow `git status`, all `git status …` commands run, but not `git push`;
- shells (`bash -c`, `powershell`, `cmd /c`, `sudo`), interpreters (`python`, `node`, `Rscript`, `npx`), and commands with substitutions, output to a file or variables before the program are allowed only when they are exactly the same;
- in a compound command, every part must be allowed.

A long command is shown as its beginning and end with a truncation mark; log lines are truncated too.

The rule lives as long as the agent process runs: until `/new`, `/close`, closing on idle or a bot restart. There is no “allow forever” option in the chat.

Whether requests come at all depends on the [access level](#access-levels).

### Quick reply buttons {#quick-replies}

When the agent offers a choice (“Which option should I apply?”), the options arrive as buttons right in its answer. Pressing one sends the option’s text to the agent as your message. The bot recognizes the `[[ask: …]]` marker when it is on its own line outside a code block; inside backticks or a code block it stays plain text.

{{shot: quick-reply | A question from the agent with quick reply buttons}}

### A message while the agent is working {#queue}

A message sent while the agent is handling a request is not lost. The bot puts it in a queue and sends it to the agent as soon as the agent finishes. Under the notification there are two buttons: “Stop and send this now” and “Do not send”. The queue holds one message: a new one replaces the previous one.

{{shot: queue | The queue notification with the “Stop and send this now” and “Do not send” buttons}}

### Reply with a quote {#quotes}

Reply to a message from the agent with a fragment of it selected: the agent gets both your text and that fragment. This is handy for requests like “rewrite this part”.

### Stopping a request {#stop}

The `/stop` command or the stop button under the draft interrupts the running request, and terminates the agent process if it did not respond to the cancellation. The session stays: you can write the next message right away.

A typo in a command (`/modle`) is not sent to the agent: the bot asks whether you meant `/model`. Commands reported by the agent itself are sent straight to it and are not treated as typos. The bot answers a voice message, video or sticker with a hint.

## Projects {#projects}

A project is the folder the agent works in. The choice is remembered for each user.

### Choosing a project {#project-select}

The `/project` command shows folders as buttons. Recent projects are at the top, you can browse through folders, and you select the one you need with the “Select this folder” button.

{{shot: project | The /project screen: folders in the projects root and buttons to select a folder, create a project and clone from Git}}

A faster way is to give a name or a path:

```text
/project landing
/project C:\my-app
/project ~/projects/web
```

What you can choose depends on the settings:

- without `PROJECTS_ROOT` (a personal installation) — any existing folder, the home folder by default;
- with `PROJECTS_ROOT` — only folders inside the root;
- with `PROJECTS_ROOT` and `USER_WORKSPACES=1` — each teammate has a folder of their own inside the root (see [teammate project folders](#workspaces)); the folder can also be set individually in the teammate card in `/users`.

### New project {#project-new}

The “➕ New project” button in `/project` asks for a name, creates a folder in the currently open place and makes it the working folder right away. If the name is not suitable (a path, a reserved name, a leading dot), the bot asks you to change it. “Cancel” or any command cancels the wait.

The administrator has the button everywhere; a teammate has it in their personal workspace.

### A project from a repository {#project-clone}

The “⬇️ From Git” button in `/project` shows your repositories on the connected services as a list with search. The selected repository is cloned and becomes the project right away. You need to connect an account in `/git` first (see [Git](#git)).

## Sessions and dialogs {#sessions}

A session is one conversation with the agent: it remembers everything that was discussed.

### A new session and returning to a past one {#sessions-resume}

- `/new` starts a new session: the agent forgets the previous conversation.
- `/sessions` shows the past sessions of the current project: the date, the agent, the number of requests and the beginning of the first request. Pressing one resumes the session from the same place, even after a bot restart.

A session is resumed in the agent it was created in. Changing the agent with the `/engine` command starts a new session.

{{shot: sessions | The /sessions screen: the project’s past sessions with the date, agent and beginning of the request}}

### “Dialogs” mode: Telegram topics {#topics}

If topics are turned on for the bot in the private chat, each chat topic becomes a separate dialog with the agent, with its own project, agent and history.

- The administrator can enable or disable topics, the topic sidebar (a convenient sidebar listing all dialogs), user topic creation and group join restrictions right in `/topics` or during `acpgram setup` — without opening `@BotFather`. `/topics` is always available in the administrator’s command menu.
- You can work in several topics at the same time.
- When you come back to a topic later, you continue from the same place: the session is resumed by itself.
- `/new` creates a new topic. The agent names it after the first answer, with a short project name at the beginning.
- The agent can also create a new topic on your request (“create a separate topic for …”): the bot opens the topic with the current project, agent and reply keyboard and sends a link button.
- A topic is bound to its project.
- General works as a regular dialog, and `/project` in it shows the dialogs of the selected project as buttons. If you send a command from the chat list (when Telegram automatically starts an empty topic for it), the bot runs it in General and deletes the empty topic.

{{shot: topics | The chat with the bot in Dialogs mode: the list of topics on the left, each topic a separate dialog with the agent}}

Each user chooses the mode with the `/topics` command: “Dialogs” or “One chat”.

A teammate can have up to two agents running at the same time, the administrator up to four (the `MAX_AGENTS_PER_USER` and `ADMIN_MAX_AGENTS` settings). If there is no room, the longest-idle agent of the same user is unloaded; its dialog continues when you return to it.

### Closing a session {#sessions-close}

`/close` (or `/exit`) closes the session and unloads the agent process. An idle session closes by itself after 30 minutes (`IDLE_MINUTES`). You can resume a closed session through `/sessions`.

## Agents and models {#engines-models}

### Choosing an agent {#engine}

In the bot’s interface an agent is called an “engine”: the “🤖 Engine” button and the `/engine` command.

The `/engine` command shows the agents available to you on this machine. The choice is remembered for each user, and changing the agent starts a new session.

```text
/engine claude
/engine opencode
/engine grok
/engine copilot
```

Agents that are not on the server are not offered. An agent that starts but is not authorized (no sign-in or API key) is marked “⚠️ sign-in needed”. The default agent is set with the `DEFAULT_ENGINE` setting, but Grok cannot be chosen that way — use `/engine`.

Under the list you see how the chosen agent signs in: an API key, an access token, a saved account sign-in on the server, a cloud provider (Vertex AI, Bedrock, Foundry) or free models without a key — the “🔑 Sign-in: …” line. When the agent keeps its sign-in to itself and it cannot be checked, it says “not detected”.

{{shot: engine | The /engine screen: the list of available agents, with the current one highlighted}}

### Sign-in from the bot {#login}

The `/login` command signs an agent in with a link and a one-time code — no terminal on the server, and nothing secret gets into the chat.

- **Claude Code**, **Codex**, **OpenCode**, **Grok** and **Antigravity** — each teammate signs in to their own account: their own subscription, limits and model list. The sign-in lives in the teammate's personal folder, and the administrator's keys and tokens are never passed to such an agent. “🚪 Sign out” removes only the sign-in data; history and settings stay.
  - Claude Code signs in with `claude auth login --claudeai`, Codex with a ChatGPT link and code: after confirming in the browser tap “I am signed in”.
  - Antigravity: after signing in in the browser, send the bot the final URL or the code as one message — the bot passes it to the agent and deletes the message at once.
  - OpenCode: the free models work without signing in.
- **Gemini**, **Qwen** and **Copilot** have no account sign-in from the bot, so they are shared by default. In `/login` you can send your own API key (`GEMINI_API_KEY`; `OPENROUTER_API_KEY`, `OPENAI_API_KEY` or `DASHSCOPE_API_KEY` for Qwen; `COPILOT_GITHUB_TOKEN`): the bot deletes the message with the key and passes it only to that teammate's process.
- **The administrator picks the sign-in mode.** For everyone by default — `/users` → “🔑 Sign-in defaults by engine”, for one teammate — their card → “🔑 Engine sign-in”: personal or shared (the administrator's sign-in and keys). The bot flags shared subscription sign-in with a warning: provider terms do not allow sharing a subscription between people. In shared mode Claude Code saves the subscription token to `.env` (`CLAUDE_CODE_OAUTH_TOKEN`) and never shows it in the chat.
- Without a personal sign-in, an agent in personal mode does not start: the bot asks to sign in and does not fall back to the administrator's sign-in. Teammates who used engines before the update stay on shared sign-in; new teammates and new grants get personal sign-in.
- If Antigravity was signed in earlier in the bot account home folder, that sign-in is no longer used — sign in once with `/login`.

### Choosing a model {#model}

The `/model` command shows the models of the current agent (the agent itself sends the list) and the reasoning level where there is one: in Claude Code, Antigravity CLI and GitHub Copilot CLI (on paid plans). Grok Build CLI has no reasoning level, and GitHub Copilot Free offers only the Auto model.

- The default is “Auto”: the agent chooses the model itself.
- The choice is remembered separately for each agent and applies from the next request, without restarting the session.
- At the top of the screen are buttons with the recently selected models.
- The fastest way is search: `/model sonnet` shows all matching models as buttons.

{{shot: model | The /model screen for OpenCode: free models, the current one marked with a check}}

### OpenCode and free models {#opencode}

OpenCode takes the models of the providers whose keys are in the bot’s `.env` or are connected with the `opencode auth login` command, plus free models that need no key. GitHub Copilot sign-in can also be done from the bot: `/login` → OpenCode (server-wide, admin).

- Each key adds a group of models to `/model`: Anthropic, OpenAI, Gemini, OpenRouter, Groq, DeepSeek, Mistral and other OpenCode providers.
- OpenRouter gives hundreds of models from different developers with one key.
- There are many models, so you first choose a group (“🆓 Free” or a provider), and inside it you page through the models. Aggregators also have model developers inside the group.
- Models that cannot call tools (image or music generation) are not shown.
- After a new key is added, the model list updates by itself: on a bot restart or on the next `/model`.

> Free models may use requests for training. Do not send secrets or private code to them. Pass keys and passwords to the project through [/files](#files-project).

### Qwen Code models {#qwen}

Qwen Code runs over ACP. The sign-in type is set by `QWEN_AUTH_TYPE`: `openai` (default; OpenRouter, OpenAI, DashScope), `openai-responses`, `anthropic`, `gemini` or `vertex-ai`. AcpGram manages Qwen settings in the per-user Qwen home; Qwen Code 0.29.0 no longer has a native OAuth flow (`qwen auth` was removed).

- By default AcpGram seeds free OpenRouter models: Nemotron 3.5 Lightning, Nemotron 3 Ultra 550B and ERNIE 5.5 Flash Preview.
- For the `openai` type set `OPENROUTER_API_KEY` or `OPENAI_API_KEY` (DashScope — `DASHSCOPE_API_KEY` and `QWEN_BASE_URL`), for `anthropic` — `ANTHROPIC_API_KEY`, for `gemini` and `vertex-ai` — `GEMINI_API_KEY`/`GOOGLE_API_KEY` or a service account (`GOOGLE_APPLICATION_CREDENTIALS`). For another OpenAI-compatible endpoint use `QWEN_BASE_URL`.
- The sign-in type is passed as `--auth-type` and in `security.auth.selectedType`; the setup wizard offers Anthropic, Gemini and DashScope options.
- Use `QWEN_MODELS` (`id|Name;id|Name`) to define your own model list. Model priority is `QWEN_MODELS` > per-user `settings.json` > global `~/.qwen/settings.json`/`QWEN_SETTINGS_FILE` > defaults. The global `settings.json` contributes only ids, names and safe generation settings; secrets, third-party API addresses and image/live routes are not copied, and the selected model is preserved.
- Be careful with secrets in free models: they may use requests for training.

### Grok Build CLI {#grok}

Grok Build CLI connects over ACP and reports its model list itself. AcpGram does not set a reasoning level for it and hides image, video and multi-agent models.

- The version is pinned: `1.0.92`; check it with `grok version`.
- Authorization: `XAI_API_KEY` or an existing local `auth.json`; the `grok.com` browser login is not used.
- Sessions and settings are stored separately for each teammate in `homes/<id>/.grok`.
- Grok is selected with `/engine`; `DEFAULT_ENGINE=grok` does not work.

### GitHub Copilot CLI {#copilot}

GitHub Copilot CLI connects over ACP (`copilot --acp --stdio`) and works with both Copilot Free and paid plans.

- Version is checked at startup: `1.0.122+` (`copilot --version`); auto-update is disabled (`COPILOT_AUTO_UPDATE=false`).
- Authorization: `COPILOT_GITHUB_TOKEN` (or `GH_TOKEN` / `GITHUB_TOKEN`) — a fine-grained PAT with the **Copilot Requests** permission or a token from `gh auth token` (classic `ghp_` tokens do not work). The token is passed only to the Copilot process and stripped from its commands via `--secret-env-vars=COPILOT_GITHUB_TOKEN`.
- **Your own provider (BYOK).** Instead of a GitHub subscription you can connect an OpenAI-compatible API: `COPILOT_PROVIDER_BASE_URL`, `COPILOT_PROVIDER_TYPE=openai` and `COPILOT_PROVIDER_API_KEY` (or `COPILOT_PROVIDER_BEARER_TOKEN`). Only the Copilot process receives the variables, and the GitHub subscription is not needed then.
- On Copilot Free only the Auto model is available, with a shared account AI credit quota.
- Sessions and settings are stored separately for each teammate in `homes/<id>/.copilot`.
- Can be set as the default agent (`DEFAULT_ENGINE=copilot`) or chosen with `/engine`.

### Agent skills: /skills {#skills}

`/skills` shows the skills (`SKILL.md`) of the current agent and project, so you do not have to remember their names. The agent reports what it has, and the bot keeps only the entries it finds a `SKILL.md` for (project, home folder, installed plugins). Built-in skills and the agent's own commands are not shown.

- Pinned, five recent and project skills come first, then a collapsible list of all with short descriptions.
- “🗂 Choose from all” pages through the skills; “🔍 Search” or `/skills git` search by name and description.
- A skill card has the full description and “✏️ Give a task” (your next message or captioned file goes with this skill), “▶️ Run”, “📋 Copy” and “⭐ Pin”.
- If the agent has not run in this dialog yet, `/skills` starts it without a model request. If the agent sends no skill list, the bot says so.
- In application mode only the application's own skills are visible. The command is not available in work groups.

## Files {#files}

### Files for the agent {#files-to-agent}

You can send the bot a photo or a file (text, PDF, spreadsheet and so on, up to 20 MB): the caption becomes the request. The file is saved on the machine with the bot, and the agent gets the path to it and reads it with its own tools. The agent also gets images as a picture if it can work with them.

- An album of several photos or files is handled as one request.
- The bot unpacks `.zip`, `.tar`, `.tar.gz` and `.tgz` archives by itself (no more than 500 files and 100 MB) and passes the list of files to the agent. `.7z` and `.rar` stay a regular file.
- Files you send are kept for 7 days (`FILES_KEEP_DAYS`).
- Uploads are handled one at a time: if the agent is busy, the extra file is deleted and you get a “busy” message.
- The space for uploads can be limited with `UPLOADS_QUOTA_MB`.

### Files from the agent {#files-from-agent}

The agent can create a file and send it to the chat: a report, a spreadsheet, a picture, an archive. Just ask: “send the result as a file”. The file appears right in the answer: JPEG and PNG as an image, everything else as a document.

Agent output is limited: one output line is up to 32 MB, and the final answer is additionally limited by size and number of steps. Large file lists are read asynchronously and do not block the bot.

{{shot: files-from-agent | The agent’s answer with an image it created and sent to the chat}}

Only files from the project folder and from the bot’s outgoing files folder are sent. Files with secrets (`.env`, keys, the bot’s database and logs, the `.git` folder) are not sent to the chat.

Before sending, the bot checks the file for secrets in a separate thread: unpacking large `xlsx` and `zip` files does not stall the bot, and a file changed after the check is not sent (its SHA-256 fingerprint is compared). The type is detected by content, not by extension: `zip` (`xlsx`, `docx`), `tar` and `gzip` (including `.rds`) are unpacked, and everything else is searched as UTF-8 and UTF-16 text. If a file cannot be checked — nesting deeper than two levels, an entry over 20 MB, an encrypted archive, `7z`, `xz`, `bzip2`, `rar` or `zstd` — it is not sent. Compressed streams inside PDFs and data a skill exports to Google Sheets around the bot are not checked.

### Project files and secrets: /files {#files-project}

Everything you write to the bot or send it as a file goes to the agent, and therefore into a model request. That is not suitable for passwords, tokens and keys. The `/files` command puts a file straight into the project folder, bypassing the agent.

{{shot: files | The /files screen: project files and folders, the “Create file” and “Upload file” buttons}}

- **List.** `/files` shows the files and folders of the current project, including hidden ones such as `.env` (without `.git`, `node_modules` and links). You can browse through folders with buttons, and a file has a card with its size and modification date.
- **“📝 Create file”.** The bot asks for a name, optionally with a subfolder: `config/.env`. Then you send the contents in one message (up to 3500 characters). The message with the contents is deleted from the chat right away; it is not written to the database or the logs.
- **“⬆️ Upload file”.** The next file or album you send is saved to the open project folder under its own name, and the message with it is deleted from the chat. The wait is one-off and expires in 10 minutes.
- **Deleting** — from the file card, with a confirmation. An existing file is replaced only after a “Replace?” question.

Pending secret input is stored in the database: after a bot restart, the old message with the token is not accepted — you need to press the button again.

{{shot: files-create | Creating a file through /files: the name prompt and the message that it was saved}}

Without pressing a button, everything works as before: files and images sent to the chat go to the agent.

At the “Read” level, agent settings folders (`.claude`, `.gemini`, `.codex`, `.opencode`, `opencode.json`) are hidden in `/files`; regular files, `.env` and cloning stay available as before.

Who can change files: the administrator; a teammate — in their personal workspace, and in a shared root — with the “Standard” or “Full” level. Anyone can view the list. The bot does not write or delete outside the project folder and does not follow links.

> What this gives you and what it does not. The secret does not get into a model request from you. The file itself is available to the agent, otherwise the applications it writes and runs could not use it. The bot regularly reminds the agent: do not open or print files with secrets, refer to settings by name, and send you to `/files` for a missing value. This is an instruction, not a ban: for especially sensitive data, choose a model from a provider that does not train on requests.

## Git: GitHub and GitLab {#git}

The `/git` command connects projects to GitHub, GitLab.com and your own GitLab and GitHub Enterprise servers. You can connect an account, clone a repository, view changes, push code, open a merge request and work with issues with buttons, without opening a terminal.

{{shot: git | The /git screen: connected accounts, the buttons for publishing the project and cloning}}

### What you need {#git-requirements}

`git` must be installed on the machine with the bot. It is a system program, not a dependency of the bot; without it the section answers that it is unavailable. If `git` is not in `PATH`, set the path in the `GIT_COMMAND` setting.

### Sign in without a token {#git-signin}

GitHub and GitLab.com are connected with a link and a short code:

1. `/git` → “➕ Connect GitHub” or “➕ Connect GitLab.com”.
2. Press “🔗 Sign in without a token”. The bot shows a link and a code.
3. Open the link, enter the code and confirm access on the service’s site.
4. In a few seconds the bot tells you by itself that the account is connected.

{{shot: git-signin | Sign-in without a token: the bot’s message with the link and the code}}

You do not need to create a token or send anything secret to the chat. This works in any installation without setup.

On GitLab such a sign-in lasts two hours, and the bot renews it by itself before every operation. If the service stops accepting the sign-in, the account is disconnected and the bot asks you to connect it again. On GitHub the sign-in does not expire until you disconnect the account or revoke access in the GitHub settings.

### Sign in with an access token {#git-token}

Press “➕ Connect …”: the bot gives you a link to the service’s tokens page and the list of required permissions. Create a token and send it in one message.

- The message with the token is deleted from the chat right away and is not passed to the agent.
- The bot checks the token with the service, shows who is connected and until what date the token is valid, and warns you if permissions are missing.
- Required permissions: on GitLab — `api`, `read_repository`, `write_repository` (without `api`, publishing and merge requests do not work), on GitHub — `repo`.
- A week before, a day before and when the token expires, the bot writes to the account owner.
- Disconnecting the account on its card removes the token from the bot.

### Own servers {#git-servers}

The administrator adds your company’s GitLab and GitHub Enterprise right in the bot: `/git` → “⚙️ Own servers” → “➕ GitLab” or “➕ GitHub Enterprise” → the server address, for example `https://git.example.com`.

The bot checks that a server of the right kind answers at the address. After that, every user can connect their account on it with an access token. The same screen renames and removes a server — together with the accounts connected to it.

{{shot: git-servers | The “Own servers” screen: adding GitLab or GitHub Enterprise}}

Sign-in with a link and a code works only for GitHub.com and GitLab.com. Own servers are connected with a token.

### Cloning {#git-clone}

“⬇️ Clone a repository” (or “⬇️ From Git” in `/project`) shows your repositories as buttons: recently changed first, with search by name. The selected one is cloned into your personal workspace (without one — next to the current project) and becomes the project.

{{shot: git-clone | The list of repositories to clone: repository buttons, paging and search}}

### The repository screen {#git-repo}

When the project is connected to a repository, `/git` shows the branch and the number of changed files, of commits not pushed yet and of new commits on the server. When it opens and on the “Refresh” button, the screen checks with the server.

{{shot: git-repo | The repository screen: branch, changed files, commits not pushed yet and action buttons}}

- **“⬇️ Pull”** takes the changes from the server if that is possible without a merge. If the histories have diverged, ask the agent to merge the changes (“merge the changes from the server”) and then push.
- **“⬆️ Push”** sends the finished commits.
- **“💾 Save and push”** asks for a description, commits all changes and pushes.

The commit author is the owner of the connected account: their name and email are passed to both the bot and the agent, so the agent’s commits are signed by you.

### Changes and the diff {#git-changes}

“📋 Changes” opens the list of changed files with marks (new, modified, deleted, renamed) and the number of added and removed lines. Pressing a file shows what changed in it: short changes appear directly in the message, medium and longer ones (up to 8,000 characters) open in a collapsible code block inside the same message, and very large ones arrive as a `.diff` file.

{{shot: git-changes | The list of changed files with the number of added and removed lines}}

{{shot: git-diff | A file diff in the bot’s message}}

The same screen lists the commits that are not pushed yet and those waiting on the server. The contents of files with secrets are not shown. The bot does all of this by itself, without the agent and without model requests.

### Branches {#git-branches}

“🌿 Branches” shows local branches and server branches in one list. Pressing a branch switches to it, and “➕ New branch” creates one from the current branch.

{{shot: git-branches | The list of branches: the current one is marked, the “New branch” button}}

- With unsaved changes, the bot does not switch and offers to save them first.
- While the agent is handling a request, switching is unavailable.
- After switching, the next request starts a new agent session: the project files have changed.
- “Push” creates the new branch on the server too.

Any user can view changes and branches; switching and creating branches is for those who are allowed to change the project files.

### Discarding changes {#git-discard}

The card of a changed file has “↩️ Restore as it was”, and the “Changes” screen has “↩️ Discard all changes”. Modified and deleted files return to the last commit, and new files are deleted.

The action cannot be undone, so the bot always asks for confirmation. Files with secrets are not touched.

### Publishing a project {#git-publish}

For a folder that is not connected to a server yet, there is “🚀 Publish the project”. You choose:

1. the service;
2. the place: your personal space, a GitLab group (with subgroups) or a GitHub organization — with search by name;
3. the visibility: private, internal (on GitLab) or public;
4. the repository name.

The bot creates the repository, makes the first commit without files with secrets and pushes it.

{{shot: git-publish | Publishing a project: choosing the place for the new repository}}

### Merge request {#git-mr}

“🔀 Merge request” opens a request from the current branch into the main branch of the repository. The bot asks for a title (or suggests the description of the last commit), creates the request and sends the link. If an open request from this branch already exists, the bot shows it.

On the main branch and when there are commits not pushed yet, the bot explains what to do first.

{{shot: git-mr | Creating a merge request: the title and the link to the finished request}}

### Issues {#git-issues}

The “📌 Issues” button in `/git` shows the repository’s issues on GitHub and GitLab: a list with an “open / closed / all” filter and a card with the author, labels, description and comments. GitHub pull requests are not in the list.

- **“➕ New issue”** and **“💬 Comment”** — the bot asks for the text, shows a preview and sends it only after “Send”. On GitLab, lines starting with “/” run as commands — the bot warns about this.
- **“✅ Close”** and **“♻️ Reopen”** — with a separate confirmation.
- **“🤖 Send to the agent”** — the bot builds a request from the title, description and up to 20 latest comments and shows the whole of it before sending. The agent proposes a plan and does not change code without your confirmation.

Issue text may have been written by strangers. The bot marks it for the agent as data rather than instructions: this lowers the risk of prompt injection but does not remove it, so read the request before sending.

Any user with access to `/git` and a connected account can view issues; creating, commenting, closing and reopening are for those who are allowed to change the project files. The permissions are the same as for merge requests: if the account is already connected with them, there is no need to reconnect it. If a GitHub organization restricts OAuth apps, its owner has to approve the code sign-in first.

### Advanced Git {#git-advanced}

The “🧰 Advanced Git” button in `/git` opens extended operations: selective local commits without pushing and amending the last commit, commit history with diff viewer, revert and cherry-pick, stash management (saving including untracked files, applying and dropping), branch comparison, merge, rebase and branch deletion, tags and remotes management (HTTPS-only), merge/pull request list with status, and an overview of submodules and Git LFS.

The main `/git` screen also includes “🔄 Check updates” (`git fetch`), and connected account cards include “🔄 Refresh token” to replace a token without disconnecting the account.

### When the agent offers to push {#git-agent}

When `GIT_AGENT_AUTH=0` is set, the agent has no sign-in for the server. It handles a “commit and push” request like this: it makes the commit, and a push button appears under its answer. Nothing goes to the server until you press it.

{{shot: git-offer | The agent’s answer with a button for pushing the changes to the server}}

### Where the sign-in is stored and how git is run {#git-security}

With `GIT_AGENT_AUTH=0`, the sign-in is stored only in the bot’s database. The bot does the cloning, pulling and pushing, while the agent works with the repository locally: it checks the status, compares, commits, creates branches and merges.

- The sign-in is passed to the `git` process through its environment for the duration of the operation and only for the addresses of its own service. It is not written to the repository settings or the address.
- The bot runs `git` with hooks and credential helpers turned off, without the global and system config (on Linux and macOS), and, when the sandbox is on, inside the same teammate’s sandbox.
- On “Save and push”, files with secrets (`.env`, keys, credentials) are left out of the commit and appended to `.gitignore`. If the agent committed such a file, the bot warns you before pushing and waits for “Push anyway”.

For new installations, the setup wizard and `.env.example` write `GIT_AGENT_AUTH=1` by default: the sign-in is also passed to the agent process so it can pull and push changes without extra buttons. This is more convenient, but the token becomes visible to the agent and may end up in a model request. If you do not trust the models your teammates work with, set `GIT_AGENT_AUTH=0`.

### Limitations {#git-limits}

- Only HTTPS repositories from the connected services can be connected. The bot shows a repository with an SSH address or from another server, but cannot pull from or push to it.
- While the agent is handling a request, Git operations do not start.
- The repository’s own settings (filters) run during operations: a deliberately malicious agent could capture the token while an operation runs.

## Working as a team {#team}

You can install AcpGram on a shared server and give access to colleagues, including those who do not work in the terminal: everything is controlled from Telegram.

### How to add a person {#team-invite}

By default the bot answers only the main administrator (the `ALLOWED_USER_ID` setting). Others are added in three ways:

- **One-time link.** `/invite` asks for the access level and creates a one-time link that is valid for 24 hours. The `/start` code works immediately, even if the invited person has just sent a regular message to the bot.
- **Invite from contacts (up to 10 at once).** Along with the link, `/invite` shows a “👥 Invite from contacts (up to 10)” button (`https://t.me/botinvite/<bot>`, for the bot owner). Everyone added within the next 15 minutes immediately gets that access level and a welcome message from the bot. If the owner invites someone directly via this link outside `/invite`, the bot sends the administrator a level-selection card instead of showing “no access” to the invited person.
- **Access request.** The person writes to the bot, and the administrator gets a separate request and approves or rejects it with buttons. Requests from different people arrive independently; repeats from one person do not flood the chat — the next request can be sent after an hour. The bot ignores those who were rejected.

{{shot: invite | The /invite command: choosing the access level for the invitation}}

The `/users` command shows the list of teammates. A teammate’s card has the access level, the available agents and models, ending the session and revoking access.

{{shot: users | The /users screen: the list of teammates with their access level}}

### Access levels {#access-levels}

| Level | What it means |
|---|---|
| Read-only | the agent only reads and analyzes, and changes nothing |
| Standard | the agent asks permission for edits and commands; the requests go to the teammate themselves |
| Full | the agent works with a minimum of confirmations or with none at all (depends on the agent) |
| Administrator | full access and teammate management |

Each level corresponds to its own mode in each agent:

| Level | Gemini CLI | Claude Code | Antigravity CLI | Codex | OpenCode | Qwen Code | Grok Build CLI | GitHub Copilot CLI |
|---|---|---|---|---|---|---|---|---|
| Read-only | `plan` | `plan` | `plan` | `read-only` | `plan` | `plan` | `plan` | `plan` + edits/commands denied |
| Standard | `default` | `default` | `default` | `workspace-write` | `build` | `default` | `default` | `agent` |
| Full | `autoEdit` | `bypassPermissions` | `accept-edits` | `agent-full-access` | `build` | `auto` | `default` | `agent` + `--allow-all-tools` |
| Administrator | `autoEdit` | `bypassPermissions` | `accept-edits` | `agent-full-access` | `build` | `yolo` | `default` | `autopilot` + `--allow-all` |

At the “Full” level, Gemini CLI and Antigravity CLI edit files without confirmation and run commands with confirmation; Claude Code works with no confirmations at all. OpenCode has two modes, and what the agent may do is set by the bot: “Read-only” — edits and commands are denied, “Standard” — edits, commands and page fetches need confirmation, “Full” — everything without confirmation. For Grok, “Read-only” leaves only `read_file`, `grep` and `list_dir`, while “Full” adds `--always-approve` and `yoloMode` — edits and commands run without prompts. For GitHub Copilot CLI, “Read-only” sets ACP `plan` mode with `--deny-tool=write --deny-tool=shell`, “Standard” asks via inline buttons (`Allow once` / `Deny`), “Full” runs in `agent` mode with `--allow-all-tools`, and Administrator defaults to `autopilot` with `--allow-all`.

In Qwen Code, “Read-only” denies writes and hides exit-plan options `proceed_always`, `proceed_once` and `restore_previous`: only cancellation remains.

A separate level — **“App user”** (`app`) — exists only while `APP_PROJECT` is set. For the agent such a user works as at the “Full” level, but writing is limited to the application folders, permission prompts are not shown, and changes outside those folders are reverted by the guard. See [application mode](#app-mode).

The administrator’s mode can be changed in `.env`: `ACP_MODE`, `CLAUDE_ADMIN_MODE`, `AGY_ADMIN_MODE`, `CODEX_ADMIN_MODE`, `OPENCODE_ADMIN_MODE`, `QWEN_ADMIN_MODE`, `COPILOT_ADMIN_MODE` (`plan`, `agent` or `autopilot`). Grok has no separate variable.

> Give the “Full” level only to people you trust. Without the [sandbox](#sandbox), the agent runs with the rights of the bot’s account and can change files outside the project.

### A teammate’s agents and models {#team-engines}

- **Agents.** A new teammate has only the default agent; the administrator turns on the others with toggles on the teammate’s card. The default agent cannot be turned off. If you take away the agent a teammate is working in, their session is closed and they move to the default agent.
- **Models.** “🧠 Employee models” → agent → model toggles. All models are allowed by default. When models are restricted, the “Auto” option is unavailable: the teammate works in the allowed model they selected or in the first of the allowed ones. If the agent actually used a model outside the allowed list, the request is stopped and the session is closed with a clear message.
- The administrator has access to all agents and models.

### Active sessions and limits {#team-limits}

The `/active` command shows the active sessions and buttons to end them.

{{shot: active | The /active screen: active sessions, teammate slots in use and the refresh button}}

- No more than three teammate agents run at the same time across all topics and agents together (`MAX_AGENTS`). The administrator is not counted in this limit.
- One teammate can have up to two agents at the same time, the administrator up to four.
- A session closes after 30 minutes of idle time (`IDLE_MINUTES`).

### Usage: /usage {#usage}

The `/usage` command shows the administrator the requests, tokens and cost for each teammate over 24 hours, 7 and 30 days.

For app users the same numbers are shown against the limits: how many requests, tokens and money are left before the [limit](#app-limits).

{{shot: usage | The /usage screen: requests and tokens by teammate, period buttons}}

### Bot settings: /settings {#settings}

The `/settings` command lets the administrator edit `.env` settings directly from Telegram: agent limits and cleanup, access and sandbox, default engine, language and interface, and Git auth forwarding. Secrets and API keys are never shown or editable in chat — only their set/not-set status is displayed.

- Changed categories and parameters are marked with `•`; all unapplied edits can be undone in one tap (restoring `.env` from backup).
- To apply changes, the bot restarts itself immediately or once all active agents finish (requires running as a service with `ACPGRAM_SERVICE=1`, set by `acpgram service install`).
- If the bot fails to start twice after a restart, the previous `.env` is restored automatically and the administrator is notified.
- The “🧩 Application” section sets the application folder (`APP_PROJECT`), reloads `.acpgram/app.json`, manages the application agents (“🔧 Application engines”) and turns application mode off without restarting the bot; it also shows config errors, the guard status and warnings (see [application mode](#app-mode)).

### Teammate project folders {#workspaces}

By default all teammates browse the same projects root. `USER_WORKSPACES=1` gives each one a folder of their own by default:

```sh
PROJECTS_ROOT=/srv/projects
USER_WORKSPACES=1
```

The `<root>/<Telegram ID>` folder is created by itself when the teammate first contacts the bot.

The mode can be overridden for each teammate: `/users` → teammate card → “📁 Project folder” (requires `PROJECTS_ROOT`):

- **🌐 Whole root** — the teammate sees the whole projects root, like the administrator;
- **👤 Personal folder by ID** — `<root>/<Telegram ID>`, as with `USER_WORKSPACES=1`;
- **📂 Choose a folder…** — any existing folder inside the root at any depth and with a readable name: pick it in the navigator, create a new one with “➕ New folder”, or enter the path as a message (relative to the root or full);
- **↩️ Default** — the global `USER_WORKSPACES` setting applies again.

- A teammate chooses projects only in their own folder: other people’s folders are not shown in `/project`, are not found by search and cannot be selected by path. Going above their own folder is not possible.
- They see paths relative to their folder (“My workspace”, “My workspace (ice)”, `site`, `site/landing`): the location of the folders on the server is not shown to them.
- “➕ New project” and `/files` are available at any access level when the folder is assigned to this teammate only. If several teammates share one folder, the access level decides: “Read” cannot change other people’s files.
- Only an existing folder inside `PROJECTS_ROOT` without links or junctions can be assigned. Folders with the bot’s `.env` and data, as well as the bot’s own directory, cannot be assigned — they are marked 🔒 in the navigator.
- Nested folders are allowed: whoever has the `team` folder also sees `team/anna` of another teammate. The card and the navigator warn about overlaps in both directions.
- The administrator sees the whole root; assigned folders are labelled with the teammates’ names, and a teammate’s folder is shown on their card in `/users`.
- Changing the folder closes the teammate’s sessions, resets a project outside the new folder, and notifies the teammate. Assigning the same folder again changes nothing.
- If the assigned folder is deleted or replaced with a link, access closes (the shared root is not opened) and the card shows a warning.
- Before every agent start, the bot checks that the project folder exists and lies inside the teammate’s workspace.
- The bot does not move or delete teammates’ folders, including when access is revoked.

Project folders limit which working folder can be chosen in the bot. The agent process itself is isolated by the sandbox.

### Agent sandbox (Linux) {#sandbox}

Without the sandbox, the agent runs with the rights of the bot’s account: the working folder sets where it starts, but does not stop it from reading and writing outside that folder. The sandbox closes this gap.

```sh
sudo apt install bubblewrap
```

```sh
AGENT_SANDBOX=bwrap
```

Each teammate’s agent is started through [bubblewrap](https://github.com/containers/bubblewrap), a Linux system utility. The bot gets no new dependencies.

Inside the sandbox the agent sees only:

- read-write — the teammate’s projects folder, their separate home folder and the outgoing files folder;
- read-only — their uploaded files, the system (`/usr`, `/etc` and the like), Node.js and the agent programs.

The bot’s settings and database, the home folder of the bot’s account, other people’s folders and other people’s processes do not exist in the sandbox: when the agent tries to read someone else’s file, it gets “No such file or directory”.

What else matters:

- **Everyone has their own agent settings.** Each teammate has a home folder of their own, so session history, settings and agent sign-ins are separate for everyone. For Grok it is `homes/<id>/.grok`, for GitHub Copilot CLI — `homes/<id>/.copilot`.
- **The agent must work without a subscription sign-in.** A sign-in saved in the home folder of the bot’s account (`codex login`, Google sign-in, a Claude subscription) is not visible in the sandbox. OpenCode on free models works with no keys at all; the other agents use an API key from `.env`; for Grok it is `XAI_API_KEY`, for GitHub Copilot CLI — `COPILOT_GITHUB_TOKEN`.
- **The “Full” level becomes safer.** The agent asks for no permissions, but can change only its teammate’s workspace.
- **The administrator works without the sandbox** unless `ADMIN_SANDBOX=1` is set. With it, the administrator’s agent is also isolated in folders inside `PROJECTS_ROOT`: a teammate cannot leave an agent config file in a shared folder that would run with the bot’s rights. The bot tells the administrator once in the chat when teammates have no sandbox, when the administrator works without one in a shared folder, or when `.env` is readable by local user groups on Windows.
- **Startup check.** The bot checks that bubblewrap runs, that the bot’s secrets are not visible from inside, and that the agents start in the sandbox. If the sandbox or the default agent does not work, the bot does not start and writes the reason. The other agents that did not start in the sandbox are not offered to teammates. Without `PROJECTS_ROOT`, the bot with `AGENT_SANDBOX=bwrap` does not start; the bot’s data folders and other teammates’ folders are not mounted into the sandbox.
- **The agent is installed in a non-standard place** — add its folder to `SANDBOX_RO_PATHS`.
- **Sessions started before the sandbox was turned on** are not resumed in it.
- **Windows, macOS, Docker.** There is no sandbox there. With the `AGENT_SANDBOX` setting, the bot does not start on Windows and macOS rather than silently working without isolation.

Ubuntu 24.04 and later: user namespaces may be blocked by AppArmor. If the bot reports at startup that the sandbox does not work, run:

```sh
sudo sysctl -w kernel.apparmor_restrict_unprivileged_userns=0
```

To make it permanent, add this setting as a file in `/etc/sysctl.d/` or create an AppArmor profile for `bwrap`.

> What the sandbox does not do. It does not limit the network: the agent needs access to the models, so it can also reach services on the server itself and in the local network. It does not hide the agent’s own API key: the key is passed to the agent in its environment, so set a spending limit on the key at the provider. And it does not limit disk, memory or CPU.

## Interface language {#language}

The bot speaks Russian, Ukrainian or English, following the language of your Telegram. For other languages it uses `DEFAULT_LANG` (English by default). You can change the language with the `/language` command: your choice takes priority over the Telegram language.

The `acpgram` commands in the terminal (setup wizard, service, update) use the system language: Russian, Ukrainian, and English in all other cases. You can set the language with the `ACPGRAM_LANG` setting.

The bot’s error messages — agent checks, timeouts, Git exit codes, sign-in with a link and a code, the sandbox, and `acpgram` errors — are translated into en, ru and uk too.

## Settings: the .env file {#env}

All settings live in the `.env` file in the bot’s data folder: `~/.acpgram` when installed through npm, `%LOCALAPPDATA%\acpgram` or `~/.local/share/acpgram` when installed with the installer, and the repository root when running from source. The wizard (`acpgram setup`) writes most of the values. After editing the file manually, restart the service: `acpgram service restart`.

The `.env` file contains the token and keys: do not commit it or send it to anyone.

### Main {#env-main}

| Variable | Description |
|---|---|
| `TELEGRAM_BOT_TOKEN` | the bot token. Required |
| `ALLOWED_USER_ID` | the numeric Telegram ID of the main administrator. Required |
| `DEFAULT_ENGINE` | the default agent: `gemini`, `claude`, `agy`, `codex`, `opencode`, `qwen` or `copilot`. If it is not installed, the bot does not start. Grok cannot be set here — select it with `/engine` |
| `API_KEY_PROXY` | `1` enables a local API-key proxy: the agent receives a short-lived token and the real key stays in the bot process. Supported: `gemini`, `claude`, `agy`, `codex` and `qwen`; `grok`, `opencode` and `copilot` are unavailable when the proxy is on. The bot does not start without a running proxy |
| `SECRET_MASK` | `all` - hide secret values (from `.env`, `.Renviron` and environment variables with secret names) in agent replies not only for app users but also for developers and the administrator. Off by default; see [secret protection](#app-secrets) |
| `DEFAULT_LANG` | the bot language when the user’s Telegram language is not Russian, Ukrainian or English: `en` (default), `ru` or `uk` |
| `ACPGRAM_LANG` | the language of the `acpgram` commands in the terminal: `ru`, `uk` or `en`. Usually not needed: the language is taken from the system |
| `ACPGRAM_HOME` | the data folder when installed through npm (`~/.acpgram` by default) |
| `ACPGRAM_INSTANCE` | the instance name when several bots run on one server (a–z, 0–9, hyphen, up to 32): the service is called `acpgram-<name>`. See [several bots on one server](#multi) |
| `NSSM_PATH` | full path to `nssm.exe` (Windows only): needed to install and restart the service when NSSM is not in `PATH`; otherwise the bot looks for a private `bin\nssm.exe` and `PATH` |

### Agents and keys {#env-engines}

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Gemini API key. Not needed if Gemini CLI is already authorized |
| `GOOGLE_API_KEY` | an alternative Google key for Google provider models in OpenCode (instead of `GEMINI_API_KEY`); the bot passes it to the OpenCode process as `GOOGLE_GENERATIVE_AI_API_KEY` |
| `ANTHROPIC_API_KEY` | Anthropic API key for Claude Code (API billing instead of a subscription) |
| `OPENAI_API_KEY` | OpenAI API key for Codex and for OpenAI models in OpenCode |
| `XAI_API_KEY` | xAI key for Grok Build CLI; not needed if the agent is already authorized through a local `auth.json` |
| `COPILOT_GITHUB_TOKEN` | GitHub Copilot CLI token: a fine-grained PAT with the **Copilot Requests** permission or a token from `gh auth token`; classic `ghp_` tokens do not work. Passed only to the Copilot process |
| `COPILOT_PROVIDER_BASE_URL`, `COPILOT_PROVIDER_TYPE`, `COPILOT_PROVIDER_API_KEY` | your own provider (BYOK) for GitHub Copilot CLI instead of a GitHub subscription: the OpenAI-compatible endpoint, the type (`openai`) and the key; `COPILOT_PROVIDER_BEARER_TOKEN` can be used instead of the key. Passed only to the Copilot process |
| `OPENROUTER_API_KEY`, `GROQ_API_KEY`, `DEEPSEEK_API_KEY`, `MISTRAL_API_KEY` | provider keys for OpenCode: each adds a group of models to `/model`. Other OpenCode providers work too, with their own variables |
| `GEMINI_COMMAND` | full path to Gemini CLI. Under a service, global npm packages are often not in `PATH` |
| `CLAUDE_COMMAND` | the Claude Code bridge command (`claude-agent-acp` by default) |
| `CODEX_COMMAND` | full path to the Codex bridge (`codex-acp` by default) |
| `AGY_COMMAND` | full path to Antigravity CLI (`agy` by default) |
| `OPENCODE_COMMAND` | full path to OpenCode (`opencode` by default) |
| `QWEN_COMMAND` | full path to Qwen Code (`qwen` by default); version 0.29.0+ required and checked at startup |
| `GROK_COMMAND` | full path to Grok Build CLI (`grok` by default); under a service, global npm packages are often not in `PATH` |
| `GROK_DISABLE_AUTOUPDATER=1` | pins Grok to `1.0.92` in Docker; without it, the agent may update and stop matching AcpGram |
| `COPILOT_COMMAND` | full path to GitHub Copilot CLI (`copilot` by default; runs as `copilot --acp --stdio`) |
| `QWEN_MODELS` | Qwen model list: `id|Name;id|Name`. By default, free OpenRouter models |
| `QWEN_BASE_URL` | OpenAI-compatible base URL for Qwen Code. Without it, `OPENROUTER_API_KEY` selects OpenRouter and `OPENAI_API_KEY` selects the OpenAI API. Other keys are not supported: extend the engine keys for a known provider or use `AGENT_ENV_PASS` for an unknown `*_KEY` |
| `QWEN_SETTINGS_FILE` | path to global Qwen `settings.json` (default `~/.qwen/settings.json`) used to import models; secrets and API endpoints are not copied |
| `ACP_MODE`, `CLAUDE_ADMIN_MODE`, `AGY_ADMIN_MODE`, `CODEX_ADMIN_MODE`, `OPENCODE_ADMIN_MODE`, `QWEN_ADMIN_MODE`, `COPILOT_ADMIN_MODE` | the mode of each agent for the administrator (see [access levels](#access-levels)) |
| `AGENT_ENV_HIDE`, `AGENT_ENV_PASS` | extra environment variables to hide from the agent or, respectively, to pass through (comma-separated lists) |
| `AGENT_START_TIMEOUT` | how many seconds to wait for the agent to start (120 by default) |
| `ENGINE_VERSION_POLICY` | `warn` - do not block an agent with too old or unparsable version but keep it available with a warning in `/engine`; without the variable such an agent is not offered. An agent newer than the checked version works but is marked with a warning |
| `QWEN_MIN_VERSION`, `GROK_MIN_VERSION`, `COPILOT_MIN_VERSION`, `AGY_MIN_VERSION` | the minimum version of one agent instead of the checked one: for example, `QWEN_MIN_VERSION=0.29.0` |

Of the API keys, the agent process gets only the keys of its own agent: Claude Code — `ANTHROPIC_API_KEY`, Codex — `OPENAI_API_KEY`, Gemini CLI and Antigravity CLI — the Google keys, Grok Build CLI — `XAI_API_KEY`, GitHub Copilot CLI — `COPILOT_GITHUB_TOKEN`, OpenCode — all of them. The bot token is not passed to the agent. In the sandbox, only a minimal set of system variables and the agent’s keys are passed.

### Projects and team {#env-team}

| Variable | Description |
|---|---|
| `APP_PROJECT` | the application folder: turns on [application mode](#app-mode). Changed in `/settings` → “Application” without a restart |
| `PROJECTS_ROOT` | the projects root: the agent chooses a working folder only inside it. Without it — any folder on the machine |
| `USER_WORKSPACES` | `1` — default mode: each teammate has a folder of their own, `<root>/<Telegram ID>`. Requires `PROJECTS_ROOT`. The teammate card can override it: the whole root, a folder by ID or any folder inside the root |
| `AGENT_SANDBOX` | `bwrap` — the agent sandbox (Linux only, needs the `bubblewrap` package) |
| `ADMIN_SANDBOX` | `1` — sandbox the administrator too in folders inside `PROJECTS_ROOT` (only with `AGENT_SANDBOX=bwrap`; off by default) |
| `SANDBOX_RO_PATHS` | extra folders the sandbox can read, separated by colons |
| `BWRAP_COMMAND` | path to `bwrap` if it is not in `PATH` |
| `MAX_AGENTS` | how many teammate agents run at the same time (3 by default) |
| `MAX_AGENTS_PER_USER` | how many agents of one teammate run at the same time in different topics (2 by default) |
| `ADMIN_MAX_AGENTS` | the same for the administrator (4 by default) |
| `IDLE_MINUTES` | after how many minutes an idle session is closed (30 by default) |

> Choose `PROJECTS_ROOT` deliberately: do not make the home folder or a drive root the root. Without `PROJECTS_ROOT`, any user with access can choose any folder on the machine as a project — this mode is meant for a personal installation.

### Git {#env-git}

| Variable | Description |
|---|---|
| `GIT_COMMAND` | path to `git` if it is not in `PATH` |
| `GIT_AGENT_AUTH` | `1` — the Git sign-in is also passed to agents (written by default in new setups and `.env.example`): they pull and push changes by themselves, but the tokens are visible to them. `0` — only the bot has the sign-in |
| `GITLAB_URL`, `GITHUB_URL` | the address of your own GitLab and your own GitHub Enterprise. Optional: the administrator can also add servers in the bot itself |
| `GITLAB_NAME`, `GITHUB_NAME` | the names of your own servers on the buttons |
| `GITHUB_CLIENT_ID`, `GITLAB_CLIENT_ID` | identifiers of your own applications for sign-in with a link and a code; `0` turns that sign-in off for the service. By default — the AcpGram applications |

### Limits, files, interface {#env-other}

| Variable | Description |
|---|---|
| `FILES_DIR` | the folder for received and outgoing files (the bot’s data folder by default) |
| `FILES_KEEP_DAYS` | how many days to keep those files (7 by default) |
| `UPLOADS_QUOTA_MB` | quota for the uploads folder in MB; `0` (default) means no quota |
| `TURN_IDLE_MINUTES` | stop a request when the agent sends no updates for this many minutes; `0` (default) disables the timer |
| `HISTORY_KEEP_DAYS` | delete request history and closed sessions older than this many days; `0` (default) keeps everything |
| `SCHEDULE_USERS` | subscriptions for developers: `off` (default), `admin` — administrator only, `all` — all employees; see [subscriptions](#app-schedule) |
| `SCHEDULE_CONCURRENCY` | how many subscriptions may run at the same time (2 by default) |
| `SCHEDULE_DAILY_MAX` | cap of subscription runs per day for the whole bot (200 by default) |
| `SCHEDULE_PIN` | pinned subscription scripts for developers: `1` — a “📌 Pin” button after a successful run (for application users — `schedule.pinScripts`) |
| `LOGS_KEEP` | delete `data/debug.log.N` archives older than this many days; `0` (default) keeps everything |
| `WIDGETS` | `1` — show `/model` and `/sessions` as Telegram widgets. Off by default: Telegram does not accept widgets from regular bots yet |
| `ANIMATED_ICONS` | `0` — regular emoji instead of animated icons in the draft |
| `ACPGRAM_DEBUG` | `1` — a detailed log of what is sent to Telegram, in `data/debug.log` |

## Security {#security}

### What the agent sees and can do {#security-agent}

- **The bot answers only those you gave access to.** It does not answer anyone else.
- **Errors do not reveal server paths.** Paths are masked in messages; details stay in the log only.
- **Frequent notices do not get in the way.** Repeated messages from strangers and administrator notifications are throttled.
- **Your data stays with you.** Code, settings and session history live on the machine with the bot, in a local SQLite database. AcpGram has no servers of its own. Messages pass through Telegram, and requests are processed by the provider of the selected agent.
- **Without the sandbox, the agent runs with the rights of the bot’s account.** The project’s working folder does not stop it from reading and writing outside that folder, and it can read files on disk, including the bot’s `.env`. On Linux the [sandbox](#sandbox) closes this gap; on any system Docker does.
- **The agent does not get the bot token.** In the normal mode it gets only the API keys of its own agent; with `API_KEY_PROXY=1` it gets a short-lived local proxy token instead of the real key.
- **The agent’s text cannot press a button for you.** The bot builds the button markup; button tags in the agent’s text are neutralized.
- **The bot names unsafe combinations itself.** It tells the administrator once in the chat when teammates have no sandbox, when the administrator works without one in a shared folder, or when `.env` is readable by local user groups on Windows.
- **The data folder is protected.** On Linux and macOS, the data folder and the database are created with restricted permissions; on Windows, the wizard removes broad permissions from `.env` and `data`.


- **Masking.** App users always get secret values hidden, and for developers and the administrator it is turned on by `SECRET_MASK=all`: the reply, the work log, errors, buttons and history show the “secret hidden” marker instead of the value.
- **File checks.** Before a file goes to the chat it is checked for secrets, inside archives too; a file that cannot be checked is not sent (see [files from the agent](#files-from-agent)).
### Secrets {#security-secrets}

- Put passwords and keys into the project through [/files](#files-project): that way they do not get into a model request.
- The bot does not send files with secrets to the chat, does not show them in the diff and does not include them in commits.
- The Git sign-in is stored only in the bot (see [where the sign-in is stored](#git-security)).
- Free models may use requests for training: it is better not to send private code and sensitive data to them.

### API keys outside the agent {#api-key-proxy}

Set `API_KEY_PROXY=1` in `.env` to keep real keys in the bot process. A local proxy on `127.0.0.1` gives the agent only a short-lived token and inserts the key only in an allowed request to the provider; the token lives for 12 hours and is revoked when the agent finishes. Supported: Gemini, Claude Code, Antigravity CLI, OpenAI Codex and Qwen Code 0.29.0. Grok Build CLI, OpenCode and GitHub Copilot CLI are unavailable in this mode, and the bot does not start with an unsupported default agent. With no sandbox, the administrator gets a separate warning: the agent can still read `.env` from disk.

### Verifiable releases {#security-releases}

Every AcpGram version is built from the public code in GitHub Actions and signed there too, rather than uploaded manually.

- The package is published with npm provenance: the “Provenance” block on the [package page on npm](https://www.npmjs.com/package/acpgram) points to the exact commit and build file.
- To check after installation: `npm audit signatures`.
- Release files on GitHub are signed with Sigstore.
- The code is checked by CodeQL and OpenSSF Scorecard; the project has an [OpenSSF Best Practices](https://www.bestpractices.dev/projects/16722) badge.

How to report a vulnerability is described in the [security policy](https://github.com/selesnow/acpgram/blob/main/SECURITY.md).

### Recommendations {#security-tips}

- Run the bot under a separate account, not under your main one.
- On a shared server, set `PROJECTS_ROOT`, turn on personal workspaces and the sandbox, and, on Linux, enable `ADMIN_SANDBOX=1` for the administrator if needed.
- Give the “Full” level only to people you trust.
- Set a spending limit on API keys at the provider.
- Keep the bot updated: new versions also bring security fixes.

## Command reference {#commands}

### Bot commands {#commands-bot}

| Command | Who | What it does |
|---|---|---|
| `/start` | everyone | the screen with the agent, model, access level, project and buttons |
| `/project [name or path]` | everyone | choosing a project with buttons, search or a path; a new project |
| `/files` | everyone | project files: list, create, upload and delete, bypassing the agent |
| `/git` | everyone | Git: accounts, cloning, changes, branches, pushing, publishing, merge request |
| `/engine [name]` | everyone | choosing the agent: `gemini`, `claude`, `agy`, `codex`, `opencode`, `qwen` |
| `/model [name]` | everyone | choosing the model and reasoning level; with a name — model search |
| `/skills [query]` | everyone | skills of the current agent and project: list, search, run |
| `/new` | everyone | a new session (in “Dialogs” mode — a new topic) |
| `/sessions` | everyone | past sessions of the current project and returning to the selected one |
| `/stop` | everyone | stop the running request |
| `/close`, `/exit` | everyone | close the session and unload the agent process |
| `/topics` | everyone | dialogs mode (“Dialogs” or “One chat”); for the administrator — also bot topic, sidebar and group settings |
| `/schedule` | app users (if `schedule.enabled`), developers too with `SCHEDULE_USERS` | subscriptions: list, run now, pause, history, delete; the administrator sees everyone's subscriptions |
| `/templates` | app users (if `templates.enabled`) | saved request buttons: list, rename, delete; the administrator sees all and can make a button shared |
| `/groups` | administrator | work groups: list, member count, disconnect |
| `/profile` | everyone | app user profile: email, time zone and language |
| `/support` | app users | “call a human”: the question and the last messages of the dialog go to the application developers |
| `/language` | everyone | interface language |
| `/keyboard` | everyone | show the button menu if the keyboard is hidden |
| `/help` | everyone | a short guide to commands and buttons |
| `/users` | administrator | teammates: level, agents, models, ending the session, revoking access |
| `/invite` | administrator | one-time invite link (24 h) and invite-from-contacts button (up to 10 via `t.me/botinvite`) |
| `/active` | administrator | active sessions and buttons to end them |
| `/usage` | administrator | requests, tokens and cost by teammate over 24 hours, 7 and 30 days |
| `/settings` | administrator | bot settings (`.env`), undo changes and restart with automatic rollback |

### Terminal commands {#commands-cli}

| Command | What it does |
|---|---|
| `acpgram` | start the bot in the current terminal |
| `acpgram setup` | the setup wizard; can be run again |
| `acpgram skill install` | install the `acpgram-app` skill into coding agents so they build applications for you (also `list`, `uninstall`), see [the skill](#app-skill) |
| `acpgram app init [folder]` | create or complete an Application Mode project: `.acpgram/app.json`, `AGENTS.md`, `welcome.md`, `HELP.md`, `.gitignore` and writable folders; never overwrites existing files, validates the config and on confirmation initializes git with the first commit (`--name`, `--engine`, `--model`, `--writable`, `--no-git`, `--yes`, `--dry-run`) |
| `acpgram app check [folder]` | check an Application Mode project without changing anything: configuration, `AGENTS.md`, welcome file, writable folders, git repository and commits, project lock; `--json` prints a JSON report, `--strict` treats warnings as errors; without a folder it uses `APP_PROJECT` of the selected instance |
| `acpgram app link [folder]` | check the project and write `APP_PROJECT` to `.env` of the selected instance with a backup in `data/.env.app-link.bak` (comments and CRLF kept, paths with spaces or `#` encoded); `--yes`, `--dry-run`; the change applies after a bot restart |
| `acpgram app unlink` | remove the active `APP_PROJECT` from `.env` of the selected instance (the line stays a comment) with a backup; `--yes`, `--dry-run`; the change applies after a bot restart |
| `acpgram app engines` | list or change the Application Mode agents without editing `app.json`: `add <id>`, `remove <id>`, `default <id>`, `--project <folder>`, `--no-commit`; one agent sets `fixed`, several set `choice`, the file is validated and committed; a CLI change is applied by “Reload config” or a restart |
| `acpgram update` | update to the latest release (for an installation made with the installer) |
| `acpgram service install` | register the service |
| `acpgram service status` | the service status |
| `acpgram service restart` | restart the service, for example after an update |
| `acpgram service stop` | stop the service without removing it |
| `acpgram service uninstall` | remove the service |

## Troubleshooting {#troubleshooting}

### Where to find the log {#logs}

The service log is the `data/service.log` file in the bot’s data folder. On Linux, `journalctl --user -u acpgram -f` shows the same log.

In Windows PowerShell 5.1, read the log with the encoding specified, otherwise Cyrillic text turns into unreadable characters:

```powershell
Get-Content "$HOME\.acpgram\data\service.log" -Tail 30 -Encoding UTF8
```

This is the path for an npm installation. If you installed with the installer, the log is in `%LOCALAPPDATA%\acpgram\data\service.log`.

At startup the bot checks the settings. If the token or the administrator ID is not set, `PROJECTS_ROOT` points to a folder that does not exist, or the default agent does not start, the bot exits right away and writes to the log what to fix.

### Windows: "running scripts is disabled" {#powershell-scripts}

In PowerShell, `npm` or `acpgram` fails with "File …\npm.ps1 cannot be loaded because running scripts is disabled on this system". It usually happens while installing an agent or AcpGram itself through npm.

PowerShell blocks scripts by default, and in it `npm` and `acpgram` run as the scripts `npm.ps1` and `acpgram.ps1`. Allow scripts for your account (administrator rights are not needed) and repeat the command:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

If you cannot change this setting, add `.cmd` to the commands: `npm.cmd install -g acpgram`, `acpgram.cmd setup`. Or run them in the classic Command Prompt (`cmd`), which has no such restriction.

### Common situations {#common-issues}

**The bot does not answer.** Check the service: `acpgram service status`, then the log. Make sure the machine is on and not asleep.

**A `Conflict` error in the log.** Two instances of the bot are running with the same token, for example an old service and a new installation. Stop the extra one. If these are two bots on one server, give each its own token from @BotFather (see [several bots on one server](#multi)): the bot tells the administrator about the conflict once and retries by itself.

**An agent is marked “⚠️ sign-in needed”.** The agent starts but is not authorized. Sign in to it in the terminal under the same account the bot runs under, or add an API key to `.env`.

**An agent is not found under the service.** Under a service, global npm packages are often not in `PATH`. Run `acpgram setup` again (the wizard writes the full paths) or set the path in `GEMINI_COMMAND`, `CLAUDE_COMMAND`, `CODEX_COMMAND`, `AGY_COMMAND`, `OPENCODE_COMMAND`, `QWEN_COMMAND` or `GROK_COMMAND`.

**The service does not start on Windows.** The service needs the account password, not the Windows PIN. Run `acpgram service install` from an administrator terminal and enter the password. If NSSM is not found: the one-command installer sets it up by itself; with npm, run `winget install --id NSSM.NSSM -e`. If the utility is in a non-standard location, set `NSSM_PATH`. NSSM is not needed for console runs.

**A new provider key did not add models.** Restart the service or open `/model`: the bot updates the model list.

**You see 🙂 instead of animated icons in the draft.** The Telegram client does not show them. Set `ANIMATED_ICONS=0`.

**Codex commands on Windows fail with `runner pipe-in`.** The “Read-only” and “Standard” modes need the Codex sandbox. Use the “Full” level.

**The `/git` section answers that it is unavailable.** `git` was not found on the machine. Install it or set the path in `GIT_COMMAND`.

**“Pull” reports that the changes differ.** Your history and the server’s have diverged. Ask the agent to merge the changes and then push.

**The server rejected the push.** The server has newer changes. Press “Pull” first.

**The bot does not start on Linux after the sandbox is turned on.** Check that `bubblewrap` is installed. On Ubuntu 24.04 and later, AppArmor may get in the way (see [agent sandbox](#sandbox)).

**A teammate does not see an agent in `/engine`.** Turn the agent on in the teammate’s card in `/users`. In the sandbox, agents that did not start in it are not offered.

**After an update the bot works the old way.** The service keeps running the previous version. Restart it: `acpgram service restart`.

### How to report a bug {#report-bug}

Create an issue on [GitHub](https://github.com/selesnow/acpgram/issues): specify the operating system, the AcpGram version, the agent and the steps to reproduce. Do not attach tokens or API keys.

## Application mode {#app-mode}

The second way to use AcpGram is **a wrapper around a coding agent for people who do not develop**. A developer builds the agent project: its own `AGENTS.md`, skills with scripts and subagents, MCP servers with access to company data. Teammates ask in plain words (“export this client’s sales for the month to a spreadsheet”) instead of going to the team. The main scenario — an AI development environment in Telegram — stays the same: the mode is switched on only by `APP_PROJECT`, and without it the bot works as before. One installation serves one application: several applications mean several instances on one server, each with its own data folder, `.env` and service (see [several bots on one server](#multi)).

### Build it with your coding agent {#app-skill}

AcpGram ships the `acpgram-app` skill: with it your coding agent interviews you, builds the application project, connects it, changes its settings and helps to troubleshoot it. Only what the agent cannot reach stays manual: the bot token and API keys, BotFather and invitations in Telegram.

First the agent interviews you in detail: tasks and users, data, instructions for the agent, skills and MCP, settings, deployment. Questions come one at a time, each with a recommendation. No project is created until you confirm the summary.

```sh
acpgram skill install
```

Tick the agents with the arrows and space, then choose “global” or “this project”. In a new agent session ask: “create an AcpGram application for …”. The skill is written in English; the agent answers in your language. It is installed only on request — the setup wizard offers it too, “no” by default.

`acpgram skill list` shows where it is installed, `acpgram skill uninstall` removes it; flags for scripts: `--agent`, `--global`, `--project`, `--yes`. Claude Code reads `.claude/skills`, the other agents share `.agents/skills`. Copies not changed by hand are updated together with AcpGram. Do not install it inside an application folder: its users would see it. Other agents: `npx skills add selesnow/acpgram`.

### Setting it up {#app-setup}

Run `acpgram app init [folder]` to create or complete a starter project: it adds only the missing `.acpgram/app.json`, `AGENTS.md`, `welcome.md`, `HELP.md`, `.gitignore` and writable folders, never overwrites existing files, validates the configuration and on confirmation (or automatically for a new folder) initializes a git repository with a first commit of the created files. Options: `--name`, `--engine`, `--model`, `--writable`, `--no-git`, `--yes`, `--dry-run`; help — `acpgram app init --help`. Check readiness without changing anything with `acpgram app check [folder]` (`--json`, `--strict`; without a folder it uses `APP_PROJECT` of the selected instance). Link a checked project to the selected instance with `acpgram app link [folder]` (`--yes`, `--dry-run`): it writes `APP_PROJECT` to `.env` with a backup in `data/.env.app-link.bak` and applies after a bot restart; `acpgram app unlink` removes the binding. These commands never restart the service. If `help` is set in `app.json`, `/help` for application users shows that file instead of the general AcpGram documentation; `app init` creates a `HELP.md` template for new projects. `app init` writes `"isolated": true` to new configurations, and `app check` also validates the shared settings template `.acpgram/home/` (see [environment isolation](#app-isolation)). Agents available to the application can be changed without editing JSON: in `/settings` → **Application** → “🔧 Application engines” (enable or disable an agent and choose the default; one agent — `fixed`, several — `choice`; a new agent gets `shared` sign-in and any models) or with `acpgram app engines` (`add`, `remove`, `default`; `--project`, `--no-commit`). The bot saves and commits `.acpgram/app.json` and applies the change immediately; a CLI change is applied by “Reload config” or a restart. In Application Mode only agents allowed by `app.json` are checked and have their model catalogues warmed at startup, while other agents are checked lazily when the administrator selects them with `/engine`.

1. Prepare the application project: `AGENTS.md`, skills, MCP servers. The folder must be a git repository with at least one commit — the [git guard](#app-guard) works from it.
2. Create `.acpgram/app.json` — the application settings file (see [application config](#app-config)).
3. Set the folder: `APP_PROJECT=<path>` in `.env`, `/settings` → **Application** → “Set the application folder” (applies without a restart), or `acpgram app link [folder]` (checks the project first and applies after a restart; `acpgram app unlink` removes it). The folder must not lie inside the bot’s data and must not contain it.
4. Give access: the “App user” level appears in `/invite`, in access requests and in the `/users` card. The level exists only while `APP_PROJECT` is set.

**Folder layout.** If the application has its own bot, it is convenient to keep everything in one folder named after the application: `<apps>/<name>/app` is the project (`APP_PROJECT`), `<apps>/<name>/bot` is the data folder of the instance (`--home`). This is a recommendation, not a requirement. Keep the two side by side, not one inside the other. Put no agent instruction files into the common folder (they would reach the users' agents) and do not make it a git repository (git belongs inside `app`).

### Application config {#app-config}

The application settings live in `.acpgram/app.json` in the application folder:

```json
{
  "name": "Analytics on demand",
  "welcome": "welcome.md",
  "engines": {
    "mode": "choice",
    "default": "opencode",
    "allowed": {
      "opencode": { "auth": "shared",   "models": { "mode": "fixed", "value": "provider/model" } },
      "claude":   { "auth": "personal", "models": { "mode": "any" } }
    }
  },
  "ui": { "showSteps": true, "showTokens": false, "showModel": false },
  "writable": ["work/", "output/"]
}
```

| Field | Meaning |
|---|---|
| `name` | the application name: shown in `/start` and in messages instead of server paths |
| `welcome` | the welcome file (path from the application folder, up to 8 KB) for `/start` |
| `help` | the application help file (path from the application folder, up to 16 KB): `/help` for an application user sends this text with Markdown instead of the general AcpGram documentation; secrets are masked, long text is split into messages. Without the field `/help` works as before |
| `isolated` | `true` by default — every application user gets a separate environment `data/app-homes/<id>` with its own HOME and agent config folders; global prompts, skills, MCP servers and server account settings are not read. Shared settings for all users live in the project and the `.acpgram/home/` template (see [environment isolation](#app-isolation)). `false` turns isolation off |
| `engines.mode` | `fixed` — one agent, the user does not choose; `choice` — the user picks from a list |
| `engines.default` | the default agent (always granted) |
| `engines.allowed.<agent>.auth` | sign-in: `shared` — the server account, `personal` — each user’s own account, `both` — shared by default, personal enabled in the teammate card |
| `engines.allowed.<agent>.models` | models: `{"mode": "fixed", "value": …}` — one, `{"mode": "list", "values": […]}` — a list, `{"mode": "any"}` — any model of the agent |
| `ui.showSteps`, `ui.showTokens`, `ui.showModel` | the work log (on by default), tokens and cost, model and sign-in type in the reply (hidden by default) |
| `writable` | project folders the agent may write to; without them the project is closed for writing entirely |
| `secrets` | `{"files": [...], "minLength": 8}`: extra files with secrets (relative paths, absolute paths, `~`, for example `.Renviron`) and the minimum value length to mask |
| `userFolders` | `true` — a personal folder for every user: `folder/<user id>/` |
| `retentionDays` | how long files stay in personal folders, 30 days by default |
| `limits` | common limits for users: `requestsPerHour`, `requestsPerDay`, `tokensPerDay`, `costPerDayUsd`, `turnMinutes`; every field is optional |
| `schedule.enabled` | `true` — app users get subscriptions (`/schedule`), `false` by default |
| `schedule.maxPerUser` | how many subscriptions one user may have, 5 by default |
| `schedule.timezone` | time zone of the schedules (IANA, for example `Europe/Kyiv`); the server time zone if omitted |
| `schedule.minIntervalMinutes` | how often a subscription may run (at most once per N minutes), 60 by default |
| `schedule.catchUpHours` | if the bot was stopped, a missed run not older than N hours runs once; an older one is marked "missed" (12 by default, `0` — do not catch up) |
| `schedule.pinScripts` | `true` — after a successful subscription run a "📌 Pin" button appears: the agent writes a script, and from then on the subscription runs it without the model (`false` by default; for developers — `SCHEDULE_PIN=1`) |
| `groups` | `{"enabled": true, "filesInPrivate": false}` — work groups: the bot answers on mention, access by group membership (off by default); `filesInPrivate` — files from a group go to the author’s private chat |
| `templates` | `{"enabled": true, "maxPerUser": 10, "scripts": false}` — saved request buttons: "⭐ In my buttons" under 👍 and the `/templates` command (off by default; up to `maxPerUser` personal buttons, up to 20 shared; `scripts: true` — a button can become a script that runs without the model) |
| `quickPrompts` | quick requests: up to 12 items, a string or `{"text": …, "label": …}`; the text and label may be translations `{"ru": …, "en": …, "uk": …}`; `{field}` in the text makes the bot ask for the value before sending |
| `profile.emailRequired` | `true` — the first request without an email does not reach the agent: the bot asks for the address and runs the request after it is entered; `false` by default |
| `profile.emailDomains` | allowed email domains (for example `["company.com"]`); empty — any |
| `feedback.chat` | where the bot sends 👍/👎 ratings — a chat id or `@channel`; without it — to the main administrator (the format is checked when the application connects) |
| `feedback.escalate` | where "Call a human" requests go; without it — to `feedback.chat`, without both — to the administrator |
| `hygiene.contextPct` | at what context fill level (%) to suggest a new topic, 80 by default |
| `hygiene.idleHours` | after how many idle hours to suggest a new topic, 24 by default |

### Environment isolation {#app-isolation}

By default application mode isolates each user’s agent settings. Every application user gets a personal environment in `data/app-homes/<id>`: its own `HOME`, XDG folders and agent config folders (`CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `GEMINI_CLI_HOME`, `GROK_HOME`, `QWEN_HOME`, `COPILOT_HOME`, Antigravity `--gemini-dir`, OpenCode XDG folders). Global prompts, skills, MCP servers and settings of the server account are not read, even with shared sign-in; Antigravity and Qwen do not import their global settings either. Personal sign-in and pinned scripts also work in this isolated environment.

Shared application settings apply to all users. Put them in the project itself (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, project configs, skills and MCP) or in the `.acpgram/home/` template — it mirrors the isolated `HOME`: for example `.acpgram/home/.claude/CLAUDE.md`, `.claude/skills/…`, `.gemini/settings.json`, `.config/opencode/opencode.json`, `.codex/config.toml`. Before every run the template is synced into every user’s environment: template files overwrite same-name files, personal sign-in and history stay, and links or oversized files are skipped.

Set `"isolated": false` in `.acpgram/app.json` to turn isolation off (the previous behaviour). `acpgram app check` validates the `.acpgram/home/` template and warns about parent `AGENTS.md`/`CLAUDE.md`/`GEMINI.md`/`QWEN.md` files and system managed agent settings. Configuration isolation is not an OS sandbox: on Windows and without `AGENT_SANDBOX=bwrap`, the agent process still runs with the bot account’s rights, so a deliberate shell request can read an absolute path; use the [sandbox](#sandbox) or a separate account for a full boundary.

### What an app user sees {#app-user}

- `/start`, `/help`, `/new`, `/stop`, `/close`, `/sessions`, `/topics`, `/profile`, `/support`, `/language` and `/keyboard` are always available. Topics and returning to past dialogs work as usual.
- Under the greeting in `/start` and in every new topic the bot may show quick request buttons from `app.json`; under an answer — 👍/👎 rating buttons (see [quick requests](#app-quick), [ratings](#app-feedback)).
- `/engine` and `/model` appear only when the application offers a choice of agent or model; `/login` — only when an agent has personal sign-in; `/schedule` — only if subscriptions are enabled (`schedule.enabled`); `/templates` — only if saved buttons are enabled (`templates.enabled`).
- `/project`, `/files`, `/git` and administrator commands are closed: they are missing from the Telegram menu and the `/start` buttons, and typing them gets “command unavailable”.
- The project is pinned to the application and server paths are hidden: the application name is shown instead. The work log stays; tokens, cost and model are hidden by `ui`.
- No permission prompts: the agent works as at the [“Full” level](#access-levels), and writing is limited to the `writable` folders.

### Rights and project protection {#app-guard}

The rights of an app user are the intersection of the `app.json` policy and what the `/users` card grants: the application sets the frame, and the administrator can narrow it for one person but cannot widen it beyond it.

An app user cannot judge a command like `Rscript -e …`, so permission prompts are not shown to them. What the application skills do is allowed, and file writing is limited to `writable`: an edit without a known path, or outside those folders, is rejected.

- **OpenCode** gets path-based rights: edits only in `writable`, commands and network allowed, leaving the project folder closed.
- **Git guard.** The bot compares the project state before and after each turn and reverts everything that changed outside `writable`: modified and deleted files come back, extra new files are removed. The revert goes back to the state *before the turn*, so the developer’s uncommitted edits are kept. Before a revert the agent’s version is copied to the `data/app-guard/` quarantine, the user gets a short message, and the administrator gets the file list, the request and the quarantine path. The guard notices tampered repository settings, a moved `HEAD`, the `assume-unchanged` / `skip-worktree` flags and edits to `.git/info/exclude` and `.git/hooks`.
- **Personal-folder guard.** The git guard does not see files inside `writable` and folders from `.gitignore`, so after a turn the bot compares the list of files in personal folders: new files in other people’s personal folders are removed (with a copy in quarantine), and edits and deletions elsewhere in `writable` are reported to the administrator. Folders of people whose turns ran at the same time count as their own.
- **What the protection does not do.** It saves you from agent mistakes, not from a deliberate bypass through the shell: strict isolation comes from OS permissions and the [sandbox](#sandbox). Agents other than OpenCode have no folder protection of their own — `/settings` → “Application” shows that warning.
- **Failure means closed access.** If `APP_PROJECT` is removed or `app.json` fails validation, app users are not admitted and see “the application is temporarily unavailable” (their records stay), and the administrator gets a warning with the reason.

### Secret protection {#app-secrets}

Masking is always on for app users: values from the application `.env` and `.Renviron` and from the `secrets.files` files, and from the bot’s `.env` and the environment only variables with secret names (`*_TOKEN`, `*_SECRET`, `*_PASSWORD`, `*_PWD`, `*_PAT`, `*_KEY`), are replaced with the “secret hidden” marker in the user’s language. The marker works in the live draft, the reply, the work log, errors, buttons, topic names and the database. The original, URL-encoded and JSON-escaped form of a value is searched, and the start of a token in the stream is hidden temporarily.

Files with secrets are not sent: before `[[send:]]` the bot checks the file in a separate thread, see [files from the agent](#files-from-agent).

For developers and the administrator masking is turned on by `SECRET_MASK=all`. The administrator gets one notice per turn with the variable name and never its value.

Masking does not catch re-encoded values (base64, for example), compressed streams inside PDFs, or data a skill exports to Google Sheets around the bot. For credentials an MCP server that keeps them itself is the better choice: the secret then stays out of the project and out of the agent’s environment.

### Personal folders {#app-folders}

`userFolders: true` turns every folder in `writable` into a personal one: `folder/<user id>/`, created by the bot before a turn. Writing is allowed only to your own folder: permission decisions and OpenCode rights are counted per personal folder, and a file from someone else’s folder is not sent through `[[send:]]`. The agent gets the `ACPGRAM_WORKDIR` variable with the personal folder path.

Files older than `retentionDays` (30 days by default) are deleted once a day; subfolders with ids the bot does not know are left alone.

Without the OS sandbox, reading other people’s folders through the agent’s shell is not closed.

### Limits {#app-limits}

`limits` in `app.json` sets common limits for app users: requests per hour and per day, tokens and cost per day (sliding windows) and the maximum turn duration `turnMinutes`. Above a limit the request is refused with the time the limit frees up, and the administrator gets one notice per day per person. In the `/users` card → “⏱ Limits” a person’s limits can be widened (×2, ×5) or removed, and [/usage](#usage) shows consumption against them. Agents without tokens and cost only have the request counter.

If a turn does not fit into `turnMinutes`, the agent is stopped — otherwise one request would hold a slot forever.

### Audit log {#app-audit}

The `/users` card → “📜 Log” shows a user’s requests page by page and a request card: steps, commands, permission decisions and events — file sent or blocked, secret hidden, guard revert, limit refusal, timeout, rejected action. The “📄 Export” button sends a request or a whole session as a Markdown file.

The log is read-only and available to the administrator only; it is kept according to `HISTORY_KEEP_DAYS`.

### Subscriptions {#app-schedule}

When `schedule.enabled` is on in `app.json`, a user can ask the agent to do something regularly: "send me the sales summary every weekday at 9:00".

1. The agent never creates a subscription itself: it puts the marker `[[schedule: <cron> | <title> | <prompt>]]` in the reply and the bot shows a **card**: the title, the schedule in words with the time zone, the next run and the full text of the prompt (what will actually be run). Buttons: "✅ Save", "✏️ Change" (the next message goes to the agent as a request to send a corrected marker) and "Cancel". The card is stored in the database, so its buttons keep working after a bot restart.
2. On save the bot checks rights, the schedule, `minIntervalMinutes` and `maxPerUser` again, creates the topic "⏰ Title" (with topics off, results arrive in the general chat with a heading) and sends a link to it.
3. The scheduler checks subscriptions every 30 seconds and runs due ones **through the same turn as a regular message**: secret masking, the git guard, limits and budget, file checks and the audit log all apply with no separate code. A run opens with the message "⏰ Subscription «…» · run DD.MM HH:MM"; every run starts a new session (the context does not grow), while follow-up questions in the topic continue the session of the last run. The prompt must be self-contained: the agent does not remember earlier conversation at run time.
4. Runs count toward the user's limits like regular requests. An exhausted limit or daily budget skips the run (status "limit") with a short message. A topic busy with the user's own turn is retried in 2 minutes; no free agent slot — up to three retries every 5 minutes.
5. On an error there is one retry after 10 minutes; after three failed runs in a row the subscription is paused and both the user and the administrator get the reason (the error text is masked). Subscriptions of a user who lost access stay paused and can be resumed when access returns.
6. If the bot was stopped, a missed run not older than `catchUpHours` runs once on start; an older one gets a "missed" mark in the history. Changing `schedule.timezone` recalculates the next runs. Runs interrupted by a stop are marked with the error "restart" and repeated.
7. Deleting the subscription's topic deletes the subscription too (the bot notices at the next run).

`/schedule`: the list of subscriptions, a card (next run, status, last run, prompt text), "▶️ Run now", "⏸ Pause" / "▶️ Resume", "📜 History" (the last 10 runs with status and reason) and "🗑 Delete" with a confirmation. The administrator sees the subscriptions of all users and can pause and delete them; the `/users` card of an app user has a "⏰ Subscriptions" button. Creating, pausing, running and deleting are written to the audit log.

Safeguards: a bot-wide cap of `SCHEDULE_DAILY_MAX` runs per day (200 by default), at most `SCHEDULE_CONCURRENCY` runs at the same time (2 by default), one due time can never run twice, and the run history is kept for `HISTORY_KEEP_DAYS`.

**Pinned scripts (`schedule.pinScripts`).** After a successful run the run header gets a “📌 Pin” button: the agent writes a self-contained script (`run.mjs`, `run.R` or `run.py`) and a `pin.json` manifest (`runtime`, `entry`, `outputs` — up to 5 result files), and the bot checks them and keeps a protected copy in the bot data. From then on the subscription runs as a script **without the model**: faster, cheaper and repeatable. The script runs without a shell, only from the protected copy and only after a SHA-256 check; it gets no model keys, its output and files are masked and checked for secrets, and on Linux it runs in the sandbox. If the script fails or the copy was changed, the agent does that run (it receives the error text); two failures in a row unpin the subscription automatically, while a tampered copy unpins it at once and notifies the administrator. The subscription card has “📌 Unpin” and “🧪 Test script” (runs the script only). For developers pinning is enabled with `SCHEDULE_PIN=1`.

**Subscriptions for developers.** The `SCHEDULE_USERS` setting (`/settings` → "Access" or `.env`): `off` (default) — disabled, `admin` — administrator only, `all` — every teammate. The mechanism is the same; a developer's subscription runs in the project of its topic with the developer's access level (developers have no git guard, as usual), the server time zone applies, and the limits are 5 subscriptions and at most one run per hour.

### Quick requests {#app-quick}

The application author lists ready-made requests in `quickPrompts` (up to 12), and the bot shows them as buttons, two per row: under the greeting in `/start` and in every new topic. A tap sends the request to the agent as a regular message — with all protections, limits and the audit log.

If the request text contains `{field}`, the bot first asks for the value, one field at a time; any command cancels the input and returns to normal work. The text and the button label can be given in Russian, English and Ukrainian: the bot shows the user’s language, then English, then the first one given.

The list can be edited on the fly: buttons store a short hash of the list, so after editing `app.json` old buttons answer that the list has been updated and show the new ones.

### Profile {#app-profile}

`/profile` — the app user’s email, time zone and language (the language is still shared with `/language`). The profile is stored apart from access: revoking access does not delete it, and an administrator without a row in `/users` can fill it in too.

- **Email** is checked by form (up to 254 characters) and by the domains in `profile.emailDomains`. The message with the address is deleted from the chat after saving, the address is shown masked in messages, and it is not written to the audit log. The administrator sees the address in the `/users` card and can set or clear it for the person.
- **Time zone** — buttons (the server zone and common ones) or typing an IANA zone. After a change the bot offers to convert existing subscriptions to the new zone.
- **The agent receives** `ACPGRAM_EMAIL` and `ACPGRAM_TZ` (into the sandbox too). After saving, the user’s free agent is restarted and a busy dialog is restarted before the next turn, so the new values are seen at once rather than a turn or two later.
- **Subscriptions** count time in the personal zone: personal → the application `schedule.timezone` → the server zone. With a personal zone, a bot restart does not change the subscription zone.
- **`profile.emailRequired`.** If the author turns this field on, the first request without an email does not reach the agent: the bot asks for the address and runs the request after it is entered. The author sets this field in `app.json`, the user cannot turn it off.

### Ratings and calling a developer {#app-feedback}

Under an app user’s answer there are 👍 and 👎 buttons — except for answers with `[[ask:]]` buttons, with a reply keyboard, stopped and empty ones. The chosen button is marked, and tapping the other one changes the rating.

- **Where feedback goes.** To `feedback.chat` (a chat id or `@channel`), and if it is not set or unreachable — to the main administrator. The message has the application, the user, the time, the question and the start of the answer; the question and the answer are taken from the database and masked for secrets again.
- **Comment.** A 👎 is sent at once, and the bot offers a comment as the next message (you can "Skip"); then it offers to forward the question to a developer.
- **`/support`** (and a button in `/start`) — "call a human": the user describes what is needed or sends it without a description. To `feedback.escalate` (otherwise `feedback.chat`, otherwise the administrator) goes a card with a link to the user, the subject and the description, and a Markdown file with the last five exchanges of the dialog (steps briefly, secrets hidden). At most once per 10 minutes. A developer replies **to the card** in the feedback chat: the bot forwards the reply (text or attachment) to the author marked “💬 Reply from the developer” and puts a 👌 reaction as a delivery confirmation; any member of that chat can reply.
- **Settings check.** The `feedback.chat` and `feedback.escalate` addresses are checked when the application connects and on "Reload config": on an error a warning appears in `/settings` → "Application" and the administrator gets one notification. Access stays open.
- **Where to see it.** In `/usage` for app users — the number of 👍/👎, in an audit log request card — the rating and the comment, audit events — `feedback` and `escalated`. Records are kept in the `feedback` table and cleaned up by `HISTORY_KEEP_DAYS`.

### Long dialogs {#app-hygiene}

The bot never resets anything by itself, but suggests starting a new topic. The hint appears for app users in "Dialogs" mode when the context is filled to `hygiene.contextPct` % (80 by default) or the topic is returned to after `hygiene.idleHours` hours of idleness (24 by default; the time of the last message is taken from the database). Under the answer a line and a "🆕 New topic with this question" button appear: a topic is created, the same question goes there, and the old one keeps a link. At most once a day per topic and not in subscription topics.

The agent’s `[[topic:]]` marker no longer creates a topic for an app user: the bot shows an "Open topic «…»" button, and the topic appears only after the tap. The agent gets a separate hint that the bot creates the topic on a button. Developers keep the previous behavior.

### Identity for skills {#app-identity}

The bot passes variables with the user’s details to the agent and into the sandbox:

| Variable | Value |
|---|---|
| `ACPGRAM_USER_ID` | Telegram ID |
| `ACPGRAM_USERNAME`, `ACPGRAM_FIRST_NAME` | Telegram username and first name (may be empty) |
| `ACPGRAM_ROLE` | `admin`, `developer` or `app` |
| `ACPGRAM_LEVEL` | access level (`read`, `normal`, `full`, `app`; `admin` for the administrator) |
| `ACPGRAM_LANG` | interface language (`en`, `ru`, `uk`) |
| `ACPGRAM_EMAIL` | the email from the profile (may be empty) |
| `ACPGRAM_TZ` | the effective time zone: personal from the profile → application time zone → server time zone (IANA) |

**This is a hint for skills, not access control:** the agent has a shell and can override the variables in a child command. Do not check data access by them — access control needs a separate MCP server that receives the identity from the bot directly.

### Server protection check {#app-hardening}

`/settings` → **Application** → “🛡 Server protection” opens a checklist (✅ / ⚠️ / ➖): the bot runs without administrator rights, under a separate (not personal) account, with an OS-level sandbox (bwrap or Docker) and with a closed data folder; the screen also gives a hint on how to strengthen each point. In application mode the administrator gets one warning at startup about administrator rights or a missing sandbox.

With `AGENT_SANDBOX=bwrap` application users get **exact write access**: the application project is mounted read-only, and only their `writable` folders (personal ones with `userFolders`), home folder and outgoing files folder are writable. The ready Docker template for one application is in `docker/app`: the project is mounted read-only, `writable` read-write and bot data in a separate volume.

### Work groups {#app-groups}

When `groups.enabled` is on in `app.json`, the administrator can add the bot to a team group. On joining the bot asks the administrator with “✅ Connect” / “🚫 Reject” buttons; if the server protection check has ⚠️ for administrator rights or the sandbox, a second confirmation is needed. In a connected group the bot answers an **@mention**, a reply to its message and the commands `/new`, `/stop`, `/help`, `/support` with `@bot` (keep the bot’s privacy mode in BotFather on). Other commands, as well as the administrator and developers, are asked to write in a private chat. The administrator manages groups in `/groups`: the list with the number of members and “Disconnect” (members who got access through the group lose it).

- **Access by membership.** Any group member gets the “App user” level on the first mention, marked “via group”; when they leave the group, access is revoked and their sessions are closed. Membership is checked with a 10-minute cache when someone addresses the bot, and a periodic check asks Telegram a little at a time: recently active members once an hour, the rest once every 12 hours, at most 30 members per pass. A member whose Telegram lookup keeps failing stays in the group and does not take up the budget. If the administrator revokes access manually, the group does not restore it.
- **Separate dialog.** Every member has their own dialog in every group, and the answer is sent as a reply. Instead of a draft the chat shows “⏳ Working…” (updated at most once every 5 seconds and removed before the answer); the work log is hidden. Topics, subscriptions and `/project` are unavailable in a group; the agent’s `[[topic:]]` and `[[schedule:]]` markers are simply removed. The buttons under an answer (👍/👎, `[[ask:]]` and the queue buttons) are only for the author of the request.
- **Files and email.** With `groups.filesInPrivate: true` files from a group go to the author’s private chat with a short note in the group. If `profile.emailRequired` is on and the user has no email yet, the bot asks them to fill in `/profile` in private.
- **Supergroup migration.** If a group becomes a supergroup and gets a new chat id, the bot moves the connection, the administrator’s decision and the members to the new id and tells the administrator; administrator buttons with the old id keep working. Removing the bot disconnects the group and revokes group-based access only after a 30-second pause, so a migration is not mistaken for a removal; re-adding the bot during the pause cancels it.

### Saved request buttons {#app-templates}

When `templates.enabled` is on in `app.json`, a good answer can be saved as a button. Under 👍 the “⭐ In my buttons” button appears: the bot suggests a label (the first words of the request, up to 40 characters) and the text, and both can be changed. In the text you can put up to five `{field}` placeholders — the bot asks for their values on every run. The text is taken from the request after secret masking; an empty or longer-than-2000-character text and wrong placeholders are rejected with a clear message.

- Personal buttons are stored per user (up to `templates.maxPerUser`, 10 by default), shared ones — up to 20. The buttons appear in `/start` and in a new topic after the quick requests: shared first, then personal ones marked with ⭐; a tap works like a regular request or asks for the `{field}` values one by one.
- `/templates` lists the buttons with “✏️ Rename” and “🗑 Delete”. The administrator sees all buttons and can make a personal one **shared** with all application users (a copy is made; duplicates by text are not created). Someone else’s or a deleted button cannot be run.
- **Script instead of the model** (`templates.scripts: true`). A personal button without `{fields}` can be turned into a script: “⚙️ Save as a script” when saving, or “⚙️ Make it a script” on the button card. The agent writes a self-contained script and a `pin.json` manifest; the bot checks the manifest and keeps a protected copy with a SHA-256 hash. A button marked ⚙️ runs without the model under the same rules as pinned subscription scripts: no shell, only the entry file, the protected copy after a hash check, the OS sandbox on Linux, the guard, secret masking and the file check. If the script fails or the copy was changed, the request is done by the agent (with the error text); two failures in a row remove the script while the button stays a request, and a tampered copy is removed at once with a notice to the administrator. The button card has “Remove the script” and “Test script” (the script only, without the model). Shared buttons cannot be scripts. Audit events: `template_pinned`, `template_unpinned`.
