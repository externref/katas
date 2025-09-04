# @externref/katas

A simple CLI tool for running coding kata tests with TOML test cases.

## Installation

```bash
npm install @externref/katas
```

## Usage

```bash
node dist/index.js <callback.js> <testfile.toml>
```

### Arguments

- `<callback.js>` - Path to your JavaScript file containing the function to test
- `<testfile.toml>` - Path to your TOML file containing test cases

## Test File Format

Your JavaScript function should export a single function:

```javascript
// example.js
function sum(a, b) {
    return a + b;
}

module.exports = sum;
```

Your TOML test file should contain test cases in this format:

```toml
# test.toml
[test1]
inputs = [1, 2]
output = 3

[test2]
inputs = [5, 5]
output = 10

[test3]
inputs = [[1, 2, 3], 2]
output = [1, 2]
```

## Features

- **Colorized output** - Easy to read success/failure indicators
- **Progress bar** - Visual progress with fixed width
- **Detailed error reporting** - Shows input, expected output, and actual output on failure
- **Early termination** - Stops at first failed test case

## Output Examples

### All tests pass:
```
[████████████████████████████████████████] 2/2
* All 2 tests passed!
```

### Test failure:
```
[████████████████████                    ] 1/2
x Stopped at test: test2
+ Correct tests: 1
> Input: [5,5]
+ Expected: 11
x Actual: 10
```

## Development

### Build

```bash
npm run build
# or
npx tsc
```

### Local Testing

```bash
node dist/index.js ./example.js ./test.toml
```

## License

MIT
