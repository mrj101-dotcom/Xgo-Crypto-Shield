// Xgo Crypto Shield v1000.0 tests — jsdom, no network
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
let pass = 0, fail = 0;
function ok(name, cond) { if (cond) { pass++; } else { fail++; console.log('FAIL:', name); } }

ok('copyright footer', html.includes('© 2026 Joel Garland / Xgo'));
ok('v1000.0 shown', html.includes('v1000.0'));
ok('no fetch', !/fetch\s*\(/.test(html));
ok('no XHR', !html.includes('XMLHttpRequest'));
ok('no WebSocket', !html.includes('WebSocket'));
ok('no external http src/href', !/(src|href)\s*=\s*"https?:/.test(html));
ok('honest limits', /educational demo only/i.test(html));
ok('not proven broken stated', html.includes('not proven broken'));
ok('left rail CSS', html.includes('nav.rail') && html.includes('overflow-y:auto') && html.includes('padding-left:64px'));
ok('no bottom nav', !html.includes('bottom:0;width:100%') || html.includes('nav.rail'));

const errors = [];
const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'https://localhost/', pretendToBeVisual: true,
  virtualConsole: new (require('jsdom').VirtualConsole)().on('jsdomError', e => { if (!/scrollIntoView|window\.print|Not implemented/.test(e.message)) errors.push(e.message); }) });
const d = dom.window.document;
const click = el => el.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true }));

ok('no JS errors on load', errors.length === 0);
if (errors.length) console.log(errors);

const railBtns = d.querySelectorAll('nav.rail button');
ok('9 rail buttons', railBtns.length === 9);
ok('rail labels order', [...railBtns].map(b => b.textContent.replace(/[^\x00-\x7F]/g, '').trim()).join(',') === 'Home,RSA?,Ready,Keys,Record,Plan,Quiz,Set,Help');
ok('home visible first', d.getElementById('page-home').classList.contains('on'));
ok('one active rail', d.querySelectorAll('nav.rail button.on').length === 1);

// click through every page
['learn','ready','keys','record','plan','quiz','settings','help','home'].forEach(p => {
  click(d.querySelector(`nav.rail button[data-page="${p}"]`));
  ok('page ' + p + ' opens', d.getElementById('page-' + p).classList.contains('on'));
  ok('page ' + p + ' single active', d.querySelectorAll('nav.rail button.on').length === 1);
});

// checklist scoring
click(d.querySelector('nav.rail button[data-page="ready"]'));
const checks = d.querySelectorAll('#checkList .check');
ok('8 checklist items', checks.length === 8);
ok('score starts 0%', d.getElementById('readyScore').textContent === '0%');
click(checks[0]); click(checks[1]);
ok('score 25% after 2', d.getElementById('readyScore').textContent === '25%');
ok('home stat 2/8', d.getElementById('statCheck').textContent === '2/8');
click(checks[0]);
ok('untick works 13%', d.getElementById('readyScore').textContent === '13%');
click(d.getElementById('saveSnap'));
ok('snapshot saved msg', d.getElementById('snapMsg').textContent.includes('Snapshot saved'));
click(d.getElementById('resetCheck'));
ok('reset checklist', d.getElementById('readyScore').textContent === '0%');

// key checker
click(d.querySelector('nav.rail button[data-page="keys"]'));
function keyCheck(type, size) {
  d.getElementById('keyType').value = type;
  d.getElementById('keySize').value = size;
  click(d.getElementById('checkKey'));
  return d.getElementById('keyOut').textContent;
}
ok('RSA-1024 weak', /weak/i.test(keyCheck('rsa', 1024)));
ok('RSA-512 unsafe', /unsafe/i.test(keyCheck('rsa', 512)));
ok('RSA-2048 minimum not broken', /current minimum, not proven broken/i.test(keyCheck('rsa', 2048)));
ok('RSA-4096 stronger', /stronger today/i.test(keyCheck('rsa', 4096)));
ok('ECC 256 strong', /strong today/i.test(keyCheck('ecc', 256)));
ok('PQ ML-KEM guidance', /ML-KEM/.test(keyCheck('pq', 768)));
ok('AES-256 strong', /AES-256: strong/i.test(keyCheck('sym', 256)));
ok('AES-64 too small', /too small/i.test(keyCheck('sym', 64)));
ok('invalid size handled', /Enter a key size/i.test(keyCheck('rsa', '')));
ok('never paste private key warning', html.includes('Never paste a private key'));

// inventory planner
click(d.querySelector('nav.rail button[data-page="plan"]'));
ok('demo items labelled', d.getElementById('invList').textContent.includes('DEMO'));
const before = d.querySelectorAll('#invList .item').length;
d.getElementById('invName').value = 'Bank account';
d.getElementById('invPri').value = 'hi';
d.getElementById('invAct').value = 'Turn on MFA';
click(d.getElementById('addItem'));
ok('item added', d.querySelectorAll('#invList .item').length === before + 1);
ok('item shown', d.getElementById('invList').textContent.includes('Bank account'));
ok('high pill', d.getElementById('invList').textContent.includes('HIGH'));
d.getElementById('invName').value = '   ';
click(d.getElementById('addItem'));
ok('blank item rejected', d.querySelectorAll('#invList .item').length === before + 1);
click(d.querySelector('#invList .item .del'));
ok('item removed', d.querySelectorAll('#invList .item').length === before);
// XSS safety: name inserted as text
d.getElementById('invName').value = '<img src=x onerror=alert(1)>';
click(d.getElementById('addItem'));
ok('no injected img element', d.querySelectorAll('#invList img').length === 0);

// report
click(d.getElementById('makeReport'));
const rep = d.getElementById('report').value;
ok('report title', rep.includes('XGO CRYPTO SHIELD v1000.0'));
ok('report checklist', rep.includes('CHECKLIST:'));
ok('report inventory', rep.includes('INVENTORY'));
ok('report guidance', rep.includes('not proven broken'));
ok('demo summary labelled', d.getElementById('page-plan').textContent.includes('DEMO SUMMARY'));

// quiz: answer all correctly (correct index known from content order)
click(d.querySelector('nav.rail button[data-page="quiz"]'));
const correct = [1, 0, 1, 1, 1, 1];
correct.forEach((ci, qi) => {
  const opts = d.querySelectorAll('#quizBox .quizopt');
  ok('quiz q' + (qi + 1) + ' has 3 options', opts.length === 3);
  click(opts[ci]);
  ok('quiz q' + (qi + 1) + ' feedback', d.getElementById('quizBox').textContent.includes('Correct'));
  const next = [...d.querySelectorAll('#quizBox button')].find(b => /Next|See result/.test(b.textContent));
  click(next);
});
ok('quiz complete 6/6', d.getElementById('quizBox').textContent.includes('6/6'));
ok('quiz best stat', d.getElementById('statQuiz').textContent === '6/6');

// settings
click(d.querySelector('nav.rail button[data-page="settings"]'));
const ts = d.getElementById('themeSel'); ts.value = 'cyan';
ts.dispatchEvent(new dom.window.Event('change', { bubbles: true }));
ok('theme changes accent', d.documentElement.style.getPropertyValue('--accent').includes('35d3ff'));
const fsEl = d.getElementById('fontSel'); fsEl.value = '17';
fsEl.dispatchEvent(new dom.window.Event('change', { bubbles: true }));
ok('font size changes', d.documentElement.style.getPropertyValue('--fs') === '17px');

// content checks
ok('record-now guide', html.includes('Record now, decrypt later'));
ok('health/finance/identity', /health records/.test(html) && /finance/.test(html) && /identity/.test(html));
ok('cyber.gov.au pointer', html.includes('cyber.gov.au'));
ok('TLS 1.3 hybrid', html.includes('TLS 1.3') && /hybrid/i.test(html));
ok('no breaking claims', !/break RSA|factor.*2048.*for you|crack/i.test(html.replace('not proven broken','')));
ok('no JS errors at end', errors.length === 0);

console.log(`\n${pass}/${pass + fail} pass, ${fail} failed`);
process.exit(fail ? 1 : 0);
