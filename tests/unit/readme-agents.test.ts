// The README leads with agents: the promise first, a stars badge, a plain star line, one-line installs, and a
// "For agents" table that names only real exports of slateboxjs/operations.
import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import * as operations from '../../src/operations'

const readme = readFileSync(resolve(__dirname, '../../README.md'), 'utf8')
const section = (heading: string) => {
  const start = readme.indexOf('\n' + heading + '\n')
  expect(start, heading).toBeGreaterThan(-1)
  const end = readme.indexOf('\n## ', start + heading.length + 1)
  return readme.slice(start, end < 0 ? undefined : end)
}

describe('README for agents', () => {
  it('leads with the agent promise and a stars badge', () => {
    const top = readme.split('\n').slice(0, 4).join('\n')
    expect(top).toContain('**Give your agent a canvas people can edit.**')
    expect(top).toContain('github.com/Slatebox/slatebox)')
    const badge = readme.indexOf('[![GitHub stars](https://img.shields.io/github/stars/Slatebox/slateboxjs')
    expect(badge).toBeGreaterThan(-1)
    expect(badge).toBeLessThan(readme.indexOf('## '))
  })

  it('asks for a star in one plain line before the first section', () => {
    const at = readme.indexOf('please [star this repo](https://github.com/Slatebox/slateboxjs)')
    expect(at).toBeGreaterThan(-1)
    expect(at).toBeLessThan(readme.indexOf('\n## '))
  })

  it('gives one-line installs for the engine, an agent and self-host', () => {
    const install = section('## Install')
    expect(install).toContain('`npm install slateboxjs`')
    expect(install).toContain('`https://app.slatebox.com/mcp`')
    expect(install).toContain('`npx slatebox install`')
  })

  it('names only real exports of slateboxjs/operations in the For agents table', () => {
    const rows = section('## For agents: slate operations').split('\n').filter((line) => /^\| `/.test(line))
    expect(rows.length).toBeGreaterThanOrEqual(4)
    for (const row of rows) {
      const name = row.match(/^\| `([A-Za-z_]+)` \| \S/)?.[1]
      expect(name, row).toBeTruthy()
      expect(operations, name).toHaveProperty(name as string)
    }
  })
})
