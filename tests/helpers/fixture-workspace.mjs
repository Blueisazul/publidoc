import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execSync } from 'node:child_process';

export const ROOT_DIR = process.cwd();
export const FIXTURES_DIR = path.join(ROOT_DIR, 'tests', 'fixtures');

const activeWorkspaces = new Set();

process.on('exit', () => {
  for (const ws of activeWorkspaces) {
    try {
      fs.rmSync(ws, { recursive: true, force: true });
    } catch {
      // ignore cleanup errors on exit
    }
  }
});

/**
 * Creates a completely isolated Astro workspace in os.tmpdir().
 * Never touches src/content/ in the real repository.
 */
export function createIsolatedWorkspace({
  prefix = 'publidoc-test-',
  copyDefaultFixtures = false,
  categories = {},
  docs = {},
} = {}) {
  const workspace = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  activeWorkspaces.add(workspace);

  fs.cpSync(path.join(ROOT_DIR, 'src', 'pages'), path.join(workspace, 'src', 'pages'), { recursive: true });
  fs.cpSync(path.join(ROOT_DIR, 'src', 'styles'), path.join(workspace, 'src', 'styles'), { recursive: true });
  if (fs.existsSync(path.join(ROOT_DIR, 'src', 'components'))) {
    fs.cpSync(path.join(ROOT_DIR, 'src', 'components'), path.join(workspace, 'src', 'components'), { recursive: true });
  }
  fs.mkdirSync(path.join(workspace, 'src', 'content', 'docs'), { recursive: true });
  fs.mkdirSync(path.join(workspace, 'src', 'content', 'categories'), { recursive: true });
  fs.copyFileSync(
    path.join(ROOT_DIR, 'src', 'content.config.ts'),
    path.join(workspace, 'src', 'content.config.ts')
  );

  if (copyDefaultFixtures) {
    fs.cpSync(
      path.join(FIXTURES_DIR, 'categories'),
      path.join(workspace, 'src', 'content', 'categories'),
      { recursive: true }
    );
    fs.cpSync(
      path.join(FIXTURES_DIR, 'docs'),
      path.join(workspace, 'src', 'content', 'docs'),
      { recursive: true }
    );
  }

  for (const [slug, content] of Object.entries(categories)) {
    const fileName = slug.endsWith('.md') ? slug : `${slug}.md`;
    fs.writeFileSync(path.join(workspace, 'src', 'content', 'categories', fileName), content, 'utf-8');
  }

  for (const [id, content] of Object.entries(docs)) {
    const fileName = id.endsWith('.md') ? id : `${id}.md`;
    fs.writeFileSync(path.join(workspace, 'src', 'content', 'docs', fileName), content, 'utf-8');
  }

  fs.cpSync(path.join(ROOT_DIR, 'public'), path.join(workspace, 'public'), { recursive: true });
  fs.copyFileSync(path.join(ROOT_DIR, 'astro.config.mjs'), path.join(workspace, 'astro.config.mjs'));
  fs.copyFileSync(path.join(ROOT_DIR, 'tsconfig.json'), path.join(workspace, 'tsconfig.json'));
  fs.copyFileSync(path.join(ROOT_DIR, 'package.json'), path.join(workspace, 'package.json'));
  fs.symlinkSync(
    path.join(ROOT_DIR, 'node_modules'),
    path.join(workspace, 'node_modules'),
    process.platform === 'win32' ? 'junction' : 'dir'
  );

  return workspace;
}

export function buildWorkspace(
  workspace,
  { siteUrl = 'https://fixture.example', basePath = '/', useDefaults = false } = {}
) {
  const env = { ...process.env };
  if (useDefaults) {
    delete env.SITE_URL;
    delete env.BASE_PATH;
  } else {
    env.SITE_URL = siteUrl;
    env.BASE_PATH = basePath;
  }

  execSync('npm run build', {
    cwd: workspace,
    stdio: 'pipe',
    env,
  });
  return path.join(workspace, 'dist');
}

export function cleanupWorkspace(workspace) {
  if (!workspace) return;
  try {
    fs.rmSync(workspace, { recursive: true, force: true });
  } finally {
    activeWorkspaces.delete(workspace);
  }
}
