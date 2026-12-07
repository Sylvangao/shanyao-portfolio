import { chdir } from 'node:process';
import { spawnSync } from 'node:child_process';
import { pagesRunId } from './pages-run.mjs';

const website = 'https://sylvangao.github.io/shanyao-portfolio/';

function run(command, args, { capture = false, env = process.env } = {}) {
  const result = spawnSync(command, args, {
    stdio: capture ? 'pipe' : 'inherit',
    encoding: 'utf8',
    env,
  });
  if (result.error || result.status !== 0) {
    const detail = result.error?.message || result.stderr?.trim() || result.signal || result.status;
    throw new Error(`${command} ${args.join(' ')} failed (${detail}).`);
  }
  return result.stdout?.trim() ?? '';
}
chdir(run('git', ['rev-parse', '--show-toplevel'], { capture: true }));
if (run('git', ['branch', '--show-current'], { capture: true }) !== 'main') {
  throw new Error('Check out main before deploying GitHub Pages.');
}
// Keep source changes reviewable: deploy only an already committed source tree.
const dirty = run('git', ['status', '--porcelain', '--untracked-files=normal'], { capture: true });
if (dirty.split('\n').some((line) => line && !line.slice(3).startsWith('docs/'))) {
  throw new Error(
    'Commit source changes before deploying; this command commits generated docs/ only.',
  );
}
run('npm', ['run', 'check']);
run('npm', ['run', 'build']);
run('npm', ['run', 'check:bilingual'], { env: { ...process.env, PORTFOLIO_URL: '' } });
console.log('Local verification passed.');
run('npm', ['run', 'prepare:pages']);
run('git', ['add', '--', 'docs']);
if (run('git', ['diff', '--cached', '--name-only', '--', 'docs'], { capture: true })) {
  run('git', [
    '-c',
    'user.name=Codex',
    '-c',
    'user.email=codex@users.noreply.github.com',
    'commit',
    '--only',
    '-m',
    'Deploy static portfolio',
    '--',
    'docs',
  ]);
}
run('git', ['-c', 'http.version=HTTP/1.1', 'push', 'origin', 'main']);
const sha = run('git', ['rev-parse', 'HEAD'], { capture: true });
// Confirm the actual deployment for this commit, rather than the previous run.
console.log(`Waiting for GitHub Pages deployment of ${sha.slice(0, 7)}…`);
let runId;
for (let attempt = 0; attempt < 18; attempt++) {
  const runs = JSON.parse(
    run('gh', ['run', 'list', '--commit', sha, '--limit', '5', '--json', 'databaseId,name'], {
      capture: true,
    }),
  );
  runId = pagesRunId(runs);
  if (runId) break;
  await new Promise((resolve) => setTimeout(resolve, 5000));
}
if (!runId)
  throw new Error('Pushed successfully, but Pages has not started. Check GitHub Actions.');
run('gh', ['run', 'watch', String(runId), '--exit-status']);
console.log(`GitHub Pages deployed ${sha.slice(0, 7)}. Checking the public site…`);
run('npm', ['run', 'check:bilingual'], {
  env: { ...process.env, PORTFOLIO_URL: website },
});
console.log(`Published and verified: ${website}work/?lang=en`);
