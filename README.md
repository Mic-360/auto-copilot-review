# Auto Copilot Review Extension

> **Auto-review staged changes with GitHub Copilot Chat**

[![Open VSX](https://img.shields.io/badge/Open%20VSX-auto--copilot--review-blue)](https://open-vsx.org/extension/bhaumic/auto-copilot-review)
[![VS Code Marketplace](https://img.shields.io/badge/VS%20Code%20Marketplace-auto--copilot--review-blue)](https://marketplace.visualstudio.com/items?itemName=bhaumic.auto-copilot-review)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Made with Love](https://img.shields.io/badge/Made%20with%20%E2%9D%A4-by%20bhaumic-red)](https://github.com/bhaumic)

## Overview

Auto Copilot Review seamlessly integrates GitHub Copilot Chat into your Git workflow. Every time you stage files, the extension automatically triggers Copilot to review your changes within seconds. Perfect for catching bugs early and maintaining code quality without breaking your development flow.

## ✨ Features

- 🤖 **Automatic Reviews** - Triggers GitHub Copilot review automatically on file staging
- ⏱️ **Smart Debouncing** - Configurable delay prevents duplicate reviews during rapid staging
- 🎛️ **Easy Control** - Toggle auto-review on/off anytime with a command
- 🔧 **Highly Configurable** - Customize behavior through VS Code settings
- 🚀 **Lightning Fast** - Minimal overhead, focuses on your workflow
- 🔌 **Zero Setup** - Works out of the box after installation

## 📋 Requirements

- **VS Code** 1.80.0 or higher
- **[GitHub Copilot Chat](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot-chat)** extension installed
- Active GitHub Copilot subscription
- Git repository in your workspace

## 🚀 Quick Start

1. **Install the Extension**

   - Open VS Code Marketplace
   - Search for "Auto Copilot Review"
   - Click Install

2. **Ensure Prerequisites**

   - GitHub Copilot Chat is installed
   - You're logged into GitHub Copilot
   - Your workspace contains a Git repository

3. **Start Using**
   - Stage files in your Git repository
   - Wait 5 seconds (configurable)
   - Watch Copilot automatically review your changes

## ⚙️ Configuration

Customize the extension behavior through VS Code settings:

```json
{
  // Enable or disable auto-review
  "autoReview.enabled": true,

  // Delay in milliseconds before triggering review (debounce)
  "autoReview.delay": 5000
}
```

### Configuration Examples

**Aggressive reviews (1 second delay):**

```json
{
  "autoReview.delay": 1000
}
```

**Conservative reviews (10 second delay):**

```json
{
  "autoReview.delay": 10000
}
```

## 🎮 Commands

| Command                      | Description                      |
| ---------------------------- | -------------------------------- |
| `Toggle Auto Copilot Review` | Enable/disable automatic reviews |

Access commands via Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`)

## 🔄 Workflow Example

```
1. Edit files in your project
   └─ git add src/feature.ts

2. Extension detects staged changes
   └─ Sets debounce timer (5 sec default)

3. Timer expires
   └─ Triggers Copilot review automatically

4. Review appears in Copilot Chat
   └─ Provides instant feedback on your code

5. Continue development with insights
   └─ Iterate and improve
```

## 🐛 Troubleshooting

### Extension doesn't activate?

- Verify VS Code version is 1.80.0+
- Check GitHub Copilot Chat is installed
- Ensure you're logged into GitHub Copilot

### Reviews not triggering?

- Confirm files are properly staged
- Check the delay setting (default 5000ms)
- Verify extension is enabled: `"autoReview.enabled": true`
- Check VS Code output for any errors

### No review results showing?

- Ensure GitHub Copilot Chat is open
- Verify GitHub Copilot subscription is active
- Check Copilot Chat panel for messages

## 📚 Advanced Usage

### For Team Development

Disable auto-review in shared code reviews:

```json
{
  "autoReview.enabled": false
}
```

Then enable manually per session using the toggle command.

### Performance Optimization

For large repositories with frequent changes:

```json
{
  "autoReview.delay": 10000
}
```

This prevents multiple reviews from running simultaneously.

## 🤝 Contributing

We welcome contributions! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on:

- Reporting bugs
- Suggesting features
- Submitting pull requests
- Development setup

## 📖 Learn More

- [GitHub Repository](https://github.com/bhaumic/auto-copilot-review)
- [Issue Tracker](https://github.com/bhaumic/auto-copilot-review/issues)
- [Development Guide](DEVELOPMENT.md)
- [Security Policy](SECURITY.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)

## 📝 Changelog

See [CHANGELOG.md](CHANGELOG.md) for a detailed history of changes and releases.

## 📄 License

Licensed under the MIT License. See [LICENSE](LICENSE) for details.

Copyright © 2025 bhaumic. All rights reserved.

## 🙏 Support

If you find this extension helpful, consider:

- ⭐ Starring on [GitHub](https://github.com/bhaumic/auto-copilot-review)
- 📤 Sharing with your team
- 🐛 Reporting issues
- 💡 Suggesting improvements

## 🚦 Status

| Component | Status                                                                                                                                                                 |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Build     | [![Build Status](https://img.shields.io/github/actions/workflow/status/bhaumic/auto-copilot-review/build.yml)](https://github.com/bhaumic/auto-copilot-review/actions) |
| Version   | ![Version](https://img.shields.io/badge/version-1.0.0-blue)                                                                                                            |
| License   | ![License](https://img.shields.io/badge/license-MIT-green)                                                                                                             |

---

**Happy coding with Auto Copilot Review!** 🎉
