import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { installFarsight } from '../scripts/install.mjs';

const installer = fileURLToPath(new URL('../scripts/install.mjs', import.meta.url));
const source = path.dirname(path.dirname(installer));

function sandbox(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'farsight-install-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  return root;
}

function installCli(script, root, args) {
  return spawnSync(process.execPath, [script, ...args], {
    cwd: root, encoding: 'utf8',
    env: { ...process.env, HOME: root, USERPROFILE: root },
  });
}

test('已有无关目录、其他插件及损坏清单均保留', (t) => {
  const target = sandbox(t);
  const readme = path.join(target, 'README.md');
  const manifest = path.join(target, 'plugin.json');
  fs.writeFileSync(readme, '保留');
  for (const existing of [null, '{"name":"other"}', '{']) {
    if (existing !== null) fs.writeFileSync(manifest, existing);
    assert.throws(() => installFarsight(target), /非空目标/);
    assert.equal(fs.readFileSync(readme, 'utf8'), '保留');
    if (existing !== null) assert.equal(fs.readFileSync(manifest, 'utf8'), existing);
    else assert.equal(fs.existsSync(manifest), false);
    assert.equal(fs.existsSync(path.join(target, 'rules')), false);
  }
});

test('通过合法根目录链接安装升级，替换插件文件保留其他硬链接和额外文件', (t) => {
  const root = sandbox(t);
  const actual = path.join(root, '我的 插件');
  const target = path.join(root, '入口');
  fs.mkdirSync(actual);
  try {
    fs.symlinkSync(actual, target, process.platform === 'win32' ? 'junction' : 'dir');
  } catch (err) {
    if (!['EPERM', 'EACCES', 'ENOTSUP', 'ENOSYS'].includes(err.code)) throw err;
    return t.skip('当前环境不支持目录链接');
  }
  assert.equal(installFarsight(target), target);
  const readme = path.join(actual, 'README.md');
  const backup = path.join(root, '旧版副本.md');
  fs.writeFileSync(readme, '旧版');
  fs.linkSync(readme, backup);
  fs.writeFileSync(path.join(actual, '我的笔记.md'), '保留');
  installFarsight(target);
  assert.deepEqual(fs.readFileSync(readme), fs.readFileSync(path.join(source, 'README.md')));
  assert.equal(fs.readFileSync(backup, 'utf8'), '旧版');
  assert.equal(fs.readFileSync(path.join(actual, '我的笔记.md'), 'utf8'), '保留');
});

test('预检子目录类型覆盖整个写入计划', (t) => {
  const root = sandbox(t);
  const target = path.join(root, '目标');
  const other = path.join(root, '其他规则');
  fs.mkdirSync(target);
  fs.mkdirSync(other);
  const marker = '{"name":"farsight","version":"old"}';
  fs.writeFileSync(path.join(target, 'plugin.json'), marker);
  fs.writeFileSync(path.join(target, 'README.md'), '旧版');
  fs.writeFileSync(path.join(other, 'AGENTS.md'), '保留');
  try {
    fs.symlinkSync(other, path.join(target, 'rules'), process.platform === 'win32' ? 'junction' : 'dir');
  } catch (err) {
    if (!['EPERM', 'EACCES', 'ENOTSUP', 'ENOSYS'].includes(err.code)) throw err;
    return t.skip('当前环境不支持目录链接');
  }
  assert.throws(() => installFarsight(target), /安装目标.*类型异常/);
  assert.equal(fs.readFileSync(path.join(target, 'plugin.json'), 'utf8'), marker);
  assert.equal(fs.readFileSync(path.join(target, 'README.md'), 'utf8'), '旧版');
  assert.equal(fs.readFileSync(path.join(other, 'AGENTS.md'), 'utf8'), '保留');
});

test('CLI 缺失源文件时保留目标，补全后可复制嵌套资源并支持默认安装', (t) => {
  const root = sandbox(t);
  const repo = path.join(root, '源码');
  const script = path.join(repo, 'scripts', 'install.mjs');
  const target = path.join(root, '.gemini', 'config', 'plugins', 'farsight');
  fs.mkdirSync(path.dirname(script), { recursive: true });
  fs.copyFileSync(installer, script);
  fs.writeFileSync(path.join(repo, 'plugin.json'), '{"name":"farsight"}');
  fs.writeFileSync(path.join(repo, 'README.md'), '示例');
  fs.mkdirSync(path.join(repo, 'rules'));
  fs.mkdirSync(path.join(repo, 'assets', 'nested'), { recursive: true });
  fs.writeFileSync(path.join(repo, 'assets', 'nested', 'note.txt'), '资源');
  const incomplete = installCli(script, root, []);
  assert.notEqual(incomplete.status, 0);
  assert.match(incomplete.stderr, /插件源文件/);
  assert.equal(fs.existsSync(target), false);
  fs.writeFileSync(path.join(repo, 'rules', 'AGENTS.md'), '示例规则');
  const missingArg = installCli(script, root, ['--target']);
  assert.notEqual(missingArg.status, 0);
  assert.equal(fs.existsSync(target), false);
  const installed = installCli(script, root, []);
  assert.equal(installed.status, 0, installed.stderr);
  assert.equal(fs.readFileSync(path.join(target, 'assets', 'nested', 'note.txt'), 'utf8'), '资源');
});

test('CLI 两种 --target 写法均保留路径里的空格和等号，只写指定目录', (t) => {
  const root = sandbox(t);
  for (const [dir, args] of [
    ['插件 A=1', ['--target', '插件 A=1']],
    ['插件 B=2', ['--target=插件 B=2']],
  ]) {
    const result = installCli(installer, root, args);
    assert.equal(result.status, 0, result.stderr);
    const rules = path.join('rules', 'AGENTS.md');
    assert.deepEqual(fs.readFileSync(path.join(root, dir, rules)), fs.readFileSync(path.join(source, rules)));
  }
  assert.deepEqual(fs.readdirSync(root).sort(), ['插件 A=1', '插件 B=2']);
});

test('CLI 空值、重复目标和未知参数均在写入指定目录或默认目录前拒绝', (t) => {
  const root = sandbox(t);
  const fallback = path.join(root, '.gemini', 'config', 'plugins', 'farsight');
  const marker = '{"name":"farsight","version":"old"}';
  fs.mkdirSync(fallback, { recursive: true });
  fs.writeFileSync(path.join(fallback, 'plugin.json'), marker);
  for (const args of [
    ['--target', ''], ['--target='], ['--target', '  '], ['--target=  '],
    ['--target', '--unknown'], ['--target', '-x'],
    ['--target', 'A', '--target', 'B'], ['--target=A', '--target=B'],
    ['--target', 'A', '--target=B'], ['--target=A', '--target', 'B'],
    ['--target-root', 'A'], ['A'], ['--unknown', '--target=A'],
    ['--target', 'A', '--unknown'], ['--target=A', 'B'],
  ]) {
    const result = installCli(installer, root, args);
    assert.equal(result.status, 1, JSON.stringify(args));
    assert.match(result.stderr, /--target/);
    assert.deepEqual(fs.readdirSync(root), ['.gemini']);
    assert.deepEqual(fs.readdirSync(fallback), ['plugin.json']);
    assert.equal(fs.readFileSync(path.join(fallback, 'plugin.json'), 'utf8'), marker);
  }
});

test('首次安装中断后保留有效清单，可重试完成', (t) => {
  const root = sandbox(t);
  const target = path.join(root, '插件');
  const readme = path.join(target, 'README.md');
  const rename = fs.renameSync;
  const mock = t.mock.method(fs, 'renameSync', (from, to) => {
    if (to === readme) throw new Error('模拟临时写入失败');
    return rename(from, to);
  });
  assert.throws(() => installFarsight(target), /临时写入失败/);
  mock.mock.restore();
  assert.deepEqual(fs.readdirSync(target), ['plugin.json']);
  assert.equal(installFarsight(target), target);
  assert.equal(fs.existsSync(path.join(target, 'rules', 'AGENTS.md')), true);
});

for (const mode of ['node', 'agy-cmd', 'missing']) {
  test(`Windows install.bat 单文件入口原样保留特殊路径参数与退出码 (${mode})`, { skip: process.platform !== 'win32' }, (t) => {
    const tmp = fs.realpathSync(os.tmpdir());
    const root = fs.mkdtempSync(path.join(tmp, 'fs-bat-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const plugin = path.join(root, '中文 安装包 ! %TEST_WORD% & (本机)');
    const profile = path.join(root, '个人目录 & ! %TEST_WORD%');
    const appData = path.join(profile, 'AppData', 'Roaming');
    const bin = path.join(appData, 'Antigravity', 'bin');
    const scriptDir = path.join(plugin, 'scripts');
    fs.mkdirSync(scriptDir, { recursive: true });
    fs.mkdirSync(bin, { recursive: true });
    fs.copyFileSync(path.join(source, 'install.bat'), path.join(plugin, 'install.bat'));
    fs.writeFileSync(
      path.join(scriptDir, 'install.mjs'),
      "import fs from 'node:fs';\nfs.writeFileSync(process.env.TEST_RECORD, JSON.stringify({ args: process.argv.slice(2), cwd: process.cwd() }));\nprocess.exitCode = Number(process.env.TEST_STATUS);\n"
    );
    if (mode === 'agy-cmd') {
      fs.writeFileSync(path.join(bin, 'agy-node.cmd'), '@echo off\r\n"%TEST_NODE%" %*\r\nexit /b %errorlevel%\r\n');
    }
    const sys = process.env.SystemRoot;
    const shell = path.join(sys, 'System32', 'cmd.exe');
    const runtimeDir = mode === 'node' ? path.dirname(process.execPath) : root;
    const status = mode === 'agy-cmd' ? 7 : 0;
    const env = {
      SystemRoot: sys, ComSpec: shell, Path: runtimeDir + ';' + path.dirname(shell), PATHEXT: '.COM;.EXE;.BAT;.CMD',
      USERPROFILE: profile, HOME: profile, APPDATA: appData, LOCALAPPDATA: profile, TEMP: root, TMP: root,
      TEST_NODE: process.execPath, TEST_RECORD: path.join(root, 'argv.json'), TEST_STATUS: String(status),
      TEST_BATCH: path.join(plugin, 'install.bat'), TEST_WORD: 'ordinary',
      TEST_TARGET: '相对位置\\中文 & (甲) ! %TEST_WORD%\\',
    };
    const cli = mode === 'missing' ? '"%TEST_BATCH%" --no-pause' : '"%TEST_BATCH%" --target "%TEST_TARGET%" --no-pause';
    const child = spawnSync(shell, ['/d', '/v:off', '/s', '/c', '"' + cli + '"'], {
      cwd: root, env, encoding: 'utf8', windowsHide: true, windowsVerbatimArguments: true, timeout: 10000,
    });
    assert.ifError(child.error);
    const out = child.stdout + child.stderr;
    if (mode === 'missing') {
      assert.equal(child.status, 1, out);
      assert.match(out, /未检测到/);
      assert.equal(fs.existsSync(env.TEST_RECORD), false);
      return;
    }
    assert.equal(child.status, status, out);
    const logged = JSON.parse(fs.readFileSync(env.TEST_RECORD, 'utf8'));
    assert.deepEqual(logged.args, ['--target', env.TEST_TARGET]);
    assert.equal(logged.cwd, root);
  });
}

test('常驻规则 rules/AGENTS.md 守住字数预算上限且保留全部 5 条核心条款', () => {
  const raw = fs.readFileSync(path.join(source, 'rules', 'AGENTS.md'), 'utf8');
  const normalized = raw.replace(/\r\n/g, '\n');
  assert.ok(normalized.length <= 550, `常驻规则字符数 ${normalized.length} 超过预算上限 550`);
  assert.match(normalized, /触发边界/);
  for (const n of ['1.', '2.', '3.', '4.', '5.']) {
    assert.ok(normalized.includes(`**${n} `), `缺少第 ${n} 条核心规则`);
  }
});
