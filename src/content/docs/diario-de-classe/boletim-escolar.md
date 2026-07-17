---
title: "Boletim escolar"
description: "Guia sobre Boletim escolar no EVO Edu."
sidebar:
  order: 15
---
O boletim escolar reune as notas e frequencia do aluno em todos os periodos do ano letivo. E o documento oficial que apresenta o desempenho academico de cada estudante, podendo ser visualizado online, exportado em PDF e enviado aos responsaveis.

:::note
Administradores, coordenadores pedagogicos, professores, alunos e responsaveis podem visualizar o boletim, de acordo com as permissoes configuradas.
:::

## Pre-requisitos

- O [ano letivo](../gestao-academica/ano-letivo.md) deve estar ativo ou encerrado
- As [avaliacoes](avaliacoes-e-notas.md) devem ter notas lancadas
- A [frequencia](frequencia.md) deve estar registrada
- O modelo de boletim deve estar configurado em **Configuracoes > Boletim**

***

## Visualizar boletim

### Boletim individual

1. Acesse o perfil do aluno em **Estudantes**
2. Clique na aba **Boletim**
3. Selecione o ano letivo desejado

![Visao geral de notas e avaliacoes por disciplina e periodo](/assets/notas-gestao.png)

*Notas por disciplina utilizadas no boletim*

### Informacoes exibidas

O boletim apresenta as seguintes informacoes:

| Secao | Conteudo |
|-------|----------|
| **Cabecalho** | Nome da escola, logo, ano letivo, dados do aluno e da turma |
| **Notas por disciplina** | Nota de cada periodo (bimestre/trimestre/semestre) por disciplina |
| **Media final** | Media calculada de cada disciplina ao longo do ano |
| **Frequencia** | Percentual de presenca do aluno (geral e/ou por disciplina) |
| **Situacao** | Status do aluno: Aprovado, Reprovado ou Em andamento |
| **Observacoes** | Anotacoes do conselho de classe ou coordenacao (quando houver) |

### Status do aluno

| Status | Descricao |
|--------|-----------|
| **Em andamento** | Ano letivo ainda nao foi encerrado |
| **Aprovado** | Media final acima do minimo E frequencia acima de 75% |
| **Reprovado por nota** | Media final abaixo do minimo em uma ou mais disciplinas |
| **Reprovado por falta** | Frequencia abaixo de 75%, independente das notas |

:::caution
A situacao final do aluno (aprovado/reprovado) so e definida apos o encerramento do ano letivo. Durante o ano, o status permanece como "Em andamento".
:::

***

## Exportar boletim em PDF

O boletim pode ser exportado em PDF para impressao ou envio digital:

### Boletim individual

1. Acesse o boletim do aluno conforme descrito acima
2. Clique em **Exportar PDF**
3. O sistema gera o PDF com o layout do modelo configurado
4. O arquivo sera baixado automaticamente

### Boletim da turma inteira

Para gerar os boletins de todos os alunos de uma turma:

1. Acesse a turma em **Gestao Academica > Turmas**
2. Selecione a opcao **Gerar boletins**
3. Escolha o periodo (ou o ano completo)
4. O sistema gera um PDF unico contendo todos os boletins, ou arquivos individuais por aluno

:::note
A geracao de boletins para turma inteira pode levar alguns instantes dependendo do numero de alunos. O sistema notificara quando o processo for concluido.
:::

***

## Modelos de boletim

O administrador pode configurar o modelo visual do boletim em **Configuracoes > Boletim**, personalizando:

### Elementos configuraveis

| Elemento | Descricao |
|----------|-----------|
| **Logo da escola** | Imagem exibida no cabecalho |
| **Informacoes do cabecalho** | Nome da escola, endereco, CNPJ, telefone |
| **Informacoes do rodape** | Texto livre, assinaturas |
| **Layout** | Disposicao das colunas e linhas de notas |
| **Escala de notas** | Numerico 0-10, 0-100, ou conceitos (A-E) |
| **Periodos exibidos** | Quais periodos aparecem no boletim |
| **Colunas adicionais** | Media final, recuperacao, frequencia |
| **Estilo visual** | Cores, fontes e formatacao |

### Modelos padrao

O EvoLearn disponibiliza modelos padrao (globais) que podem ser utilizados como base:

- **Bimestral** — 4 colunas de periodo + media final
- **Trimestral** — 3 colunas de periodo + media final
- **Semestral** — 2 colunas de periodo + media final

:::note
Voce pode criar modelos personalizados a partir dos modelos padrao. Cada escola pode ter seu proprio modelo ativo.
:::

***

## Status do boletim

Os dados do boletim passam por tres estados:

| Status | Descricao |
|--------|-----------|
| **Rascunho** | Dados gerados mas nao publicados. Permite revisao. |
| **Gerado** | Boletim gerado com os dados atuais. Pronto para publicacao. |
| **Publicado** | Boletim publicado e visivel para alunos e responsaveis. |

:::caution
Apos publicar um boletim, alteracoes nas notas nao sao refletidas automaticamente. Se necessario, gere novamente o boletim para atualizar os dados.
:::

***

## Perguntas frequentes

**Como gerar o boletim da turma inteira?**

Acesse a turma desejada, selecione a opcao **Gerar boletins** e escolha o periodo. O sistema processara todos os alunos da turma e disponibilizara os PDFs para download.

**O boletim esta mostrando dados incorretos. O que fazer?**

Verifique se todas as notas foram lancadas corretamente em [Avaliacoes e notas](avaliacoes-e-notas.md). Se as notas estao corretas e o boletim continua incorreto, gere novamente o boletim para que os dados sejam recalculados. Caso o problema persista, verifique a configuracao de periodos de avaliacao da turma.

**Alunos e responsaveis conseguem ver o boletim online?**

Sim, desde que o boletim esteja com status **Publicado** e o acesso ao portal do aluno/responsavel esteja habilitado. O boletim aparece na aba correspondente no perfil do aluno.

**Posso usar conceitos (A, B, C, D, E) em vez de notas numericas?**

Sim. Configure a escala de notas da turma para conceitos em **Configuracoes > Boletim** ou na configuracao da turma. O modelo de boletim sera ajustado automaticamente para exibir conceitos.

***

## Veja tambem

- [Avaliacoes e notas](avaliacoes-e-notas.md) — lancar e gerenciar notas
- [Frequencia](frequencia.md) — frequencia exibida no boletim
- [Turmas](../gestao-academica/turmas.md) — configuracao de notas por turma
- [Ano letivo](../gestao-academica/ano-letivo.md) — encerramento do ano e consolidacao
- [Configuracoes de boletim](../configuracoes/boletins.md) — personalizar modelo de boletim
- [Historico escolar](../secretaria/historico-escolar.md) — registro historico do desempenho
