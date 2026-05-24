# Open in Browser

Right-click any `.html` or `.xhtml` file in the VS Code Explorer and open it directly in your default browser — or a browser of your choice.

## Usage

**Explorer context menu** — right-click any `.html` or `.xhtml` file:

> Open in Browser

**Editor tab context menu** — right-click the tab of an open HTML file:

> Open in Browser

Multiple files selected in the Explorer will all be opened at once.

## Configuration

| Setting | Default | Description |
|---|---|---|
| `openInBrowser.browserPath` | *(empty)* | Absolute path to a specific browser executable. Leave empty to use the OS default. |

**Example** — always open in Firefox:

```json
"openInBrowser.browserPath": "/usr/bin/firefox"
```

**Example** — always open in Chrome on macOS:

```json
"openInBrowser.browserPath": "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
```

## Install from VSIX

Download `vs-code-html-open-in-browser-*.vsix` from the [Releases](https://github.com/parker-brown-family/vs-code-html-open-in-browser/releases) page, then:

```
code --install-extension vs-code-html-open-in-browser-0.1.0.vsix
```

Or drag the file into the VS Code Extensions panel.

## How it works

- **Default path** — delegates to `vscode.env.openExternal()`, which uses the OS-registered default browser. No subprocesses, no env scrubbing.
- **Custom path** — spawns the configured binary with the file path as the first argument, fully detached from VS Code.

## License

MIT — see [LICENSE](LICENSE).
