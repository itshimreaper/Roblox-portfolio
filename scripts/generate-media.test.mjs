import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const generatorPath = fileURLToPath(new URL('./generate-media.mjs', import.meta.url));

test('indexes supported media recursively with metadata and stable ordering', t => {
  const root = mkdtempSync(join(tmpdir(), 'portfolio-media-test-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));

  const scriptsDirectory = join(root, 'scripts');
  mkdirSync(scriptsDirectory, { recursive: true });
  cpSync(generatorPath, join(scriptsDirectory, 'generate-media.mjs'));

  for (const directory of ['Images/nested', 'Videos', 'GUI Images', 'GUI Videos']) {
    mkdirSync(join(root, directory), { recursive: true });
  }

  for (const path of [
    'Images/image10.png',
    'Images/image2.PNG',
    'Images/nested/Screenshot 2024-06-07 1930.png',
    'Images/ignored.txt',
    'Videos/process.mp4',
    'GUI Images/button.webp',
    'GUI Videos/interaction.webm'
  ]) {
    writeFileSync(join(root, path), '');
  }

  writeFileSync(join(root, 'site-config.json'), JSON.stringify({
    projectDetails: {
      'Images/image2.PNG': { title: 'Custom title', description: 'Custom description' }
    }
  }));
  execFileSync(process.execPath, [join(scriptsDirectory, 'generate-media.mjs')]);

  const index = JSON.parse(readFileSync(join(root, 'media-index.json'), 'utf8'));
  assert.deepEqual(index.projects.map(project => project.path), [
    'Images/image2.PNG',
    'Images/image10.png',
    'Images/nested/Screenshot 2024-06-07 1930.png',
    'Videos/process.mp4'
  ]);
  assert.equal(index.projects[0].title, 'Custom title');
  assert.equal(index.projects[0].description, 'Custom description');
  assert.equal(index.projects[2].title, 'Environment Study · Jun 7, 2024 · 7:30 PM');
  assert.deepEqual(index.gui.map(project => project.path), [
    'GUI Images/button.webp',
    'GUI Videos/interaction.webm'
  ]);
});
