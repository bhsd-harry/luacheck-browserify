import {jsDoc, node, browserES10, reDoS, extend, getOxlintConfig} from '@bhsd/code-standard';

const config = getOxlintConfig(extend(
	jsDoc,
	...node,
	...reDoS,
	{
		ignores: [
			'doc/',
			'build/',
		],
	},
	{
		files: ['**/*.js'],
		rules: {
			'n/no-unsupported-features/es-syntax': [
				2,
				{
					version: '^26.0.0',
				},
			],
			'n/no-unsupported-features/node-builtins': [
				2,
				{
					allowExperimental: true,
					version: '^26.0.0',
				},
			],
		},
	},
	{
		files: ['src/wasm.ts'],
		...browserES10,
	},
));

export default config;
