---
title: "Permissões"
description: "Guia sobre Permissões no EVO Edu."
sidebar:
  order: 30
---
Controle o que cada perfil de usuário pode fazer no sistema através de uma matriz de permissões. Este módulo permite personalizar o acesso de cada perfil aos recursos do EvoLearn, garantindo que cada usuário veja e faça apenas o que é necessário para sua função.

:::note
Apenas usuários com perfil de **Administrador** têm acesso a esta configuração. Você só pode editar permissões de perfis abaixo do seu nível de acesso.
:::

## Pré-requisitos

- Ter um perfil com nível de **Administrador** (70) ou superior
- Compreender as funções de cada perfil na escola antes de alterar permissões

***

## Entender a matriz de permissões

![Matriz de permissoes com perfis, recursos e acoes configuraveis](/assets/configuracoes-permissoes.png)

*Matriz de permissoes por perfil*

A tela de permissões apresenta uma matriz com:

- **Linhas** — recursos do sistema (Alunos, Turmas, Notas, Frequência, Financeiro, etc.)
- **Colunas** — ações possíveis (Visualizar, Criar, Editar, Excluir, Gerenciar, Publicar, Exportar, etc.)
- **Células** — checkbox indicando se o perfil tem ou não acesso àquela combinação

Os recursos são agrupados por módulo (Acadêmico, Financeiro, Pessoas, etc.) para facilitar a navegação.

### Exemplos de combinações de permissão

| Perfil | Recurso | Visualizar | Criar | Editar | Excluir |
|--------|---------|:----------:|:-----:|:------:|:-------:|
| **Professor** | Notas | Sim | Sim | Sim | Não |
| **Professor** | Turmas | Sim | Não | Não | Não |
| **Secretário(a)** | Alunos | Sim | Sim | Sim | Não |
| **Secretário(a)** | Financeiro | Sim | Sim | Sim | Não |
| **Coordenador** | Avaliações | Sim | Sim | Sim | Sim |

:::note
Esses são exemplos dos valores padrão. Você pode personalizar cada combinação conforme as necessidades da escola.
:::

***

## Editar permissões de um perfil

1. Acesse **Configurações > Permissões**
2. Selecione o perfil desejado na barra lateral (ex: **Professor**, **Secretário(a)**)
3. Marque ou desmarque as permissões desejadas
4. Clique em **Salvar**

:::note
Permissões alteradas em relação ao padrão do sistema são destacadas visualmente. Use a busca para encontrar rapidamente um recurso específico.
:::

***

## Verificar alterações

Para ver o que foi customizado em relação ao padrão:

1. Clique em **Mostrar diferenças**
2. O painel exibe todas as permissões que foram modificadas para o perfil selecionado

Isso facilita auditar quais personalizações foram feitas e decidir se devem ser mantidas ou revertidas.

***

## Restaurar padrões

### Restaurar um perfil

1. Selecione o perfil na barra lateral
2. Clique em **Restaurar padrão**
3. Confirme a ação

Isso reverte todas as permissões do perfil para os valores originais do sistema.

### Restaurar todos os perfis

1. Clique em **Restaurar todos**
2. Confirme a ação

:::caution
Restaurar permissões afeta imediatamente o acesso dos usuários com aquele perfil. Verifique com a equipe antes de fazer alterações amplas. Não é possível desfazer essa ação — se necessário, reconfigure manualmente.
:::

***

## Hierarquia de perfis

O sistema possui uma hierarquia que impede escalação de privilégios:

| Perfil | Nível | Pode editar permissões de |
|--------|:-----:|--------------------------|
| **Super Admin** | 100 | Todos os perfis abaixo |
| **Proprietário da organização** | 90 | Nível 80 e abaixo |
| **Admin da organização** | 80 | Nível 70 e abaixo |
| **Administrador** | 70 | Nível 60 e abaixo |
| **Coordenador pedagógico** | 60 | Nível 50 e abaixo |
| **Professor** | 50 | — |
| **Secretário(a)** | 40 | — |
| **Aluno** | 10 | — |

Você só pode editar permissões de perfis com nível **inferior** ao seu.

***

## Configurações comuns por tipo de escola

### Escola com coordenação forte

- **Coordenador** com permissão de Gerenciar em Avaliações e Notas
- **Professor** com permissão apenas de Criar e Editar notas (sem Excluir)
- **Secretário(a)** sem acesso ao módulo de Notas

### Escola com secretaria autônoma

- **Secretário(a)** com permissões amplas em Alunos, Matrículas e Financeiro
- **Coordenador** focado apenas em Notas, Frequência e Avaliações
- **Professor** com acesso restrito ao diário de classe

### Escola com acesso aberto para professores

- **Professor** com permissão de Visualizar em Alunos, Turmas e Frequência
- **Professor** com permissão de Criar e Editar em Notas e Avaliações
- **Professor** com permissão de Exportar relatórios

:::note
Comece com as permissões padrão do sistema e ajuste conforme as necessidades. É mais seguro liberar permissões gradualmente do que restringir depois que os usuários já se acostumaram com o acesso.
:::

***

## Perguntas frequentes

**Um professor perdeu acesso a uma funcionalidade. Como resolver?**
Acesse **Configurações > Permissões**, selecione o perfil **Professor** e verifique se a permissão correspondente está marcada. Use a busca para localizar o recurso rapidamente.

**Posso criar perfis personalizados?**
O sistema possui perfis pré-definidos com hierarquia fixa. Não é possível criar novos perfis, mas você pode personalizar amplamente as permissões de cada perfil existente.

**As mudanças de permissão são aplicadas imediatamente?**
Sim. Assim que você salvar, os usuários com aquele perfil terão o acesso atualizado na próxima ação que realizarem no sistema.

**Como saber quais permissões foram alteradas?**
Clique em **Mostrar diferenças** para ver todas as permissões que diferem do padrão do sistema para o perfil selecionado. Permissões modificadas também são destacadas visualmente na matriz.

***

## Veja também

- [Perfis e permissões](../primeiros-passos/perfis-e-permissoes.md) — visão geral dos perfis disponíveis
- [Gestão de funcionários](../gestao-pessoas/funcionarios.md) — atribuir perfis aos usuários
