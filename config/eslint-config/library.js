import prettierConfig from '@repo/prettier'

/** @type {import("eslint").Linter.Config} */
const config = {
  extends: [
    '@rocketseat/eslint-config/react',
    'eslint-config-prettier',
  ],
  plugins: ['simple-import-sort'],
  rules: {
    'simple-import-sort/imports': 'error',
  },
}

export default config