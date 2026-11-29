import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/**
 * 解析可选 --target 参数。
 * @param {string[]} argv
 */
function parseTarget(argv) {
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--target' && argv[i + 1]) {
      return path.resolve(argv[i + 1]);
    }
  }
  return path.join(os.homedir(), '.gemini', 'config', 'plugins', 'farsight');
}

function copyFileEnsure(src, dst) {
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}

function copyDirRecursive(srcDir, dstDir) {
  fs.mkdirSync(dstDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const dstPath = path.join(dstDir, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, dstPath);
    } else {
      copyFileEnsure(srcPath, dstPath);
    }
  }
}

/**
 * 安装 farsight 插件到全局插件目录。
 * @param {string} [targetDir]
 */
export function installFarsight(targetDir = parseTarget(process.argv.slice(2))) {
  copyFileEnsure(path.join(REPO_ROOT, 'plugin.json'), path.join(targetDir, 'plugin.json'));
  copyFileEnsure(path.join(REPO_ROOT, 'README.md'), path.join(targetDir, 'README.md'));
  copyFileEnsure(path.join(REPO_ROOT, 'rules', 'AGENTS.md'), path.join(targetDir, 'rules', 'AGENTS.md'));
  if (fs.existsSync(path.join(REPO_ROOT, 'assets'))) {
    copyDirRecursive(path.join(REPO_ROOT, 'assets'), path.join(targetDir, 'assets'));
  }
  return targetDir;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const installed = installFarsight();
  console.log(`已安装 farsight（哈基的远视主义）插件到: ${installed}`);
}
