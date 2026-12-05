/**
 * The settings form does not require the four credentials (a secretsFile or WYZE_* variable can supply them), so the plugin
 * checks them itself, after they are merged, and says which one is missing.
 */
const test = require('node:test')
const assert = require('node:assert')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')

require('../src/types').update({ hap: { Service: {}, Characteristic: { On: 'On' }, uuid: {}, Categories: {} }, platformAccessory: class {}, user: { persistPath: () => os.tmpdir() }, registerPlatform: () => {} })
const WyzeSmartHome = require('../src/WyzeSmartHome')

const full = { platform: 'WyzeSmartHome', name: 'Wyze', username: 'a@b.c', password: 'pw', keyId: 'kid', apiKey: 'key' }

// The platform wraps the logger it is given, so read what it prints instead.
function make (config) {
  const storage = fs.mkdtempSync(path.join(os.tmpdir(), 'wyze-creds-'))
  const lines = []
  const log = (m) => lines.push(['log', m])
  for (const level of ['debug', 'info', 'warn', 'warning', 'error']) log[level] = (m) => lines.push([level, m])
  const api = { on: () => {}, unregisterPlatformAccessories: () => {}, hap: {}, user: { storagePath: () => storage } }
  const write = process.stdout.write
  let printed = ''
  process.stdout.write = (chunk) => { printed += String(chunk); return true }
  let platform
  try { platform = new WyzeSmartHome(log, config, api) } finally { process.stdout.write = write }
  // eslint-disable-next-line no-control-regex
  for (const l of printed.replace(/\x1b\[[0-9;]*m/g, '').split('\n')) if (l.trim()) lines.push([/\[ERROR\]/.test(l) ? 'error' : 'log', l])
  return { platform, lines }
}

const fatalLines = (lines) => lines.filter(([l, m]) => l === 'error' && /FATAL/.test(m)).map(([, m]) => m)

test('the settings form does not require the credentials', () => {
  const schema = require('../config.schema.json')
  assert.strictEqual(schema.schema.properties.auth.required, undefined)
})

test('each missing credential is named, and the platform stays inert', () => {
  for (const key of ['username', 'password', 'keyId', 'apiKey']) {
    const { platform, lines } = make({ ...full, [key]: '' })
    const fatal = fatalLines(lines)
    assert.strictEqual(fatal.length, 1, key)
    assert.match(fatal[0], new RegExp(`missing ${key}\\b`), key)
    assert.match(fatal[0], /secretsFile/)
    assert.strictEqual(platform.disabled, true, key)
    assert.strictEqual(platform.client, undefined, `${key}: no client is built`)
  }
})

test('a blank or non-text value counts as missing, and several are listed together', () => {
  const { lines } = make({ ...full, password: '   ', apiKey: 12345 })
  assert.match(fatalLines(lines)[0], /missing password, apiKey/)
})

test('a full config starts', () => {
  const { platform, lines } = make(full)
  assert.deepStrictEqual(fatalLines(lines), [])
  assert.notStrictEqual(platform.disabled, true)
})

test('credentials from a secretsFile are enough, with none in the config', () => {
  // wyze-api only reads a secretsFile by a relative path (an absolute one is refused), so run from its folder.
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wyze-secrets-'))
  fs.writeFileSync(path.join(dir, 'secrets.json'), JSON.stringify({ username: 'a@b.c', password: 'pw', keyId: 'kid', apiKey: 'key' }), { mode: 0o600 })
  const cwd = process.cwd()
  process.chdir(dir)
  try {
    const { platform, lines } = make({ platform: 'WyzeSmartHome', name: 'Wyze', secretsFile: 'secrets.json' })
    assert.deepStrictEqual(fatalLines(lines), [])
    assert.notStrictEqual(platform.disabled, true)
  } finally {
    process.chdir(cwd)
  }
})
