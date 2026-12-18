import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import fs from 'node:fs';

const chordGrammar = JSON.parse(
	fs.readFileSync('./src/assets/chord.tmLanguage.json', 'utf-8')
);

export default defineConfig({
	site: 'https://chord-language.github.io',
	integrations: [
		starlight({
			title: 'Chord',
			description: 'A composition-based programming language inspired by music.',
			logo: {
				src: './src/assets/logo.png',
			},
			favicon: '/favicon.png',
			customCss: ['./src/styles/custom.css'],
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/chord-language/chord',
				},
			],
			expressiveCode: {
				themes: ['github-dark'],
				shiki: {
					langs: [
						{
							...chordGrammar,
							name: 'chord',
							aliases: ['chr'],
						},
					],
				},
			},
			sidebar: [
				{
					label: 'Start Here',
					items: [
						{ label: 'Getting Started', link: '/' },
						{ autogenerate: { directory: 'getting-started' } },
					],
				},
				{
					label: 'Tour of Chord',
					items: [{ autogenerate: { directory: 'tour' } }],
				},
				{
					label: 'Standard Library',
					items: [{ autogenerate: { directory: 'stdlib' } }],
				},
				{
					label: 'Examples',
					items: [{ autogenerate: { directory: 'examples' } }],
				},
				{
					label: 'Reference',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
			],
		}),
	],
});