import * as vscode from "vscode";
import { spawn } from "child_process";

function openInBrowser(filePaths: string[]): void {
  const config = vscode.workspace.getConfiguration("openInBrowser");
  const customBrowser: string = (config.get<string>("browserPath") ?? "").trim();

  for (const filePath of filePaths) {
    if (customBrowser) {
      const child = spawn(customBrowser, [filePath], {
        detached: true,
        stdio: "ignore",
      });
      child.on("error", function (err) {
        vscode.window.showErrorMessage(
          "Could not open browser: " + err.message + ". Check openInBrowser.browserPath in settings.",
          "Open Settings"
        ).then(function (choice) {
          if (choice === "Open Settings") {
            vscode.commands.executeCommand("workbench.action.openSettings", "openInBrowser.browserPath");
          }
        });
      });
      child.unref();
    } else {
      // Let the OS pick the default browser via VS Code's openExternal.
      vscode.env.openExternal(vscode.Uri.file(filePath)).then(undefined, function (err) {
        vscode.window.showErrorMessage("Could not open file in browser: " + String(err));
      });
    }
  }
}

export function activate(ctx: vscode.ExtensionContext): void {
  ctx.subscriptions.push(
    vscode.commands.registerCommand(
      "openInBrowser.openFile",
      function (clicked: vscode.Uri | undefined, selected?: vscode.Uri[]) {
        const uris: vscode.Uri[] =
          selected && selected.length > 0 ? selected : clicked ? [clicked] : [];
        const paths = uris.map(function (u) { return u?.fsPath; })
          .filter(function (p): p is string { return Boolean(p); });

        const fallback = vscode.window.activeTextEditor?.document.uri.fsPath;
        const finalPaths = paths.length > 0 ? paths : fallback ? [fallback] : [];

        if (finalPaths.length === 0) {
          vscode.window.showWarningMessage("Open in Browser: no file selected.");
          return;
        }
        openInBrowser(finalPaths);
      }
    )
  );
}

export function deactivate(): void {}
