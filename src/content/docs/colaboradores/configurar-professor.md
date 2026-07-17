---
title: "Configurar professor"
description: "Guia sobre Configurar professor no EVO Edu."
sidebar:
  order: 7
---
Ao cadastrar ou editar um professor, você configura quais turmas e disciplinas ele leciona e quais turmas ele pode visualizar no sistema. Esta configuração é fundamental para que o professor tenha acesso correto ao diário de classe, podendo lançar frequência e notas apenas nas turmas e disciplinas onde está atribuído.

:::note
Essa configuração aparece apenas quando o cargo selecionado é **Professor**. Se o colaborador não possui este cargo, a seção de turmas e disciplinas não será exibida.
:::

***

## Pré-requisitos

- Acesso ao sistema com perfil de **Administrador**
- Turmas já cadastradas no sistema (veja [Turmas](../gestao-academica/turmas.md))
- Disciplinas configuradas no currículo da escola (veja [Currículo](../configuracoes/curriculo.md))
- O colaborador deve ter o cargo de **Professor** atribuído

***

## Atribuir turmas e disciplinas

A seção **Turmas e Disciplinas** define onde o professor leciona. Cada associação vincula o professor a uma combinação específica de turma e disciplina.

1. Acesse **Colaboradores** e clique no professor desejado (ou crie um novo com o cargo **Professor**)

![Perfil de um professor com dados pessoais e ações disponíveis](/assets/colaboradores-perfil-professor.png)

*Perfil do professor*

2. Na seção **Turmas e Disciplinas**, selecione:
   - A **turma** (ex: 5º Ano A)
   - A **disciplina** (ex: Matemática)
3. Clique em **Adicionar**
4. Repita para cada combinação de turma e disciplina
5. Clique em **Salvar**

Cada associação aparece como uma etiqueta mostrando a turma e a disciplina.

![Seção de turmas e disciplinas do professor com associações cadastradas e acesso a turmas](/assets/colaboradores-professor-turmas-disciplinas.png)

*Turmas e disciplinas atribuídas ao professor*

### Cenários comuns

**Professor em múltiplas turmas com a mesma disciplina**\
Um professor de Matemática que leciona no 5º Ano A, 5º Ano B e 6º Ano A deve ter três associações: Matemática + 5º Ano A, Matemática + 5º Ano B e Matemática + 6º Ano A.

**Professor com múltiplas disciplinas na mesma turma**\
Um professor polivalente que leciona Português e Matemática no 3º Ano A deve ter duas associações: Português + 3º Ano A e Matemática + 3º Ano A.

**Disciplina compartilhada entre professores**\
Dois professores podem lecionar a mesma disciplina em turmas diferentes, ou até na mesma turma em horários distintos. Basta atribuir a mesma combinação de turma e disciplina a ambos.

***

### Remover associação

Clique no **X** na etiqueta da associação que deseja remover.

:::caution
Se o professor já tiver aulas agendadas na grade de horários para essa turma e disciplina, o sistema exibirá um alerta de conflito. Você pode forçar a remoção, mas as aulas serão desvinculadas do professor na grade.
:::

***

## Configurar acesso a turmas

A seção **Acesso a Turmas (Visualização)** define quais turmas o professor pode ver no sistema (alunos, frequência, notas, etc.), além das turmas onde leciona.

### Acesso a todas as turmas

1. Marque a opção **Acesso a todas as turmas**
2. O professor poderá visualizar dados de qualquer turma da escola

:::note
Esta opção é útil para professores que exercem papel de coordenação ou que precisam acompanhar o desempenho geral dos alunos.
:::

### Acesso a turmas específicas

1. Desmarque a opção **Acesso a todas as turmas**
2. Marque as turmas que o professor pode visualizar
3. Clique em **Salvar**

:::note
O acesso a turmas é de **visualização**. O professor só pode lançar notas e frequência nas turmas e disciplinas onde está atribuído como docente. Turmas de visualização permitem apenas consultar dados.
:::

***

## Verificar conflitos de horário

Ao remover uma associação de turma e disciplina de um professor que já tem aulas na grade:

1. O sistema verifica automaticamente se há aulas agendadas
2. Se houver conflitos, exibe:
   - Nome da turma
   - Nome da disciplina
   - Quantidade de aulas afetadas
3. Você pode:
   - **Cancelar** — manter a associação e revisar a grade antes
   - **Forçar remoção** — remover a associação e desvincular o professor das aulas na grade

:::caution
Ao forçar a remoção, as aulas na grade ficarão sem professor atribuído. Lembre-se de atribuir outro professor depois em [Grade de horários](../gestao-academica/grade-de-horarios.md).
:::

***

## Impacto em notas e frequência

As configurações de turmas e disciplinas afetam diretamente o que o professor pode fazer no diário de classe:

| Ação | Onde é possível |
|------|----------------|
| Lançar frequência | Apenas nas turmas e disciplinas onde está atribuído |
| Criar avaliações | Apenas nas turmas e disciplinas onde está atribuído |
| Lançar notas | Apenas nas turmas e disciplinas onde está atribuído |
| Visualizar alunos | Turmas atribuídas + turmas de visualização |
| Visualizar notas de outros professores | Apenas nas turmas de visualização configuradas |

:::caution
**Ao remover um professor de uma turma/disciplina:**
- As notas já lançadas pelo professor são **preservadas** no sistema
- Os registros de frequência já feitos são **preservados**
- O professor perde o acesso para lançar novos registros naquela turma/disciplina
- Se houver aulas na grade de horários, elas ficarão sem professor atribuído
:::

***

## Perguntas frequentes

**O que acontece se um professor é removido do sistema?**\
As notas e registros de frequência já lançados são preservados. As aulas na grade de horários ficarão sem professor atribuído. Será necessário designar outro professor para as turmas e disciplinas.

**Um professor pode ser atribuído a turmas de anos letivos diferentes?**\
As atribuições são sempre referentes ao ano letivo ativo. Ao mudar de ano letivo, as atribuições devem ser reconfiguradas.

**Como resolver conflitos de horário entre professores?**\
Se dois professores estão atribuídos à mesma turma e disciplina, a grade de horários permite distribuir as aulas entre eles em horários diferentes. Acesse [Grade de horários](../gestao-academica/grade-de-horarios.md) para organizar a distribuição.

**Posso configurar um professor antes de ter turmas cadastradas?**\
Não. As turmas e disciplinas devem existir no sistema antes de serem atribuídas ao professor. Configure primeiro as turmas em [Turmas](../gestao-academica/turmas.md) e o currículo em [Currículo](../configuracoes/curriculo.md).

***

## Veja também

- [Gestão de colaboradores](gestao-de-colaboradores.md) — cadastrar e gerenciar a equipe
- [Turmas](../gestao-academica/turmas.md) — criar e configurar turmas
- [Grade de horários](../gestao-academica/grade-de-horarios.md) — organizar as aulas na semana
- [Frequência](../diario-de-classe/frequencia.md) — como funciona o lançamento de frequência
- [Avaliações e notas](../diario-de-classe/avaliacoes-e-notas.md) — como funcionam avaliações e lançamento de notas
- [Currículo](../configuracoes/curriculo.md) — configurar disciplinas disponíveis
