// Kaynak araclari (tasarim-md, belge-oku, dokuman) ve istem notu. Ag yok.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { kaynakNotu } = require('./istem.js');
const T = require('./tasarim-md.js');
const B = require('./belge-oku.js');
const D = require('./dokuman.js');

test('istem notu: komut calistiran ajana dort kaynak, metin ajanina yalniz yazim kurali', () => {
  const tam = kaynakNotu({ kok: 'C:\\oda\\kaynaklar' });
  for (const s of ['humanizer', 'SKILL.md', 'tasarim-md.js', 'belge-oku.js', 'dokuman.js']) assert.ok(tam.includes(s), s);
  assert.ok(tam.includes('C:\\oda\\kaynaklar'));
  const metin = kaynakNotu({ metinSadece: true });
  assert.ok(metin.includes('humanizer'));
  assert.ok(!metin.includes('tasarim-md.js') && !metin.includes('dokuman.js'));
});

test('istem notundaki dosyalar gercekten var', () => {
  for (const f of ['humanizer/SKILL.md', 'humanizer/LICENSE', 'tasarim-md.js', 'belge-oku.js', 'dokuman.js']) {
    assert.ok(fs.existsSync(path.join(__dirname, f)), f);
  }
  assert.match(fs.readFileSync(path.join(__dirname, 'humanizer', 'LICENSE'), 'utf8'), /MIT License/);
});

test('tasarim-md: eslesme', () => {
  const liste = ['linear.app', 'mistral.ai', 'nike', 'nintendo-2001', 'stripe'];
  assert.equal(T.eslestir('Linear', liste).ad, 'linear.app');
  assert.equal(T.eslestir('Mistral AI', liste).ad, 'mistral.ai');
  assert.equal(T.eslestir('ni', liste).ad, null);
});

test('belge-oku: motor sirasi ve motor yok durumu', () => {
  const yok = () => ({ error: Object.assign(new Error('yok'), { code: 'ENOENT' }) });
  assert.equal(B.calistir('x.pdf', yok).motorYok, true);
  assert.equal(B.calistir('x.pdf', (k) => (k === 'uvx' ? { status: 0, stdout: 'md' } : yok())).motor, 'uvx');
  assert.equal(B.desteklenir('a.docx'), 'donustur');
});

test('dokuman: adresler ve en iyi aday', () => {
  assert.equal(new URL(D.baglamUrl('/a/b', 'q', 500)).searchParams.get('tokens'), '500');
  assert.equal(D.enIyi([{ id: '/x/y', title: 'Y', trustScore: 1 }, { id: '/vercel/next.js', title: 'Next.js', trustScore: 9 }], 'next.js').id, '/vercel/next.js');
});
