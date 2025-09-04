import * as fs from "node:fs";
import toml from "@iarna/toml";

export type TestCase = {
    inputs: any[];
    output: any[];
};

export default function readTestCases(testFilePath: string): Record<string, TestCase> {
    const data = fs.readFileSync(testFilePath, "utf8");
    const testCaseRaw = toml.parse(data);

    const testCases: Record<string, TestCase> = {};
    for (const [key, value] of Object.entries(testCaseRaw)) {
        const v = value as { inputs: any; output?: any };
        let inputs = v.inputs;
        if (!Array.isArray(inputs)) {
            inputs = [inputs];
        }
        let output = v.output;
        if (output !== undefined && !Array.isArray(output)) {
            output = [output];
        }
        testCases[key] = {
            inputs,
            output: output ?? [],
        };
    }
    return testCases;
}