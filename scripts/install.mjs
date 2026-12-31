import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** 仅无参数时使用默认安装目录。 */
function parseTarget(argv) {
  if (!argv.length) return path.join(os.homedir(), '.gemini', 'config', 'plugins', 'farsight');
  let value;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg !== '--target' && !arg.startsWith('--target=')) {
      throw new Error('未知安装参数，仅支持 --target <目录> 或 --target=<目录>。');
    }
    if (value !== undefined) throw new Error('--target 不能重复指定。');
    value = arg === '--target' ? argv[++i] : arg.slice('--target='.length);
    if (!value?.trim() || value.startsWith('-')) throw new Error('--target 缺少安装路径。');
  }
  return resolveInstallPath(value);
}

function resolveInstallPath(dir) {
  if (typeof dir !== 'string' || !dir.trim()) throw new Error('安装路径不能为空。');
  if (process.platform === 'win32' &&
      (/^\\\\[?.]\\/.test(path.normalize(dir)) || /^[A-Za-z]:(?![\\/])/.test(dir))) {
    throw new Error('安装目录不能使用 Windows 设备路径或盘符相对路径。');
  }
  return path.resolve(dir);
}

// 允许安装根本身使用 Junction，也校验通过已有父目录到达的新目标。
function physicalPath(dir) {
  if (fs.lstatSync(dir, { throwIfNoEntry: false })) return fs.realpathSync.native(dir);
  const parent = path.dirname(dir);
  if (parent === dir) throw new Error('安装目录的根路径不存在。');
  return path.join(physicalPath(parent), path.basename(dir));
}

function contains(parent, candidate) {
  const rel = path.relative(parent, candidate);
  return !rel || (rel !== '..' && !rel.startsWith('..' + path.sep) && !path.isAbsolute(rel));
}

function assertManifest(file, message) {
  try {
    if (JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''))?.name === 'farsight') return;
  } catch {
    // 不把清单正文带入安装诊断。
  }
  throw new Error(message);
}

/** 安装 farsight 插件到全局插件目录。 */
export function installFarsight(targetDir = parseTarget(process.argv.slice(2))) {
  const source = fs.realpathSync.native(REPO_ROOT);
  const target = physicalPath(resolveInstallPath(targetDir));
  if (contains(source, target) || contains(target, source) || target === path.parse(target).root) {
    throw new Error('请指定独立于源码的插件安装目录。');
  }
  const rootStat = fs.statSync(target, { throwIfNoEntry: false });
  if (rootStat && !rootStat.isDirectory()) throw new Error('安装目标不是目录。');

  const plan = [];
  // 父目录先入列并校验，通过后才检查子项。源码和既有目标均须符合安装布局。
  function check(relative, directory) {
    const src = path.join(source, relative);
    const dst = path.join(target, relative);
    const sourceStat = fs.lstatSync(src, { throwIfNoEntry: false });
    if (!(directory ? sourceStat?.isDirectory() : sourceStat?.isFile())) {
      throw new Error(`插件源文件或目录缺失、类型异常：${relative}`);
    }
    fs.accessSync(src, fs.constants.R_OK);
    const destStat = fs.lstatSync(dst, { throwIfNoEntry: false });
    if (destStat && !(directory ? destStat.isDirectory() : destStat.isFile())) {
      throw new Error(`安装目标内文件或目录类型异常：${relative}`);
    }
    plan.push({ src, dst, directory });
  }
  check('plugin.json', false);
  assertManifest(plan[0].src, '源清单无效，已停止安装。');
  if (rootStat && fs.readdirSync(target).length) {
    assertManifest(plan[0].dst, '非空目标缺少有效的 farsight 清单，已保留原目录。');
  }
  check('README.md', false);
  check('rules', true);
  check(path.join('rules', 'AGENTS.md'), false);

  function collectAssets(relative) {
    check(relative, true);
    for (const entry of fs.readdirSync(path.join(source, relative), { withFileTypes: true })) {
      const child = path.join(relative, entry.name);
      if (entry.isDirectory()) collectAssets(child);
      else check(child, false);
    }
  }
  if (fs.lstatSync(path.join(source, 'assets'), { throwIfNoEntry: false })) collectAssets('assets');

  fs.mkdirSync(target, { recursive: true });
  for (const { src, dst, directory } of plan) {
    if (directory) {
      fs.mkdirSync(dst, { recursive: true });
      continue;
    }
    // 先完成单文件拷贝再替换目录项，保留旧文件的其他硬链接。
    const temp = path.join(path.dirname(dst), '.farsight-' + randomUUID() + '.tmp');
    fs.copyFileSync(src, temp, fs.constants.COPYFILE_EXCL);
    try {
      fs.renameSync(temp, dst);
    } finally {
      try {
        fs.rmSync(temp, { force: true });
      } catch {
        // 清理临时文件失败不影响已重命名结果或主异常
      }
    }
  }
  return targetDir;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  try {
    const installed = installFarsight();
    console.log(`已安装 farsight（哈基的远视主义）插件到: ${installed}`);
  } catch (err) {
    console.error(`farsight 安装失败：${err.message}`);
    process.exitCode = 1;
  }
}
