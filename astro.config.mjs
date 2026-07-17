// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://docs.evoedu.cc',
	integrations: [
		starlight({
			title: 'EVO Edu',
			description: 'Central de Ajuda do EVO Edu.',
			favicon: '/favicon.svg',
			customCss: ['./src/styles/custom.css'],
			defaultLocale: 'root',
			locales: {
				root: { label: 'Português (Brasil)', lang: 'pt-BR' },
			},
			sidebar: [
				{
					label: 'Visão geral',
					items: [{ label: 'Conheça o EVO Edu', slug: 'visao-geral' }],
				},
				{ label: 'Primeiros passos', items: [{ autogenerate: { directory: 'primeiros-passos' } }] },
				{ label: 'Colaboradores', items: [{ autogenerate: { directory: 'colaboradores' } }] },
				{ label: 'Gestão acadêmica', items: [{ autogenerate: { directory: 'gestao-academica' } }] },
				{ label: 'Diário de classe', items: [{ autogenerate: { directory: 'diario-de-classe' } }] },
				{ label: 'Secretaria', items: [{ autogenerate: { directory: 'secretaria' } }] },
				{ label: 'Financeiro', items: [{ autogenerate: { directory: 'financeiro' } }] },
				{ label: 'Comunicação', items: [{ autogenerate: { directory: 'comunicacao' } }] },
				{ label: 'Recursos', items: [{ autogenerate: { directory: 'recursos' } }] },
				{ label: 'Configurações', items: [{ autogenerate: { directory: 'configuracoes' } }] },
			],
		}),
	],
});
