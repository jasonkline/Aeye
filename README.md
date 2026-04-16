# AEye

Always-on desktop screen capture for AI coding agents. Captures your primary monitor every 2 seconds so AI tools like Claude Code can instantly see your screen without spinning up Playwright or a browser extension.

## Why

Visual inspection during development (checking UI, verifying frontend changes) typically requires initializing Playwright, connecting to a browser session, and taking a screenshot. AEye eliminates that overhead — screenshots are pre-captured and sitting on disk, ready to read instantly.

## How it works

AEye runs as a background daemon that:

1. Captures the primary monitor every 2 seconds
2. Resizes to 1280x800 and compresses to JPEG (~75-120KB per frame)
3. Writes to `.aeye/latest.jpg` (always the most recent frame)
4. Maintains timestamped history in `.aeye/history/` (last 30 seconds)

## Setup

```bash
git clone https://github.com/jasonkline/Aeye.git
cd Aeye
npm install
```

**macOS requirement:** Grant **Screen Recording** permission to your terminal app (System Settings → Privacy & Security → Screen Recording).

## Usage

```bash
# Start the daemon
npx tsx src/cli.ts

# Stop with Ctrl+C
```

Then from any AI coding tool:

```
Read /path/to/Aeye/.aeye/latest.jpg
```

### Claude Code integration

Add this to `~/.claude/CLAUDE.md` so Claude knows about AEye across all projects:

```markdown
## AEye — Desktop Vision Tool
AEye is a screen capture daemon at `/path/to/Aeye`. When running, it captures the full desktop every 2 seconds to `/path/to/Aeye/.aeye/latest.jpg`.

- **To see the screen:** `Read /path/to/Aeye/.aeye/latest.jpg`
- **Use instead of** Playwright/Chrome extension screenshots when you only need to *see* the screen
- **Still use Playwright** for browser *interaction* (navigate, click, type)
- **To start:** `npx tsx src/cli.ts` from the AEye directory
```

## Configuration

Edit `src/config.ts`:

| Setting | Default | Description |
|---|---|---|
| `intervalMs` | `2000` | Capture frequency in milliseconds |
| `historyTtlMs` | `30000` | How long to keep history frames |
| `jpegQuality` | `75` | JPEG compression quality (1-100) |
| `resizeWidth` | `1280` | Max output width |
| `resizeHeight` | `800` | Max output height |

## Tech

- **[node-screenshots](https://github.com/nashaofu/node-screenshots)** — Native screen capture via Rust/N-API
- **[sharp](https://sharp.pixelplumbing.com/)** — Image resize and JPEG compression
- **TypeScript + ESM**

## License

MIT
