# Change Log

All notable changes to the "Auto Copilot Review" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [1.0.0] - 2025-12-01

### Added

- Initial release of Auto Copilot Review
- Automatic triggering of GitHub Copilot code review when files are staged
- Configurable delay setting (`autoReview.delay`) to debounce rapid staging operations
- Toggle command (`autoReview.toggle`) to enable/disable automatic reviews
- Configuration option (`autoReview.enabled`) to control feature state
- Support for multiple Git repositories in workspace
- Integration with GitHub Copilot Chat extension

### Technical

- Built with TypeScript
- Requires VS Code 1.80.0 or higher
- Depends on GitHub Copilot Chat extension
