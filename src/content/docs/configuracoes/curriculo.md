---
title: "Currículo e disciplinas"
description: "Guia sobre Currículo e disciplinas no EVO Edu."
sidebar:
  order: 28
---
Gerencie as disciplinas da escola e vincule-as ao currículo base da BNCC (Base Nacional Comum Curricular). Este módulo permite configurar todas as disciplinas que a escola oferece, associando-as às áreas de conhecimento oficiais.

:::note
Apenas usuários com perfil de **Administrador** têm acesso a esta configuração.
:::

## Pré-requisitos

- Ter um perfil com nível de **Administrador** ou superior
- Conhecer a grade curricular da escola para cadastrar as disciplinas corretamente

***

## Consultar o currículo base

O currículo base traz as disciplinas e séries definidas pela BNCC como referência nacional:

1. Acesse **Configurações > Currículo**
2. Na aba **Currículo Base**, consulte:
   - **Disciplinas base** — organizadas por área do conhecimento
   - **Séries base** — níveis de ensino definidos pela BNCC

As áreas do conhecimento da BNCC são:

| Área | Disciplinas incluídas |
|------|----------------------|
| **Linguagens** | Língua Portuguesa, Arte, Educação Física, Língua Inglesa |
| **Matemática** | Matemática |
| **Ciências da Natureza** | Ciências |
| **Ciências Humanas** | Geografia, História |

:::note
Os dados do currículo base são de referência nacional e não podem ser editados. Eles servem como ponto de partida para a criação das disciplinas da escola.
:::

***

## Gerenciar disciplinas da escola

![Tela de configuracao de curriculo com disciplinas da escola e vinculo com a BNCC](/assets/configuracoes-curriculo.png)

*Configuracao de curriculo e disciplinas*

1. Na aba **Disciplinas da Escola**, visualize todas as disciplinas cadastradas
2. Use a barra de busca para filtrar por nome

### Criar disciplina

1. Clique em **Nova disciplina**
2. Preencha:

| Campo | Obrigatório | Descrição |
|-------|:-----------:|-----------|
| **Nome** | Sim | Nome da disciplina (ex: Matemática, História, Robótica) |
| **Área do conhecimento** | Não | Área da BNCC correspondente |
| **Disciplina base** | Não | Vínculo com uma disciplina do currículo BNCC |
| **Cor** | Não | Cor de identificação visual no sistema |

3. Clique em **Salvar**

#### Exemplos de disciplinas personalizadas

Além das disciplinas do currículo base, você pode criar disciplinas próprias da escola:

- **Robótica** — vinculada à área de Matemática ou sem vínculo
- **Educação Financeira** — vinculada à área de Matemática
- **Música** — vinculada à área de Linguagens (Arte)
- **Empreendedorismo** — sem vínculo com a BNCC
- **Redação** — vinculada à área de Linguagens (Língua Portuguesa)
- **Programação** — sem vínculo com a BNCC

:::note
Disciplinas personalizadas sem vínculo com a BNCC funcionam normalmente no sistema. O vínculo é opcional e serve para organização e relatórios por área do conhecimento.
:::

### Cores das disciplinas

A cor da disciplina aparece em grades de horário, boletins e relatórios. O sistema oferece 10 cores pré-definidas, ou você pode digitar um código hexadecimal personalizado.

| Dica | Descrição |
|------|-----------|
| **Cores contrastantes** | Use cores distintas entre disciplinas para facilitar a identificação visual na grade |
| **Padrão por área** | Considere usar tons similares para disciplinas da mesma área (ex: tons de azul para Linguagens) |
| **Acessibilidade** | Evite cores muito claras que podem ser difíceis de ler em fundos brancos |

### Editar disciplina

1. Clique no ícone de edição ao lado da disciplina
2. Altere os campos desejados
3. Clique em **Salvar**

### Excluir disciplina

1. Clique no ícone de exclusão ao lado da disciplina
2. Confirme no diálogo de confirmação

:::caution
Ao excluir uma disciplina, ela será desvinculada de turmas e avaliações que a utilizam. Verifique se a disciplina não está em uso antes de excluir.
:::

***

## Perguntas frequentes

**Posso criar disciplinas que não existem na BNCC?**
Sim. Disciplinas como Robótica, Empreendedorismo ou Programação podem ser criadas sem vínculo com o currículo base. Elas funcionam normalmente em turmas, avaliações e boletins.

**O que acontece se eu excluir uma disciplina em uso?**
A disciplina será desvinculada das turmas e avaliações onde está sendo utilizada. Dados de notas já lançados são preservados, mas a disciplina não aparecerá mais em novos lançamentos.

**Posso alterar a cor de uma disciplina depois?**
Sim. Edite a disciplina e altere a cor a qualquer momento. A nova cor será refletida automaticamente em grades de horário e relatórios.

**Qual a diferença entre disciplina base e disciplina da escola?**
A disciplina base vem do currículo BNCC (referência nacional, não editável). A disciplina da escola é a que você cria e personaliza, podendo ou não ser vinculada a uma base.

***

## Veja também

- [Turmas](../gestao-academica/turmas.md) — como vincular disciplinas às turmas
- [Avaliações e notas](../diario-de-classe/avaliacoes-e-notas.md) — avaliações por disciplina
- [Boletins](boletins.md) — como as disciplinas aparecem no boletim
