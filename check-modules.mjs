import ts from 'typescript'
import {resolve, relative} from 'node:path'

const root = process.cwd()
const config = ts.readConfigFile('tsconfig.json', ts.sys.readFile)
const {fileNames, options} = ts.parseJsonConfigFileContent(config.config, ts.sys, root)
const program = ts.createProgram([resolve('src/main.tsx'), ...fileNames.filter(f => f.endsWith('.d.ts'))], options)
for (const file of fileNames) {
  if (!program.getSourceFile(file)) {
    console.error('Unreachable from src/main.tsx:', relative(root, file))
    process.exitCode = 1
  }
}
