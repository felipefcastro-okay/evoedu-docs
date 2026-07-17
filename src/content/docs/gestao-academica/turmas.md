---
title: "Turmas"
description: "Guia sobre Turmas no EVO Edu."
sidebar:
  order: 9
---
Turmas representam os agrupamentos de alunos por serie, turno e ano letivo. Cada turma organiza os alunos matriculados, os professores atribuidos, a grade de horarios e as configuracoes de avaliacao.

:::note
Somente usuarios com perfil **Administrador** ou **Secretaria** podem criar e gerenciar turmas.
:::

## Pre-requisitos

Antes de criar uma turma, certifique-se de que:

- O [ano letivo](ano-letivo.md) ja esta cadastrado
- As series/anos de ensino ja estao configurados (Grade Definitions)
- Os turnos e horarios da escola estao definidos

***

## Criar turma

![Lista de turmas cadastradas com serie, turno e quantidade de alunos](/assets/turmas-lista.png)

*Lista de turmas cadastradas*

1. Acesse **Gestao academica > Turmas**
2. Clique em **Nova turma**
3. Preencha os campos:

| Campo | Obrigatorio | Descricao | Exemplo |
|-------|:-----------:|-----------|---------|
| **Nome da turma** | Sim | Identificacao unica da turma | 5o Ano A |
| **Serie/ano** | Nao | Nivel de ensino (Grade Definition) | 5o Ano |
| **Ano letivo** | Nao | Ano letivo ao qual a turma pertence | 2026 |
| **Capacidade maxima** | Nao | Numero maximo de alunos (informativo) | 35 |
| **Tipo** | Sim | Regular ou Extracurricular | Regular |
| **Controle de notas** | Sim | Se a turma tera lancamento de notas | Sim |
| **Controle de frequencia** | Sim | Se a turma tera controle de presenca | Sim |

4. Clique em **Salvar**

:::note
O campo **Capacidade maxima** e informativo e nao impede matriculas acima desse numero. Ele serve como referencia para planejamento.
:::

### Tipos de turma

| Tipo | Descricao |
|------|-----------|
| **Regular** | Turma convencional. Cada aluno pode ter apenas uma matricula ativa em turma regular por ano letivo. |
| **Extracurricular** | Atividade complementar (reforco, esporte, idiomas). Um aluno pode participar de varias turmas extracurriculares simultaneamente. |

***

## Atribuir professores

Apos criar a turma, atribua os professores e suas disciplinas:

1. Abra a turma desejada
2. Acesse a aba **Professores**
3. Clique em **Atribuir professor**
4. Selecione o professor e a disciplina
5. Confirme a atribuicao

| Campo | Descricao |
|-------|-----------|
| **Professor** | Selecione entre os colaboradores com perfil de professor |
| **Disciplina** | Disciplina que o professor lecionara nesta turma |
| **Status** | Ativo, Substituido temporariamente, Substituido permanentemente, De licenca |

:::caution
Um professor so pode ser atribuido a uma disciplina por turma. Para a mesma disciplina, atribua apenas um professor titular.
:::

***

## Visualizar alunos

Na aba **Alunos** da turma, voce pode ver todos os alunos matriculados, com acesso rapido ao perfil de cada um.

A lista exibe:
- Nome completo do aluno
- Numero de matricula
- Status da matricula (Ativa, Transferida, etc.)
- Data de inicio da matricula

:::note
A turma de um aluno e determinada pela **matricula ativa**, nao por um vinculo direto. Para mudar um aluno de turma, utilize a [transferencia entre turmas](matriculas.md#transferencia-entre-turmas).
:::

***

## Periodos de avaliacao da turma

Cada turma pode utilizar um conjunto de periodos de avaliacao (GradingPeriodSet) diferente. Isso permite que turmas do mesmo ano letivo operem com modelos distintos (ex: ensino fundamental em bimestres, ensino medio em trimestres).

### Atribuir periodos de avaliacao

1. Abra a turma desejada
2. Na secao **Configuracoes** ou **Periodos de avaliacao**
3. Selecione o conjunto de periodos desejado (Bimestral, Trimestral ou Semestral)
4. Clique em **Salvar**

:::caution
Se a turma ja possui notas lancadas em um conjunto de periodos, alterar o conjunto pode causar inconsistencias. Faca essa configuracao antes de iniciar o lancamento de notas.
:::

***

## Configuracao de notas da turma

Cada turma pode ter uma configuracao especifica para o sistema de notas:

| Configuracao | Descricao | Padrao |
|--------------|-----------|--------|
| **Escala de notas** | Escala utilizada (0-10, 0-100, conceitos) | 0 a 10 |
| **Nota minima para aprovacao** | Nota necessaria para aprovacao | 6,0 |
| **Casas decimais** | Precisao das notas | 1 |
| **Arredondamento** | Modo de arredondamento | Para cima |
| **Media ponderada** | Se utiliza pesos nas avaliacoes | Sim |
| **Recuperacao** | Se permite nota de recuperacao | Sim |

***

## Perguntas frequentes

**Como transferir um aluno entre turmas?**

A transferencia e feita pelo perfil do estudante, nao pela turma. Acesse o perfil do aluno em **Estudantes**, localize a matricula ativa e utilize a opcao **Transferir**. Veja o passo a passo completo em [Matriculas > Transferencia entre turmas](matriculas.md#transferencia-entre-turmas).

**Existe limite de alunos por turma?**

O campo **Capacidade maxima** e apenas informativo e serve para planejamento. O sistema nao bloqueia matriculas acima desse numero. A gestao do limite fica a criterio da secretaria.

**Posso excluir uma turma que ja possui alunos matriculados?**

Nao. Turmas com matriculas ativas nao podem ser excluidas. Para desativar uma turma, primeiro transfira ou cancele todas as matriculas vinculadas.

**Como saber quantos alunos estao em cada turma?**

Na listagem de turmas (**Gestao academica > Turmas**), o sistema exibe o numero de alunos atualmente matriculados ao lado de cada turma.

***

## Veja tambem

- [Ano letivo](ano-letivo.md) — configurar o ano letivo e periodos de avaliacao
- [Matriculas](matriculas.md) — matricular alunos e realizar transferencias
- [Grade de horarios](grade-de-horarios.md) — configurar os horarios de aula da turma
- [Avaliacoes e notas](../diario-de-classe/avaliacoes-e-notas.md) — lancar notas dos alunos
- [Frequencia](../diario-de-classe/frequencia.md) — registrar presenca dos alunos
- [Alunos](../secretaria/alunos.md) — cadastrar e gerenciar estudantes
