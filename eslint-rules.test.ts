import { ESLint } from 'eslint';

const eslint = new ESLint({ ignore: false });

const ruleIdsFor = async (file: string): Promise<string[]> => {
  const [result] = await eslint.lintFiles([`eslint-fixtures/${file}`]);
  return (result?.messages ?? []).map((message) => message.ruleId ?? 'parse-error');
};

describe('eslint rules', () => {
  it.each([
    ['namespace-import.ts', 'import-x/no-namespace'],
    ['PascalCase.ts', 'check-file/filename-naming-convention'],
    ['BadFolder/index.ts', 'check-file/folder-naming-convention'],
  ])('%s fails with %s', async (file, ruleId) => {
    expect(await ruleIdsFor(file)).toContain(ruleId);
  });
});
