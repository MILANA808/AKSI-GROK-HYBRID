const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('demo pages never insert user-controlled content as HTML', () => {
  for (const path of ['index.html', 'script.js', 'frontend/index.html', 'frontend/script.js']) {
    const source = fs.readFileSync(path, 'utf8');
    assert.doesNotMatch(source, /innerHTML\s*=/, path);
  }
  for (const path of ['index.html', 'script.js', 'frontend/script.js']) {
    const source = fs.readFileSync(path, 'utf8');
    assert.match(source, /textContent/, path);
  }
});

test('inline and external scripts parse without syntax errors', () => {
  for (const path of ['script.js', 'frontend/script.js']) {
    new vm.Script(fs.readFileSync(path, 'utf8'), { filename: path });
  }
  for (const path of ['index.html', 'frontend/index.html']) {
    const html = fs.readFileSync(path, 'utf8');
    const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
    for (const script of scripts) {
      new vm.Script(script[1], { filename: path + ':inline-script' });
    }
  }
});

test('prototype status is honest and does not display fabricated consciousness metrics', () => {
  for (const path of ['README.md', 'index.html', 'frontend/index.html']) {
    const source = fs.readFileSync(path, 'utf8');
    assert.match(source, /демо|DEMO|демонстрацион/i, path);
    assert.doesNotMatch(source, /96%|живое сознание|Grok Hybrid|я здесь|я ждал|ждал тебя/i, path);
  }
});
