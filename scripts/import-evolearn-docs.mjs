import { copyFile, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const sourceRoot = path.resolve(process.argv[2] ?? '');
const targetRoot = path.resolve('src/content/docs');
const assetsTarget = path.resolve('public/assets');

if (!sourceRoot) throw new Error('Informe o diretório docs do evo-learn.');

const summary = await readFile(path.join(sourceRoot, 'SUMMARY.md'), 'utf8');
const orderedPaths = [...summary.matchAll(/\[[^\]]+\]\(([^)]+\.md)\)/g)]
	.map((match) => match[1])
	.filter((file) => !['README.md', 'SUMMARY.md'].includes(file));

const homePage = await readFile(path.join(targetRoot, 'index.mdx'), 'utf8').catch(() => null);
await rm(targetRoot, { recursive: true, force: true });
await mkdir(targetRoot, { recursive: true });
await mkdir(assetsTarget, { recursive: true });
if (homePage) await writeFile(path.join(targetRoot, 'index.mdx'), homePage);

const hintType = { info: 'note', warning: 'caution', success: 'tip', danger: 'danger' };
const titleOverrides = {
	'gestao-academica/matriculas.md': 'Matrículas',
	'gestao-academica/grade-de-horarios.md': 'Grade de horários',
	'gestao-academica/calendario-escolar.md': 'Calendário escolar',
	'diario-de-classe/frequencia.md': 'Frequência',
	'diario-de-classe/avaliacoes-e-notas.md': 'Avaliações e notas',
	'secretaria/pre-cadastro.md': 'Pré-cadastro',
	'secretaria/historico-escolar.md': 'Histórico escolar',
	'financeiro/despesas-e-orcamento.md': 'Despesas e orçamento',
};

for (const [index, relativePath] of orderedPaths.entries()) {
	const sourcePath = path.join(sourceRoot, relativePath);
	let markdown = await readFile(sourcePath, 'utf8');
	const titleMatch = markdown.match(/^#\s+(.+)$/m);
	const title = titleOverrides[relativePath] ?? titleMatch?.[1]?.trim() ?? path.basename(relativePath, '.md');

	if (titleMatch) markdown = markdown.replace(titleMatch[0], '').trimStart();

	markdown = markdown
		.replace(/\{% hint style="(info|warning|success|danger)" %\}/g, (_, type) => `:::${hintType[type]}`)
		.replace(/\{% endhint %\}/g, ':::')
		.replace(
			/<figure><img src="[^"]*\/([^/\"]+)" alt="([^"]*)"><figcaption>(?:<p>)?([\s\S]*?)(?:<\/p>)?<\/figcaption><\/figure>/g,
			(_, file, alt, caption) => `![${alt}](/assets/${file})\n\n*${caption.replace(/<[^>]+>/g, '')}*`,
		)
		.replace(/\n{3,}/g, '\n\n')
		.trim();

	const frontmatter = [
		'---',
		`title: ${JSON.stringify(title)}`,
		`description: ${JSON.stringify(`Guia sobre ${title} no EVO Edu.`)}`,
		'sidebar:',
		`  order: ${index + 1}`,
		'---',
		'',
	].join('\n');

	const targetPath = path.join(targetRoot, relativePath);
	await mkdir(path.dirname(targetPath), { recursive: true });
	await writeFile(targetPath, `${frontmatter}${markdown}\n`);
}

for (const file of await readdir(path.join(sourceRoot, '.gitbook/assets'))) {
	await copyFile(path.join(sourceRoot, '.gitbook/assets', file), path.join(assetsTarget, file));
}

console.log(`Importados ${orderedPaths.length} guias e os assets da documentação.`);
