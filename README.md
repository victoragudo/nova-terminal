<p align="center">
  <img src=".github/assets/nova-banner.png" alt="Nova Terminal on a Mac with a remote session open on a phone" width="100%">
</p>

# Nova Terminal

Nova is a terminal for macOS. I wrote it in Rust because I wanted something fast that also looks nice, and that has the things I use every day (files, previews, Git, my AI agents) in the same window.

There is no Electron. The GPU draws the whole interface through Metal.

**Website:** [victoragudo.github.io/nova-terminal](https://victoragudo.github.io/nova-terminal/)

## Install

1. Download the latest `.dmg` from [Releases](https://github.com/victoragudo/nova-terminal/releases/latest).
2. Open it and drag **Nova** into **Applications**.
3. Open Nova. That's it.

You need an Apple Silicon Mac with macOS 13 or newer. Every build is signed and notarized by Apple, and Nova updates itself with Sparkle.

## What it does

**Terminal**
- Every tab has its own shell. It starts as a login shell, so it loads the same profile as Terminal.app. You can pick a different shell in Settings (`Cmd+,`).
- Full colors (16, 256 and truecolor), selection, search, and 50,000 lines of scrollback per pane.
- The grid follows the window: resize it, or open the sidebar or the preview, and the terminal reflows to fit.
- Tabs come back when you open the app again. You can rename them, lock them so they ask before closing, and reorder them by dragging.
- `Cmd+click` opens links and file paths. Links work in TUIs too, even when they wrap across lines, and you can choose which Chrome profile opens them. Relative paths resolve against the pane's own folder, and paths with spaces or accents work too.
- When a tab in the background finishes its work, you get a macOS notification. Click it to jump to that tab.
- Hold `Cmd+Q` to quit, so a stray press never closes your sessions. A bar fills for a second and a half; let go of either key to cancel. Turn it off in Settings › General.

**Split panes**
- Split the current tab right (`Cmd+D`) or down (`Cmd+Shift+D`). Each pane is its own shell, started in the folder you were in.
- Add a whole column on the right (`Cmd+Alt+D`) or a whole row at the bottom (`Cmd+Alt+Shift+D`), spanning the full tab.
- The icons at the right of the terminal header do all of this with one click: dictate, add column, add row, split right, split down, arrange in a grid, side by side or stacked, equalize and close pane. Hover one to see its shortcut.
- The focused pane gets a thin frame, so you always know where your keys go.
- New panes start unlocked, even in a locked tab.
- Drag another tab onto the terminal to put it beside the current one, or drag a pane by its label to move it somewhere else in the split.
- Double-click a pane's label to give it its own name.
- `Cmd+Shift+G` arranges every pane in a grid, `Cmd+Alt+Shift+C` lines them up side by side, `Cmd+Alt+Shift+R` stacks them, and `Cmd+Alt+=` splits every row and column evenly.
- Move between panes with `Cmd+[` and `Cmd+]`, or with `Cmd+Alt` and the arrow keys.
- Split layouts, pane names and locks come back when you relaunch.

<p align="center">
  <img src=".github/assets/nova-panes.png" width="100%" alt="Nova with three panes on top and a full-width pane below, the pane icons in the terminal header">
</p>

**Command palette**
- `Cmd+K` opens a fuzzy search over every command, open tab, Claude session and theme.
- Start with a group name like `sessions:` or `tabs:` to search only that group.

**Workspace**
- A file tree on the side that follows your `cd`.
- Create, rename, copy, move and delete files without leaving the app.
- Previews for code (with syntax colors), images, SVG, PDF, zip files and hex. One click opens the native Quick Look.
- Back and forward history, like a browser.

**Git**
- Branch and status badges in the file tree.
- A small Git panel with added and deleted line counts, commit, pull and push.

**Dictation**
- Hold `Cmd+Shift+M` (or click the mic in the terminal header) and talk; release and the text lands at the cursor of the focused pane. A quick tap keeps listening until you press again. A soft click tells you when the mic opens and closes.
- Nothing to set up: macOS asks for the microphone once, the first time you use it.
- Pick the microphone in Settings › Dictation (the macOS default unless you choose one). While dictating, the mic chip in the bar switches to another one for that dictation only, keeping what you already said.
- Recognition is Apple's speech engine: free, no API key, nothing to install. It runs on-device when macOS has the language's model and falls back to Apple's servers otherwise (Settings › Dictation turns the fallback off). The language follows the active keyboard layout, then the macOS preferred languages, unless one is picked in Settings.
- It adapts to what the pane runs. In the shell you get one plain line, escaped if a quote is open, so you can type `git commit -m "` and dictate the message. In Claude Code or OpenCode you get punctuated prose, and saying "new line" breaks the line.
- Nothing runs on its own: `Return` inserts, `Cmd+Return` inserts and sends, `Esc` cancels, and `Cmd+Z` right after takes the text back. Language, trigger and auto-send per target live in Settings › Dictation.

**Agents**

If you run AI coding agents, you probably have a few of them going at once in different tabs. The Agents view (`Cmd+Shift+A`) shows all of them in one place.

- It finds every Claude Code and OpenCode session running on your Mac, including subagents and Claude Code profiles. You don't need to set anything up.
- Sessions are grouped into **Needs you**, **Working** and **Idle**, so you can see at a glance which agent is waiting for an answer.
- Click a session to see what it's doing: the project, branch, how long it has been running, how much context it uses, and its last steps (edits, commands, reads, searches, messages).
- If an agent is waiting on a permission prompt, Nova shows the question. You can **Approve** it or **Interrupt** the agent right there.
- **Go to tab** jumps to the agent's terminal. If it runs outside Nova, you can open a new tab in its folder instead.
- Hover an `[Image #1]` or `[Pasted text #2]` placeholder in the terminal to preview what the agent was sent. `Cmd+click` opens it.

<p align="center">
  <img src=".github/assets/nova-agents.png" width="100%" alt="Nova Agents view with three Claude Code sessions">
</p>

**Claude sessions**
- `Cmd+Shift+O` lists every Claude Code session you ever ran, across all your Claude Code profiles, with full-text search.
- Open one to resume it in a new tab, in the folder it was started from.
- Rename sessions, or move the ones you don't need to the Trash.
- `Cmd+Y` shows the whole conversation, and `Cmd+G` jumps between the messages that match your search.

**Remote access**
- Open your real Nova windows and tabs from any device with a browser: your phone, a tablet or another computer. You see the live terminal and can type into it.
- The page fits the screen. On a phone you get big keys for Enter, Ctrl-C, Esc, Tab and the arrows. On a laptop or desktop it becomes a wide console.
- You can switch or close tabs, open new ones, upload files and scroll back through the whole history, up to 50,000 lines. Every split pane shows up as its own tab.
- Browse your Claude sessions from the phone and resume any of them in a new tab on the Mac.
- It stays off until you turn it on, also after a relaunch. While it connects, click the button again to call it off.
- By default it goes through a temporary Cloudflare tunnel and keeps the Mac awake. The first start downloads the small `cloudflared` image for Docker. If you prefer, it also works on your LAN or VPN (`NOVA_REMOTE_CLOUDFLARE=0`).
- If the tunnel dies, a watchdog opens a new one and can send you the new URL on Telegram.
- If another Nova or another program already has the remote's port, Nova tells you which one instead of failing quietly.

<p align="center">
  <img src=".github/assets/nova-remote.png" width="300" alt="Nova Remote on a phone">
</p>

**Looks**
- An animated nebula background with stars and the odd shooting star.
- Fifteen themes. Ten over the animated nebula: Nova Dark, Nova Light, Enana Blanca, Kilonova, Andromeda, Solar, Aurora, Púlsar, NovaOne and NovaOne Light. Five on a still, plain background that never redraws: Nova Flat, Nova Flat Light, Nova Ember, Nova Paper and Nova Cobalt. `Cmd+Shift+L` cycles through them.
- Settings (`Cmd+,`) has a page each for general, appearance, terminal, agents, dictation and remote.
- Light themes use darker ANSI colors, so program output stays readable on a light background.
- JetBrains Mono and Space Grotesk come inside the app.

<p align="center">
  <img src=".github/assets/themes.gif" width="920" alt="Nova Terminal themes">
</p>

## Keyboard shortcuts

| Action | Keys |
|--------|------|
| Command palette | `Cmd+K` |
| New tab / new window | `Cmd+T` / `Cmd+N` |
| Close pane or tab | `Cmd+W` |
| Split right / split down | `Cmd+D` / `Cmd+Shift+D` |
| Add column / add row | `Cmd+Alt+D` / `Cmd+Alt+Shift+D` |
| Arrange panes in a grid | `Cmd+Shift+G` |
| Side by side / stacked | `Cmd+Alt+Shift+C` / `Cmd+Alt+Shift+R` |
| Equalize pane sizes | `Cmd+Alt+=` |
| Next / previous pane | `Cmd+]` / `Cmd+[` |
| Next / previous tab | `Ctrl+Tab` / `Ctrl+Shift+Tab` |
| Toggle sidebar / preview | `Cmd+B` / `Cmd+Alt+B` |
| Agents | `Cmd+Shift+A` |
| Claude sessions | `Cmd+Shift+O` |
| Dictation | `Cmd+Shift+M` |
| Remote session | `Cmd+Shift+R` |
| Next theme | `Cmd+Shift+L` |
| Settings | `Cmd+,` |
| Quit (hold) | `Cmd+Q` |

## Performance

I care a lot about this part, so here is what Nova actually does:

- **Paint never waits for the terminal.** Each frame takes a quick copy of the visible screen and releases the lock straight away. The shell keeps writing while the UI draws.
- **The background doesn't touch the UI.** The nebula lives in its own small view. The rest of the app is cached and only redraws when something really changes, like new output, typing or a resize.
- **The nebula runs on the GPU.** It's a Metal compute shader at half resolution, capped at about 30 fps. It only goes to 60 fps while a shooting star is on screen.
- **It sleeps when you're not looking.** When the window is not active, all the animation stops.
- **Slow work stays off the main thread.** Git status, previews and the current folder lookup run in the background.
- **Small binary.** The release build is about 12 MB (thin LTO, stripped), with fonts and images included.

## Stack

| Part | What |
|------|------|
| Language | Rust (stable) |
| UI | [GPUI](https://github.com/zed-industries/zed), Zed's UI framework on Metal |
| Terminal core | [`alacritty_terminal`](https://crates.io/crates/alacritty_terminal) |
| Background | Metal compute kernel (MSL built at runtime), with a CPU fallback |
| Previews | syntect, resvg, CoreGraphics for PDF, zip |
| Dictation | Apple's Speech framework and `AVAudioEngine` |
| Updates | [Sparkle](https://sparkle-project.org) |
| Remote | Small built-in web server, Cloudflare Tunnel, optional tmux mode |

The source code lives in a private repo. This one has the releases, the update feed and the issue tracker. The code is split into two crates:

- **`crates/nova-engine`**: the terminal core. One PTY, one terminal model and one I/O thread per tab. It has no UI code and only gives the UI owned data (`RenderSnapshot`, `EngineEvent`).
- **`crates/nova`**: the app itself. Window, tabs, split panes, file tree, previews, Git, themes, settings, dictation, Agents view, Claude sessions and the remote.

## Feedback and contributing

Found a bug or have an idea? Open an [issue](https://github.com/victoragudo/nova-terminal/issues/new/choose). I read all of them.

Pull requests to the README and docs are welcome too. See [CONTRIBUTING.md](CONTRIBUTING.md) for how it works.

## Known limits

- GPUI has no styled scrollbars, so Nova draws its own.
- The default remote needs Docker running.
- Apple Silicon only. There is no Intel build.
