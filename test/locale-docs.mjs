import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const languages = ['zh', 'en', 'ja', 'es', 'fr', 'de', 'ru', 'pt']
const guideFor = (language) => (language === 'en' ? 'docs/GUIDE.md' : `docs/GUIDE.${language}.md`)

const guides = new Map()
for (const language of languages) {
  const localeFile = path.join(root, 'locale', `${language}.json`)
  assert.ok(fs.existsSync(localeFile), `missing locale/${language}.json`)
  const locale = JSON.parse(fs.readFileSync(localeFile, 'utf8'))
  assert.ok(locale.meta?.title?.trim(), `${language} locale needs meta.title`)
  assert.ok(locale.meta?.description?.trim(), `${language} locale needs meta.description`)
  assert.equal(locale.meta.detail, guideFor(language), `${language} must open its own guide`)

  const detailFile = path.join(root, locale.meta.detail)
  assert.ok(fs.existsSync(detailFile), `missing ${locale.meta.detail}`)
  const guide = fs.readFileSync(detailFile, 'utf8')
  assert.ok(guide.includes(pkg.name), `${locale.meta.detail} must name the package`)
  assert.ok(guide.includes(`${pkg.name}@${pkg.version}`), `${locale.meta.detail} must show the current version`)
  assert.ok(guide.includes('## '), `${locale.meta.detail} must have sections`)
  guides.set(language, guide)
}

assert.equal(new Set(guides.values()).size, languages.length, 'each language must have its own guide')
console.log(`PASS: ${languages.length} localized plugin guides resolve from locale meta.detail`)
