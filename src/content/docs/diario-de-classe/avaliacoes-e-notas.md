---
title: "Avaliações e notas"
description: "Guia sobre Avaliações e notas no EVO Edu."
sidebar:
  order: 14
---
O modulo de avaliacoes permite criar atividades avaliativas, lancar notas dos alunos e acompanhar o desempenho academico por periodo. E o centro do sistema de notas do EvoLearn, conectando avaliacoes individuais ao calculo automatico de medias.

:::note
Professores podem criar avaliacoes e lancar notas para as turmas e disciplinas atribuidas a eles. Coordenadores e administradores tem acesso a todas as turmas.
:::

## Pre-requisitos

- O [ano letivo](../gestao-academica/ano-letivo.md) deve estar ativo
- As [turmas](../gestao-academica/turmas.md) devem ter alunos matriculados
- Os [periodos de avaliacao](../gestao-academica/ano-letivo.md#periodos-de-avaliacao-gradingperiodsets) devem estar configurados
- Os professores devem estar [atribuidos as turmas](../gestao-academica/turmas.md#atribuir-professores)
- As disciplinas devem estar cadastradas

***

## Tipos de avaliacao

O EvoLearn suporta cinco tipos de avaliacao, cada um com finalidade e peso distintos:

| Tipo | Descricao | Uso tipico |
|------|-----------|------------|
| **Prova** | Avaliacao formal com data agendada | Avaliacoes bimestrais, provas parciais |
| **Trabalho** | Atividade de pesquisa, projeto ou producao | Trabalhos em grupo, pesquisas, TCC |
| **Participacao** | Avaliacao do engajamento do aluno em sala | Participacao em debates, perguntas, atividades |
| **Simulado** | Prova no formato de vestibular ou exame externo | Preparacao para ENEM, vestibular |
| **Atividade em sala** | Exercicios e tarefas realizadas em aula | Listas de exercicios, producoes de texto |

:::note
O administrador pode configurar pesos diferentes para cada tipo de avaliacao por turma. Por exemplo: Provas com peso 3, Trabalhos com peso 2 e Participacao com peso 1.
:::

***

## Criar avaliacao

### Passo a passo

1. Acesse **Diario de classe > Avaliacoes**
2. Clique em **Nova avaliacao**
3. Preencha os campos:

| Campo | Obrigatorio | Descricao | Exemplo |
|-------|:-----------:|-----------|---------|
| **Titulo** | Sim | Nome da avaliacao | Prova 1 - Equacoes |
| **Descricao** | Nao | Detalhes sobre o conteudo | Equacoes do 1o e 2o grau |
| **Disciplina** | Sim | Disciplina avaliada | Matematica |
| **Turma** | Sim | Turma dos alunos | 9o Ano A |
| **Periodo de avaliacao** | Nao | Bimestre, trimestre ou semestre | 1o Bimestre |
| **Nota maxima** | Sim | Valor maximo da avaliacao | 10 |
| **Peso** | Sim | Peso da avaliacao no calculo da media | 2 |
| **Data** | Nao | Data de aplicacao da avaliacao | 15/03/2026 |

4. Clique em **Salvar**

:::tip
Ao criar uma avaliacao, o sistema pre-cria automaticamente os registros de nota (em branco) para todos os alunos matriculados na turma. Isso garante que nenhum aluno seja esquecido no lancamento.
:::

***

## Lancar notas

![Tela de gestao de notas com avaliacoes e lancamento por aluno](/assets/notas-gestao.png)

*Gestao de avaliacoes e lancamento de notas*

### Passo a passo

1. Acesse **Diario de classe > Avaliacoes**
2. Localize a avaliacao desejada na lista
3. Clique na avaliacao para abrir a tela de lancamento
4. Para cada aluno, preencha:

| Campo | Descricao |
|-------|-----------|
| **Nota** | Valor obtido pelo aluno (0 ate a nota maxima) |
| **Comentario** | Observacao individual do professor (opcional) |
| **Ausente** | Marque se o aluno faltou na avaliacao |
| **Isento** | Marque se o aluno esta dispensado desta avaliacao |
| **Motivo da isencao** | Justificativa da isencao (obrigatorio se isento) |

5. Clique em **Salvar**

:::caution
Notas acima da nota maxima da avaliacao nao sao permitidas. Se a avaliacao tem nota maxima 10, o sistema nao aceitara valores acima de 10.
:::

### Aluno ausente na avaliacao

Se o aluno faltou a avaliacao:

1. Marque a opcao **Ausente** no registro do aluno
2. A nota ficara em branco e nao sera considerada no calculo da media
3. Se o aluno fizer avaliacao substitutiva, remova a marcacao de ausente e lance a nota normalmente

### Aluno isento

Alunos podem ser isentos de avaliacoes especificas (ex: alunos com necessidades especiais, transferidos no meio do periodo):

1. Marque a opcao **Isento**
2. Informe o motivo da isencao
3. A avaliacao nao sera considerada no calculo da media do aluno

***

## Media do periodo

A media do periodo e calculada automaticamente com base nas avaliacoes lancadas e seus respectivos pesos.

### Formula de calculo

A formula padrao utiliza **media ponderada**:

```
Media = (Nota1 x Peso1 + Nota2 x Peso2 + ...) / (Peso1 + Peso2 + ...)
```

**Exemplo**: se um aluno tem:
- Prova 1 (peso 3): nota 8,0
- Trabalho 1 (peso 2): nota 7,0
- Participacao (peso 1): nota 9,0

Media = (8,0 x 3 + 7,0 x 2 + 9,0 x 1) / (3 + 2 + 1) = (24 + 14 + 9) / 6 = **7,8**

### Configuracoes da media

O administrador pode configurar por turma:

| Configuracao | Descricao | Padrao |
|--------------|-----------|--------|
| **Escala de notas** | 0-10, 0-100 ou conceitos | 0 a 10 |
| **Nota minima** | Nota para aprovacao | 6,0 |
| **Casas decimais** | Precisao do arredondamento | 1 |
| **Arredondamento** | Modo de arredondamento | Para cima |
| **Media ponderada** | Usar pesos nas avaliacoes | Sim |
| **Recuperacao** | Permitir nota de recuperacao | Sim |
| **Modo de recuperacao** | Como a recuperacao afeta a media | Substitui se maior |

:::note
As configuracoes de nota sao definidas por turma. Turmas diferentes podem ter escalas e regras distintas. Veja [Turmas > Configuracao de notas](../gestao-academica/turmas.md#configuracao-de-notas-da-turma).
:::

***

## Visualizar notas por aluno

Para consultar as notas de um aluno especifico:

1. Acesse o perfil do aluno em **Estudantes**
2. Navegue ate a aba **Notas** ou **Boletim**
3. Selecione o periodo desejado
4. O sistema exibe todas as avaliacoes com as respectivas notas e a media calculada

***

## Visao geral por turma

Na tela de avaliacoes, voce pode visualizar o panorama completo de notas de uma turma:

- Lista de todas as avaliacoes do periodo
- Media de cada avaliacao (nota media da turma)
- Distribuicao de notas
- Alunos com nota abaixo da media minima

***

## Perguntas frequentes

**Como alterar uma nota ja lancada?**

Abra a avaliacao, localize o aluno e altere a nota. Ao salvar, o sistema atualiza automaticamente a media do periodo. O historico da alteracao fica registrado (quem alterou e quando).

**O aluno faltou a prova, como registrar?**

Marque o aluno como **Ausente** na avaliacao. A nota ficara em branco e nao afetara o calculo da media. Se a escola aplicar prova substitutiva, remova a marcacao de ausente e lance a nota da substitutiva.

**Posso excluir uma avaliacao depois de lancar notas?**

Sim, mas com cautela. Ao excluir uma avaliacao, todas as notas vinculadas serao removidas e as medias recalculadas. Essa operacao e registrada no historico.

**As notas ficam visiveis para os alunos e responsaveis?**

Depende da configuracao da turma. O campo "Mostrar nota ao aluno" pode ser ativado ou desativado pelo administrador. Quando ativado, as notas aparecem no perfil do aluno e no boletim.

***

## Veja tambem

- [Boletim escolar](boletim-escolar.md) — visualizar e exportar boletins com notas consolidadas
- [Turmas](../gestao-academica/turmas.md) — configurar turmas e pesos de avaliacao
- [Ano letivo](../gestao-academica/ano-letivo.md) — periodos de avaliacao
- [Frequencia](frequencia.md) — frequencia impacta a aprovacao junto com as notas
