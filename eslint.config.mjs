import js from '@eslint/js';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import prettierRecommended from 'eslint-plugin-prettier/recommended';

export default [
	{ ignores: ['public/'] },
	js.configs.recommended,
	...tsPlugin.configs['flat/recommended'],
	prettierRecommended,
	{ rules: { '@typescript-eslint/no-explicit-any': 'off' } },
];
