---
title: "Perfis e permissões"
description: "Guia sobre Perfis e permissões no EVO Edu."
sidebar:
  order: 4
---
O EvoLearn utiliza um sistema de perfis para controlar o acesso às funcionalidades. Cada colaborador recebe um ou mais cargos que determinam quais módulos e ações estão disponíveis no sistema. Esta página detalha cada perfil e como gerenciar permissões.

:::note
Apenas usuários com perfil de **Administrador** podem atribuir cargos e ajustar permissões.
:::

***

## Pré-requisitos

- Acesso ao sistema com perfil de Administrador
- Colaboradores cadastrados no sistema (veja [Gestão de colaboradores](../colaboradores/gestao-de-colaboradores.md))

***

## Perfis disponíveis

### Administrador

Acesso completo a todas as funcionalidades do sistema, incluindo configurações, gestão de equipe e relatórios.

- Gerenciamento de usuários e permissões
- Configurações gerais da escola
- Acesso a todos os módulos sem restrição
- Visualização de relatórios e indicadores
- Gestão financeira e acadêmica

:::caution
Recomendamos ter ao menos **dois administradores** cadastrados para garantir que o sistema possa ser gerenciado em caso de ausência de um deles.
:::

### Coordenador pedagógico

Responsável pelo acompanhamento acadêmico e pela organização pedagógica da escola.

- Gestão acadêmica (turmas, matrículas, horários)
- Acompanhamento de frequência e notas de todas as turmas
- Visualização de relatórios pedagógicos
- Gestão do calendário escolar

### Coordenador disciplinar

Responsável pela gestão disciplinar e acompanhamento comportamental dos alunos.

- Registro e acompanhamento de ocorrências disciplinares
- Visualização de dados das turmas
- Comunicação com responsáveis sobre questões disciplinares

### Professor

Acesso focado no diário de classe das turmas e disciplinas onde está atribuído como docente.

- Lançamento de frequência diária
- Criação de avaliações e lançamento de notas
- Visualização dos alunos das turmas atribuídas
- Acesso a turmas de visualização configuradas pelo administrador

:::note
O professor só pode lançar notas e frequência nas turmas e disciplinas onde está atribuído. Para turmas de visualização, o acesso é apenas de leitura. Veja [Configurar professor](../colaboradores/configurar-professor.md).
:::

### Secretário(a)

Responsável pelo atendimento, matrículas e documentação da escola.

- Cadastro e matrícula de alunos
- Gestão de pré-cadastros e admissões
- Emissão de documentos e contratos
- Consulta ao histórico escolar

### Financeiro

Responsável pelo controle financeiro da instituição.

- Gestão de planos e mensalidades
- Controle de faturas e pagamentos
- Registro de despesas e orçamento
- Relatórios financeiros

### Orientador educacional

Acompanhamento do desenvolvimento acadêmico e socioemocional dos alunos.

- Acesso a dados dos alunos e turmas
- Registro de atendimentos e acompanhamentos
- Visualização de frequência e desempenho

### Psicólogo(a)

Apoio psicológico e acompanhamento dos alunos.

- Acesso a dados dos alunos
- Registro de atendimentos

### Nutricionista

Gestão da alimentação escolar.

- Acesso a dados relevantes da escola

### Bibliotecário(a)

Gestão da biblioteca e acervo da escola.

- Acesso a dados relevantes da escola

### Enfermeiro(a)

Atendimento de saúde na escola.

- Acesso a dados relevantes da escola

### Auxiliar administrativo

Apoio às atividades administrativas da escola.

- Acesso conforme permissões configuradas pelo administrador

### Assistente social

Acompanhamento social dos alunos e famílias.

- Acesso a dados dos alunos
- Registro de acompanhamentos sociais

***

## Tabela resumo de permissões

| Perfil | Acadêmico | Diário de classe | Secretaria | Financeiro | Configurações | Equipe |
|--------|-----------|------------------|------------|------------|---------------|--------|
| Administrador | Total | Total | Total | Total | Total | Total |
| Coord. pedagógico | Total | Visualização | Parcial | — | — | — |
| Coord. disciplinar | Parcial | Visualização | — | — | — | — |
| Professor | Turmas atribuídas | Turmas atribuídas | — | — | — | — |
| Secretário(a) | Parcial | — | Total | — | — | — |
| Financeiro | — | — | — | Total | — | — |
| Orientador | Visualização | Visualização | Visualização | — | — | — |
| Demais cargos | — | — | — | — | — | — |

:::note
"Total" significa acesso completo ao módulo. "Parcial" significa acesso a funcionalidades específicas. "—" indica sem acesso padrão (pode ser concedido via permissões personalizadas).
:::

***

## Como atribuir perfis

### Ao cadastrar um colaborador

1. Acesse **Colaboradores** > **Novo Colaborador**
2. Na seção **Papéis**, marque um ou mais cargos nas caixas de seleção
3. Clique em **Criar Colaborador**

### Ao enviar um convite

1. Acesse **Colaboradores** > aba **Convites** > **Convidar**
2. Na seção **Cargos**, marque os cargos desejados
3. Clique em **Enviar convite**

### Alterar cargos de um colaborador existente

1. Acesse **Colaboradores** e clique no nome do colaborador
2. Na página do perfil, marque ou desmarque os cargos desejados
3. Clique em **Salvar**

:::caution
Ao remover o cargo de **Professor**, as atribuições de turmas e disciplinas serão perdidas. Verifique se não há aulas na grade de horários antes de remover.
:::

***

## Permissões personalizadas

Além dos perfis padrão, administradores podem ajustar as permissões de cada cargo em **Configurações > Permissões**, habilitando ou desabilitando funcionalidades específicas conforme a necessidade da escola.

As permissões personalizadas permitem:

- Conceder acesso a módulos que o cargo não possui por padrão
- Restringir funcionalidades específicas dentro de um módulo
- Criar combinações de acesso adequadas à estrutura da escola

Para detalhes sobre a configuração de permissões, veja [Permissões](../configuracoes/permissoes.md).

***

## Perguntas frequentes

**Um colaborador pode ter mais de um cargo?**\
Sim. Marque todos os cargos que se aplicam. O colaborador terá as permissões combinadas de todos os cargos atribuídos.

**O que acontece se eu remover todos os cargos de um colaborador?**\
O colaborador continuará podendo fazer login, mas não terá acesso a nenhuma funcionalidade do sistema. Recomendamos atribuir ao menos um cargo.

**As permissões personalizadas se aplicam a todos os colaboradores do mesmo cargo?**\
Sim. As permissões configuradas em **Configurações > Permissões** afetam todos os colaboradores que possuem aquele cargo.

**Como sei quais permissões um colaborador possui?**\
Acesse o perfil do colaborador em **Colaboradores** e verifique os cargos atribuídos. Em seguida, consulte as permissões do cargo em **Configurações > Permissões**.

***

## Veja também

- [Gestão de colaboradores](../colaboradores/gestao-de-colaboradores.md) — cadastrar e gerenciar a equipe
- [Convites](../colaboradores/convites.md) — convidar novos colaboradores por e-mail
- [Configurar professor](../colaboradores/configurar-professor.md) — turmas e disciplinas de professores
- [Permissões](../configuracoes/permissoes.md) — ajustar permissões personalizadas por cargo
