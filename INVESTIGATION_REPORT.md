# Test Coverage Investigation Report

## Executive Summary

This investigation analyzed the fastify-cli repository to map source files to test files and identify coverage gaps. The repository has a limited source codebase with only 2 files in the `lib/` directory and extensive template files. Critical gaps exist in testing the core CLI functionality.

## Files Analyzed

### Source Files (lib/ directory)
- `lib/watch/constants.js` - Exports constants for graceful shutdown, ready state, and timeout values
- `lib/watch/utils.js` - Exports utility functions `arrayToRegExp` and `logWatchVerbose` for file watching functionality

### Test Files Found
- `test/esm/util.test.js` - Tests `requireModule` function from `util.js` (not in lib/)
- Multiple template test files in `templates/` directories (not testing core CLI)
- Test fixtures and data files in `test/data/` and `test/fixtures/`

### CI Configuration
The repository has CI configuration in `.github/workflows/ci.yml` that uses the fastify workflows template with linting enabled. Tests are run in CI via the `fastify/workflows/.github/workflows/plugins-ci.yml@v5` workflow.

## Coverage Map

| Source File | Test File | Status |
|-------------|-----------|--------|
| `lib/watch/constants.js` | missing | ❌ No tests |
| `lib/watch/utils.js` | missing | ❌ No tests |
| `util.js` (root) | `test/esm/util.test.js` | ✅ Partial coverage |

## Findings

### Critical Coverage Gaps
1. **`lib/watch/constants.js`** - No test coverage for exported constants:
   - `GRACEFUL_SHUT: 'GRACEFUL SHUTDOWN'`
   - `READY: 'ready'`
   - `TIMEOUT: 5000`

2. **`lib/watch/utils.js`** - No test coverage for utility functions:
   - `arrayToRegExp(arr)` - Converts array to RegExp for file matching
   - `logWatchVerbose(event, filepath)` - Logs watch events with chalk formatting

### Existing Test Coverage
- `test/esm/util.test.js` tests the `requireModule` function from `util.js` but only covers CommonJS module loading in ESM context
- Template tests exist but only test generated project templates, not CLI core functionality

## Recommendations

### Immediate Actions Needed

1. **Create `test/lib/watch/constants.test.js`**:
   - Test that all constants are exported with correct values
   - Verify `GRACEFUL_SHUT`, `READY`, and `TIMEOUT` constants

2. **Create `test/lib/watch/utils.test.js`**:
   - Test `arrayToRegExp(arr)` function with various input arrays (files starting with dots, regular files)
   - Test `logWatchVerbose(event, filepath)` function output formatting
   - Mock `chalk.gray` and `console.log` to verify proper logging behavior
   - Test path relativity handling in `logWatchVerbose`

3. **Expand `test/esm/util.test.js`**:
   - Add tests for ESM module loading
   - Add error handling tests for module loading failures
   - Test edge cases and different module types

### Test Structure Recommendations

- Follow the existing pattern using Node.js built-in test runner (`node:test`)
- Use `node:assert` for assertions (consistent with existing tests)
- Create test files that mirror the source directory structure under `test/`
- Add integration tests for watch functionality if CLI commands exist

### Missing CLI Tests

No test files were provided in context for the main CLI functionality. The repository appears to be missing tests for:
- Main CLI entry point
- Command parsing and execution
- Integration tests for the complete CLI workflow

These would need to be identified and tested once the main CLI source files are available in context.