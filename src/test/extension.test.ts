import * as assert from 'assert';
import * as vscode from 'vscode';

suite('Extension Test Suite', () => {
  vscode.window.showInformationMessage('Start all tests.');

  test('Extension should be present', () => {
    assert.ok(vscode.extensions.getExtension('bhaumic.auto-copilot-review'));
  });

  test('Extension should activate', async () => {
    const ext = vscode.extensions.getExtension('bhaumic.auto-copilot-review');
    if (ext) {
      await ext.activate();
      assert.ok(ext.isActive);
    }
  });

  test('Toggle command should be registered', async () => {
    const commands = await vscode.commands.getCommands();
    assert.ok(commands.includes('autoReview.toggle'));
  });

  test('Configuration should have autoReview settings', () => {
    const config = vscode.workspace.getConfiguration('autoReview');
    assert.strictEqual(typeof config.get('enabled'), 'boolean');
    assert.strictEqual(typeof config.get('delay'), 'number');
  });
});
