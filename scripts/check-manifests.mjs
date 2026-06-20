import fs from 'node:fs/promises'
import path from 'node:path'

const manifestDir = new URL('../manifest/', import.meta.url)
const files = (await fs.readdir(manifestDir))
  .filter((file) => file.endsWith('.json'))
  .sort()

const failures = []

for (const file of files) {
  const filePath = new URL(file, manifestDir)
  try {
    const parsed = JSON.parse(await fs.readFile(filePath, 'utf8'))
    if (!parsed || typeof parsed !== 'object') {
      failures.push(`${file}: expected object`)
    }
    console.log(`ok - ${path.join('manifest', file)}`)
  } catch (error) {
    failures.push(`${file}: ${error.message}`)
  }
}

if (failures.length) {
  console.error(failures.join('\n'))
  process.exitCode = 1
}
