import { tsLibrary } from '@helderberto/eslint-config/ts-library';
import checkFile from 'eslint-plugin-check-file';

export default [
  { ignores: ['dist/', 'coverage/', 'eslint-fixtures/'] },
  ...tsLibrary,
  {
    plugins: { 'check-file': checkFile },
    rules: {
      'import-x/no-namespace': 'error',
      'check-file/filename-naming-convention': [
        'error',
        { '**/*.{ts,js}': 'KEBAB_CASE' },
        { ignoreMiddleExtensions: true },
      ],
      'check-file/folder-naming-convention': ['error', { '**/': 'KEBAB_CASE' }],
    },
  },
];
