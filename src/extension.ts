import * as vscode from "vscode";

let reviewTimeout: NodeJS.Timeout | undefined;
let lastStagedCount = 0;

export function activate(context: vscode.ExtensionContext) {
  console.log("Auto Copilot Review extension is now active");

  // Get the Git extension
  const gitExtension = vscode.extensions.getExtension("vscode.git");
  if (!gitExtension) {
    vscode.window.showErrorMessage("Git extension not found");
    return;
  }

  const git = gitExtension.exports.getAPI(1);

  // Watch for repository changes
  if (git.repositories.length > 0) {
    git.repositories.forEach((repo: any) => {
      // Listen to state changes in the repository
      repo.state.onDidChange(() => {
        handleRepoChange(repo);
      });
    });
  }

  // Watch for new repositories being added
  git.onDidOpenRepository((repo: any) => {
    repo.state.onDidChange(() => {
      handleRepoChange(repo);
    });
  });

  // Command to toggle auto-review
  let toggleCommand = vscode.commands.registerCommand(
    "autoReview.toggle",
    async () => {
      const config = vscode.workspace.getConfiguration("autoReview");
      const currentState = config.get("enabled", true);
      await config.update(
        "enabled",
        !currentState,
        vscode.ConfigurationTarget.Global,
      );
      vscode.window.showInformationMessage(
        `Auto Review ${!currentState ? "enabled" : "disabled"}`,
      );
    },
  );

  context.subscriptions.push(toggleCommand);
}

function handleRepoChange(repo: any) {
  const config = vscode.workspace.getConfiguration("autoReview");
  const enabled = config.get("enabled", true);
  const delay = config.get("delay", 5000);

  if (!enabled) {
    return;
  }

  const stagedChanges = repo.state.indexChanges || [];
  const currentStagedCount = stagedChanges.length;

  // Check if files were newly staged (count increased)
  if (currentStagedCount > lastStagedCount && currentStagedCount > 0) {
    // Clear existing timeout to debounce rapid staging
    if (reviewTimeout) {
      clearTimeout(reviewTimeout);
    }

    // Set a new timeout to trigger review after delay
    reviewTimeout = setTimeout(() => {
      triggerCopilotReview();
    }, delay);
  }

  lastStagedCount = currentStagedCount;
}

async function triggerCopilotReview() {
  try {
    await vscode.commands.executeCommand(
      "github.copilot.chat.review.stagedChanges",
    );
    console.log("Copilot review triggered automatically");
  } catch (error) {
    console.error("Failed to trigger Copilot review:", error);
    vscode.window.showWarningMessage(
      "Failed to trigger Copilot review. Make sure GitHub Copilot is installed and enabled.",
    );
  }
}

export function deactivate() {
  if (reviewTimeout) {
    clearTimeout(reviewTimeout);
  }
}
