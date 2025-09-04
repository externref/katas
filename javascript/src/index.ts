import * as path from "node:path";
import getTestCases, { TestCase } from "./io";

const colors = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    cyan: '\x1b[36m',
    gray: '\x1b[90m'
};

function loadCallback(callbackPath: string): CallableFunction {
    const resolvedPath = path.resolve(process.cwd(), callbackPath);
    
    if (resolvedPath.endsWith('.ts')) {
        try {
            require('ts-node/register');
            return require(resolvedPath);
        } catch (err) {
            console.error("ts-node is required for TypeScript files. Install with: npm install --save-dev ts-node");
            process.exit(1);
        }
    } else {
        return require(resolvedPath);
    }
}

function test(io: TestCase, callback: CallableFunction): boolean {
    const result = callback(...io.inputs);
    return JSON.stringify(result) === JSON.stringify(io.output.length === 1 ? io.output[0] : io.output);
}

function main() {
    const args = process.argv.slice(2);
    if (args.length < 2) {
        console.error("Usage: node dist/index.js <callback.js|callback.ts> <testfile.toml>");
        process.exit(1);
    }
    const testCases = getTestCases(args[1]);
    const codeCallback: CallableFunction = loadCallback(args[0]);

    let passed = 0;
    let total = Object.keys(testCases).length;
    let failedCase = "";
    let errorOutput: any = null;
    let failedTestCase: TestCase | null = null;
    const progressBarWidth = 40;

    process.stdout.write(`${colors.gray}[${" ".repeat(progressBarWidth)}] 0/${total}${colors.reset}\r`);

    for (const [name, io] of Object.entries(testCases)) {
        const ok = test(io, codeCallback);
        if (!ok) {
            failedCase = name;
            failedTestCase = io;
            try {
                errorOutput = codeCallback(...io.inputs);
            } catch (err) {
                errorOutput = err;
            }
            break;
        }
        passed++;
        
        const progress = Math.floor((passed / total) * progressBarWidth);
        const filledBar = `${colors.green}${"█".repeat(progress)}${colors.reset}`;
        const emptyBar = `${colors.gray}${" ".repeat(progressBarWidth - progress)}${colors.reset}`;
        const counter = `${colors.cyan}${passed}/${total}${colors.reset}`;
        process.stdout.write(`[${filledBar}${emptyBar}] ${counter}\r`);
    }
    process.stdout.write("\n");

    if (failedCase && failedTestCase) {
        console.log(`${colors.red}${colors.bright}x Stopped at test: ${colors.yellow}${failedCase}${colors.reset}`);
        console.log(`${colors.green}+ Correct tests: ${colors.cyan}${passed}${colors.reset}`);
        console.log(`${colors.blue}> Input: ${colors.gray}${JSON.stringify(failedTestCase.inputs)}${colors.reset}`);
        console.log(`${colors.green}+ Expected: ${colors.gray}${JSON.stringify(failedTestCase.output.length === 1 ? failedTestCase.output[0] : failedTestCase.output)}${colors.reset}`);
        console.log(`${colors.red}x Actual: ${colors.gray}${JSON.stringify(errorOutput)}${colors.reset}`);
    } else {
        console.log(`${colors.green}${colors.bright}* All ${colors.cyan}${passed}${colors.green} tests passed!${colors.reset}`);
    }
}

main();