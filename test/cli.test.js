'use strict'

const { test } = require('node:test')
const { execSync } = require('node:child_process')
const { mkdirSync, readFileSync } = require('node:fs')
const fs = require('node:fs')
const path = require('node:path')
const rimraf = require('rimraf')

test('generate', async () => {
  const workdir = path.join(__dirname, 'workdir')
  const target = path.join(workdir, 'cli.test')

  rimraf.sync(workdir)
  mkdirSync(workdir, { recursive: true })

  execSync(`node cli.js generate ${target}`)
})

test('generate creates expected project structure', async (t) => {
  const workdir = path.join(__dirname, 'workdir')
  const target = path.join(workdir, 'generate-structure-test')

  rimraf.sync(target)
  mkdirSync(workdir, { recursive: true })

  try {
    execSync(`node cli.js generate ${target}`)

    // Verify app.js exists and has basic fastify structure
    const appPath = path.join(target, 'app.js')
    t.assert.ok(fs.existsSync(appPath), 'app.js should exist')
    
    const appContent = readFileSync(appPath, 'utf-8')
    t.assert.ok(appContent.includes('fastify'), 'app.js should contain fastify reference')
    t.assert.ok(appContent.includes('module.exports'), 'app.js should export a function')

    // Verify package.json exists and has correct structure
    const packagePath = path.join(target, 'package.json')
    t.assert.ok(fs.existsSync(packagePath), 'package.json should exist')
    
    const packageContent = JSON.parse(readFileSync(packagePath, 'utf-8'))
    t.assert.ok(packageContent.name, 'package.json should have a name')
    t.assert.ok(packageContent.scripts, 'package.json should have scripts')
    t.assert.ok(packageContent.scripts.start, 'package.json should have start script')
    t.assert.ok(packageContent.dependencies, 'package.json should have dependencies')
    t.assert.ok(packageContent.dependencies.fastify, 'package.json should include fastify dependency')

    // Verify test directory exists
    const testDir = path.join(target, 'test')
    t.assert.ok(fs.existsSync(testDir), 'test directory should exist')
    t.assert.ok(fs.statSync(testDir).isDirectory(), 'test should be a directory')

    // Verify test helper exists
    const helperPath = path.join(testDir, 'helper.js')
    t.assert.ok(fs.existsSync(helperPath), 'test/helper.js should exist')
    
    const helperContent = readFileSync(helperPath, 'utf-8')
    t.assert.ok(helperContent.includes('build'), 'helper.js should have build function')
    t.assert.ok(helperContent.includes('fastify-cli/helper'), 'helper.js should import fastify-cli helper')

    // Verify test files exist
    const routesTestDir = path.join(testDir, 'routes')
    t.assert.ok(fs.existsSync(routesTestDir), 'test/routes directory should exist')
    
    const rootTestPath = path.join(routesTestDir, 'root.test.js')
    t.assert.ok(fs.existsSync(rootTestPath), 'test/routes/root.test.js should exist')
    
    const rootTestContent = readFileSync(rootTestPath, 'utf-8')
    t.assert.ok(rootTestContent.includes('default root route'), 'root test should have proper test case')
    t.assert.ok(rootTestContent.includes('node:test'), 'root test should use node:test')
  } finally {
    rimraf.sync(target)
  }
})

test('generate creates plugins directory and support plugin', async (t) => {
  const workdir = path.join(__dirname, 'workdir')
  const target = path.join(workdir, 'generate-plugins-test')

  rimraf.sync(target)
  mkdirSync(workdir, { recursive: true })

  try {
    execSync(`node cli.js generate ${target}`)

    // Verify plugins directory exists
    const pluginsDir = path.join(target, 'plugins')
    t.assert.ok(fs.existsSync(pluginsDir), 'plugins directory should exist')
    
    // Verify support plugin exists
    const supportPath = path.join(pluginsDir, 'support.js')
    t.assert.ok(fs.existsSync(supportPath), 'plugins/support.js should exist')
    
    const supportContent = readFileSync(supportPath, 'utf-8')
    t.assert.ok(supportContent.includes('fastify-plugin'), 'support.js should use fastify-plugin')
    t.assert.ok(supportContent.includes('someSupport'), 'support.js should have someSupport decorator')

    // Verify support plugin test exists
    const pluginsTestDir = path.join(target, 'test', 'plugins')
    t.assert.ok(fs.existsSync(pluginsTestDir), 'test/plugins directory should exist')
    
    const supportTestPath = path.join(pluginsTestDir, 'support.test.js')
    t.assert.ok(fs.existsSync(supportTestPath), 'test/plugins/support.test.js should exist')
    
    const supportTestContent = readFileSync(supportTestPath, 'utf-8')
    t.assert.ok(supportTestContent.includes('support works standalone'), 'support test should have proper test case')
    t.assert.ok(supportTestContent.includes('someSupport'), 'support test should test someSupport function')
  } finally {
    rimraf.sync(target)
  }
})

test('generate creates routes directory with example route', async (t) => {
  const workdir = path.join(__dirname, 'workdir')
  const target = path.join(workdir, 'generate-routes-test')

  rimraf.sync(target)
  mkdirSync(workdir, { recursive: true })

  try {
    execSync(`node cli.js generate ${target}`)

    // Verify routes directory exists
    const routesDir = path.join(target, 'routes')
    t.assert.ok(fs.existsSync(routesDir), 'routes directory should exist')
    
    // Verify example route exists
    const examplePath = path.join(routesDir, 'example', 'index.js')
    t.assert.ok(fs.existsSync(examplePath), 'routes/example/index.js should exist')
    
    const exampleContent = readFileSync(examplePath, 'utf-8')
    t.assert.ok(exampleContent.includes('this is an example'), 'example route should return expected message')

    // Verify example route test exists
    const exampleTestPath = path.join(target, 'test', 'routes', 'example.test.js')
    t.assert.ok(fs.existsSync(exampleTestPath), 'test/routes/example.test.js should exist')
    
    const exampleTestContent = readFileSync(exampleTestPath, 'utf-8')
    t.assert.ok(exampleTestContent.includes('example is loaded'), 'example test should have proper test case')
    t.assert.ok(exampleTestContent.includes('/example'), 'example test should test /example endpoint')
  } finally {
    rimraf.sync(target)
  }
})

test('help', async t => {
  t.assert.equal(
    execSync('node cli.js', { encoding: 'utf-8' }),
    readFileSync(path.join(__dirname, '../help/help.txt'), 'utf-8')
  )
})

test('--help', async t => {
  t.assert.equal(
    execSync('node cli.js --help', { encoding: 'utf-8' }),
    readFileSync(path.join(__dirname, '../help/help.txt'), 'utf-8')
  )
})

test('generate --help', async t => {
  t.assert.equal(
    execSync('node cli.js generate --help', { encoding: 'utf-8' }),
    readFileSync(path.join(__dirname, '../help/generate.txt'), 'utf-8')
  )
})
