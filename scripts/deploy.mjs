import { chdir } from 'node:process';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pagesRunId } from './pages-run.mjs';

const sourceRepo = 'shanyaogao/shanyao-portfolio';
const pagesRepo = 'shanyaogao/shanyaogao.github.io';
const website = 'https://shanyaogao.github.io/';
const legacyPath = '/shanyao-portfolio';
const legacyWebsite = new URL(legacyPath + '/', website).href;
const author = ['-c', 'user.name=Codex', '-c', 'user.email=codex@users.noreply.github.com'];

function run(command, args, { capture = false, env = process.env, cwd } = {}) {
  const result = spawnSync(command, args, {
    stdio: capture ? 'pipe' : 'inherit',
    encoding: 'utf8',
    env,
    cwd,
  });
  if (result.error || result.status !== 0) {
    const detail = result.error?.message || result.stderr?.trim() || result.signal || result.status;
    throw new Error(`${command} ${args.join(' ')} failed (${detail}).`);
  }
  return result.stdout?.trim() ?? '';
}

function stageDocs(cwd, message) {
  run('git', ['add', '--', 'docs'], { cwd });
  if (run('git', ['diff', '--cached', '--name-only', '--', 'docs'], { capture: true, cwd })) {
    run('git', [...author, 'commit', '--only', '-m', message, '--', 'docs'], { cwd });
  }
  return run('git', ['rev-parse', 'HEAD'], { capture: true, cwd });
}

async function checkDeployment(repo, sha) {
  console.log(`Waiting for GitHub Pages deployment of ${repo}@${sha.slice(0, 7)}…`);
  for (let attempt = 0; attempt < 24; attempt++) {
    const runs = JSON.parse(
      run(
        'gh',
        [
          'run',
          'list',
          '--repo',
          repo,
          '--commit',
          sha,
          '--limit',
          '8',
          '--json',
          'databaseId,name',
        ],
        {
          capture: true,
        },
      ),
    );
    const id = pagesRunId(runs);
    if (id) {
      run('gh', ['run', 'watch', String(id), '--repo', repo, '--exit-status']);
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 5000));
  }
  throw new Error(`Pushed successfully, but Pages has not started for ${repo}.`);
}

chdir(run('git', ['rev-parse', '--show-toplevel'], { capture: true }));
if (run('git', ['branch', '--show-current'], { capture: true }) !== 'main') {
  throw new Error('Check out main before deploying GitHub Pages.');
}
const dirty = run('git', ['status', '--porcelain', '--untracked-files=normal'], { capture: true });
if (dirty.split('\n').some((line) => line && !line.slice(3).startsWith('docs/'))) {
  throw new Error(
    'Commit source changes before deploying; this command commits generated docs/ only.',
  );
}
const rootSettings = JSON.parse(run('gh', ['api', `repos/${pagesRepo}`], { capture: true }));
if (
  rootSettings.full_name.toLowerCase() !== pagesRepo ||
  rootSettings.private ||
  rootSettings.default_branch !== 'main'
) {
  throw new Error('Unexpected public Pages destination.');
}
const rootEnv = { ...process.env, PORTFOLIO_BASE_PATH: '', PORTFOLIO_URL: '' };
const legacyEnv = { ...rootEnv, PORTFOLIO_BASE_PATH: legacyPath };
const mirror = mkdtempSync(join(tmpdir(), 'portfolio-publish-'));
try {
  run('npm', ['run', 'check'], { env: rootEnv });
  run('npm', ['run', 'build'], { env: rootEnv });
  run('npm', ['run', 'check:bilingual'], { env: rootEnv });
  run('git', [
    '-c',
    'http.version=HTTP/1.1',
    'clone',
    '--depth=1',
    '--branch',
    'main',
    `https://github.com/${pagesRepo}.git`,
    mirror,
  ]);
  const docs = join(mirror, 'docs');
  rmSync(docs, { recursive: true, force: true });
  cpSync('out', docs, { recursive: true });
  writeFileSync(join(docs, '.nojekyll'), '');
  const rootSha = stageDocs(mirror, 'Deploy static portfolio to the account homepage');

  run('npm', ['run', 'build'], { env: legacyEnv });
  run(
    'npm',
    [
      'run',
      'check:bilingual',
      '--',
      '--route',
      '/',
      '--route',
      'work',
      '--route',
      'resume',
      '--route',
      'projects/hearing-health',
    ],
    { env: legacyEnv },
  );
  run('npm', ['run', 'prepare:pages'], { env: legacyEnv });
  const legacySha = stageDocs(
    process.cwd(),
    'Deploy the compatible portfolio at the existing project URL',
  );

  run('git', ['-c', 'http.version=HTTP/1.1', 'push', 'origin', 'main'], { cwd: mirror });
  const pagesEndpoint = `repos/${pagesRepo}/pages`;
  const sourceArgs = ['-f', 'source[branch]=main', '-f', 'source[path]=/docs'];
  if (!rootSettings.has_pages) {
    run('gh', ['api', pagesEndpoint, '--method', 'POST', ...sourceArgs]);
  } else {
    const settings = JSON.parse(run('gh', ['api', pagesEndpoint], { capture: true }));
    if (settings.source?.branch !== 'main' || settings.source?.path !== '/docs') {
      run('gh', ['api', pagesEndpoint, '--method', 'PUT', ...sourceArgs]);
    }
  }
  run('git', [
    '-c',
    'http.version=HTTP/1.1',
    'push',
    `https://github.com/${sourceRepo}.git`,
    'main',
  ]);
  await Promise.all([checkDeployment(pagesRepo, rootSha), checkDeployment(sourceRepo, legacySha)]);
  run(
    'npm',
    ['run', 'check:bilingual', '--', '--route', '/', '--route', 'resume', '--route', 'studio'],
    {
      env: { ...rootEnv, PORTFOLIO_URL: website },
    },
  );
  run('npm', ['run', 'check:bilingual', '--', '--route', 'work'], {
    env: { ...legacyEnv, PORTFOLIO_URL: legacyWebsite },
  });
  console.log(`Published and verified: ${website}`);
} finally {
  rmSync(mirror, { recursive: true, force: true });
}
