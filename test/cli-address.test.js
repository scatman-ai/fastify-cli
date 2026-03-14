'use strict'

const { test } = require('node:test')
const { execSync } = require('node:child_process')

// Test to ensure --address flag binds to the specified address

test('start with --address flag', async t => {
  const output = execSync('node cli.js start --address 127.0.0.1', { encoding: 'utf-8' })
  t.assert(output.includes('at address 127.0.0.1'))
})
