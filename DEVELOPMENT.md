# Development Guide

## Prerequisites

- Node.js 18.x or higher
- npm or yarn
- VS Code 1.80.0 or higher
- Git

## Setup

```bash
# Clone the repository
git clone https://github.com/mic-360/auto-copilot-review.git
cd auto-copilot-review

# Install dependencies
npm install

# Build the project
npm run compile
```

## Development Workflow

### Build

```bash
# Compile TypeScript to JavaScript
npm run compile

# Watch for changes and automatically compile
npm run watch
```

### Lint

```bash
# Check code style and potential issues
npm run lint

# Fix fixable issues automatically
npm run lint -- --fix
```

### Testing

```bash
# Run tests
npm run pretest
```

### Running the Extension

1. Open the project in VS Code
2. Press `F5` to launch the extension in debug mode
3. The extension will run in a new VS Code window

### Debugging

- Use VS Code's debugger with breakpoints
- Output appears in the Debug Console
- Check the "Extension Host" tab for logs

## Project Structure

```
.
├── .github/workflows/       # GitHub Actions CI/CD
├── .vscode/                 # VS Code development settings
├── src/
│   ├── extension.ts         # Main extension code
│   └── test/
│       └── extension.test.ts # Tests
├── out/                     # Compiled JavaScript (generated)
├── package.json             # Project metadata and dependencies
├── tsconfig.json            # TypeScript configuration
├── .eslintrc.json          # ESLint configuration
└── README.md                # User documentation
```

## Making Changes

1. Create a new branch: `git checkout -b feature/your-feature`
2. Make your changes
3. Run `npm run lint` to check code style
4. Run `npm run compile` to build
5. Test in debug mode (F5)
6. Commit with a clear message
7. Push and create a pull request

## Committing

Follow conventional commits:

```
feat: add feature X
fix: resolve issue Y
docs: update README
refactor: improve code Z
```

## Publishing

### Local Testing

```bash
# Create a .vsix package
npx vsce package

# Install locally for testing
code --install-extension auto-copilot-review-*.vsix
```

### Publishing to Marketplace

```bash
# Login to the marketplace
npx vsce login <your-publisher-name>

# Publish
npx vsce publish [major|minor|patch]
```

## Troubleshooting

### Extension doesn't activate
- Check that VS Code version meets requirements (1.80.0+)
- Verify GitHub Copilot Chat is installed
- Check the Extension Host console for errors

### Compilation errors
- Run `npm install` to ensure dependencies are current
- Check tsconfig.json for TypeScript settings
- Review error messages in the Problems panel

### Test failures
- Ensure GitHub Copilot Chat extension is available
- Check that all dependencies are installed
- Review test output in the debug console

## Resources

- [VS Code Extension API](https://code.visualstudio.com/api)
- [VS Code API Documentation](https://code.visualstudio.com/api/references/vscode-api)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [GitHub Copilot Chat API](https://github.com/features/copilot)

## Getting Help

- Open an issue on GitHub
- Check existing issues for similar problems
- Review the VS Code extension development documentation
