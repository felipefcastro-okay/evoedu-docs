---
title: "Histórico escolar"
description: "Guia sobre Histórico escolar no EVO Edu."
sidebar:
  order: 19
---
O historico escolar registra o desempenho do aluno ao longo de todos os anos letivos cursados, tanto na escola atual quanto em escolas anteriores. E um documento essencial para transferencias, renovacoes de matricula e acompanhamento da trajetoria academica.

:::note
Acesse o historico pelo perfil do aluno, na aba **Historico Escolar**.
:::

## Pre-requisitos

- Perfil com permissao de **Administrador**, **Secretaria** ou **Coordenador Pedagogico**
- Aluno cadastrado no sistema (veja [Alunos](alunos.md))

***

## Visualizar historico

![Perfil do estudante com aba de historico escolar e dados academicos](/assets/estudantes-perfil-detalhe.png)

*Perfil do estudante com acesso ao historico escolar*

1. Acesse o perfil do aluno
2. Clique na aba **Historico Escolar**

O historico apresenta, para cada ano letivo:

| Campo | Descricao |
|-------|-----------|
| **Escola** | Nome da escola onde o aluno cursou |
| **Ano** | Ano letivo (ex: 2024) |
| **Serie/Ano** | Serie ou ano cursado (ex: 5o ano) |
| **Notas por disciplina** | Nota final de cada disciplina cursada |
| **Situacao** | Resultado final: Aprovado, Reprovado ou Transferido |
| **Carga horaria** | Total de horas letivas do periodo |
| **Frequencia** | Percentual de presenca do aluno |
| **Observacoes** | Anotacoes adicionais (recuperacao, adaptacoes, etc.) |

:::note
O historico da escola atual e preenchido automaticamente com base nas notas lancadas nas [avaliacoes](../diario-de-classe/avaliacoes-e-notas.md) e na frequencia registrada.
:::

***

## Historico externo (escola anterior)

Para alunos transferidos de outras escolas, voce pode registrar o historico externo manualmente.

### Cadastrar escola externa

Antes de adicionar o historico, cadastre a escola de origem (se ainda nao existir):

1. Na secao de historico externo, clique em **Nova escola** ou selecione uma escola ja cadastrada
2. Preencha os dados da escola:

| Campo | Obrigatorio | Descricao |
|-------|-------------|-----------|
| **Nome** | Sim | Nome completo da escola |
| **Cidade** | Nao | Cidade da escola |
| **Estado** | Nao | Unidade federativa |
| **Pais** | Nao | Pais (padrao: Brasil) |
| **CNPJ** | Nao | CNPJ da instituicao |
| **Codigo INEP** | Nao | Codigo do INEP/MEC |
| **Telefone** | Nao | Telefone de contato |
| **E-mail** | Nao | E-mail de contato |
| **Endereco** | Nao | Endereco completo |

:::note
Escolas externas cadastradas ficam disponiveis para reutilizacao em outros historicos. Voce nao precisa recadastrar a mesma escola para diferentes alunos.
:::

### Adicionar historico externo

1. No perfil do aluno, clique na aba **Historico Escolar**
2. Clique em **Adicionar historico externo**
3. Selecione ou cadastre a **escola de origem**
4. Preencha os dados do ano letivo:

| Campo | Obrigatorio | Descricao |
|-------|-------------|-----------|
| **Ano** | Sim | Ano letivo cursado (ex: 2023) |
| **Serie/Ano** | Sim | Serie cursada na escola anterior |
| **Situacao** | Sim | Aprovado, Reprovado ou Transferido |
| **Carga horaria total** | Nao | Total de horas do periodo |
| **Total de dias letivos** | Nao | Dias letivos do periodo |
| **Frequencia (%)** | Nao | Percentual de presenca |
| **Observacoes** | Nao | Informacoes adicionais |
| **Documento comprobatorio** | Nao | Upload do historico escolar original (PDF) |

5. Adicione as **notas por disciplina**:
   - Nome da disciplina
   - Notas por periodo (1o, 2o, 3o e 4o periodo)
   - Nota de recuperacao (se houver)
   - Nota final ou conceito
   - Carga horaria da disciplina
   - Faltas
6. Clique em **Salvar**

:::caution
Verifique cuidadosamente os dados do historico externo. Apos a verificacao oficial, o registro pode ser marcado como **verificado** com data e responsavel pela conferencia.
:::

***

## Verificacao do historico

Para registrar que o historico externo foi conferido com a documentacao original:

1. Abra o historico externo do aluno
2. Clique em **Marcar como verificado**
3. O sistema registra a data, hora e o nome do responsavel pela verificacao

***

## Exportar historico em PDF

O historico escolar completo pode ser exportado em formato PDF:

1. Acesse o perfil do aluno
2. Na aba **Historico Escolar**, clique em **Exportar PDF**
3. O documento gerado inclui o historico da escola atual e das escolas anteriores
4. Utilize o PDF para fins de transferencia, documentacao ou arquivamento

:::tip
O PDF gerado segue o formato padrao para historicos escolares, incluindo todas as disciplinas, notas e carga horaria.
:::

***

## Perguntas frequentes

**Como adicionar o historico de outra escola?**
Acesse o perfil do aluno, va em **Historico Escolar** e clique em **Adicionar historico externo**. Cadastre a escola (se necessario) e preencha os dados do ano letivo e notas por disciplina. Veja a secao [Historico externo](#historico-externo-escola-anterior).

**Quais campos sao obrigatorios para o historico externo?**
Os campos obrigatorios sao: escola de origem, ano letivo, serie/ano e situacao (aprovado/reprovado/transferido). As notas por disciplina e carga horaria sao recomendadas mas nao obrigatorias.

**O historico da escola atual e preenchido automaticamente?**
Sim. As notas finais e a frequencia sao importadas automaticamente das [avaliacoes e notas](../diario-de-classe/avaliacoes-e-notas.md) lancadas pelos professores ao longo do ano letivo.

**Posso anexar o documento original da escola anterior?**
Sim. Ao adicionar um historico externo, voce pode fazer upload do documento comprobatorio em PDF. O arquivo fica vinculado ao registro para consulta futura.

***

## Veja tambem

- [Alunos](alunos.md) — cadastro e perfil do estudante
- [Avaliacoes e notas](../diario-de-classe/avaliacoes-e-notas.md) — notas que compoem o historico atual
- [Boletim escolar](../diario-de-classe/boletim-escolar.md) — boletim com notas do periodo
- [Matriculas](../gestao-academica/matriculas.md) — matriculas e transferencias
- [Documentos e contratos](documentos-e-contratos.md) — documentos do aluno
