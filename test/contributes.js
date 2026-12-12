// Ensures every schema is wired up in package.json.
const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..')
const pkg = require(path.join(root, 'package.json'))
const validations = pkg.contributes.jsonValidation.map(v => v.url)
const associations = Object.keys(pkg.contributes.configurationDefaults['files.associations'])
const errors = []

for (const file of fs.readdirSync(path.join(root, 'schemas'))) {
  if (!file.endsWith('.schema.json')) continue
  const name = file.replace('.schema.json', '')
  if (!validations.includes(`./schemas/${file}`)) {
    errors.push(`${file} is missing from jsonValidation`)
  }
  const json = name === 'TileSetConfig' ? 'TileSets/*.json' : `${name}.json`
  if (!associations.some(a => a.startsWith("**/jsons/") && a.endsWith(`/${json}`))) {
    errors.push(`${json} is missing from files.associations`)
  }
}

for (const url of validations) {
  if (!fs.existsSync(path.join(root, url))) {
    errors.push(`${url} in jsonValidation does not exist`)
  }
}

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log('package.json covers every schema')
