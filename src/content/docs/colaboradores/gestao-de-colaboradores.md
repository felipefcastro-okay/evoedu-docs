---
title: "Gestão de colaboradores"
description: "Guia sobre Gestão de colaboradores no EVO Edu."
sidebar:
  order: 5
---
Gerencie a equipe da sua escola: cadastre, edite e organize professores, coordenadores, secretários e demais colaboradores.

:::note
Apenas usuários com perfil de **Administrador** têm acesso à gestão de colaboradores.
:::

***

## Pré-requisitos

- Acesso ao sistema com perfil de **Administrador**
- Para cadastrar professores: turmas e disciplinas já configuradas (veja [Turmas](../gestao-academica/turmas.md))

***

## Visão geral da tela

Acesse **Colaboradores** no menu lateral. A tela apresenta:

- **Painel de estatísticas** no topo com o total de colaboradores, administradores e professores
- **Duas abas**: **Colaboradores** (lista da equipe) e **Convites** (convites enviados)
- **Filtros**: busca por nome ou e-mail, filtro por cargo e controle de paginação (20, 50, 100 ou todos)

![Painel de estatísticas de colaboradores com totais por cargo](/assets/colaboradores-painel.png)

*Painel de estatísticas de colaboradores*

![Lista de colaboradores com filtros de busca e paginação](/assets/colaboradores-lista-geral.png)

*Lista de colaboradores com filtros e paginação*

***

## Cadastrar colaborador

1. Na aba **Colaboradores**, clique em **Novo Colaborador**
2. Preencha os campos:
   - **Nome completo** (obrigatório)
   - **E-mail** (obrigatório) — deve ser único na escola
   - **Senha** (obrigatório) — mínimo de 6 caracteres
   - **Papéis** (obrigatório) — marque um ou mais cargos nas caixas de seleção

![Formulário de novo colaborador com campos de nome, e-mail, senha e seleção de papéis](/assets/colaboradores-novo-formulario.png)

*Formulário de cadastro de novo colaborador*

:::note
Se o colaborador for um **Professor**, campos adicionais aparecerão para configurar turmas e disciplinas. Veja a página [Configurar professor](configurar-professor.md) para detalhes.
:::

3. Clique em **Criar Colaborador**

:::tip
O colaborador foi cadastrado e já pode acessar o sistema com o e-mail e a senha informados.
:::

***

## Editar colaborador

1. Na lista de colaboradores, clique no nome do colaborador ou no ícone de visualizar (olho)
2. Na página do perfil, altere os campos desejados
3. Para alterar a senha, preencha o campo **Senha** — deixe em branco para manter a senha atual
4. Clique em **Salvar**

:::note
Ao alterar os cargos de um colaborador, as permissões são atualizadas imediatamente. O colaborador verá as mudanças no próximo acesso ou ao atualizar a página.
:::

***

## Excluir colaborador

1. Na lista de colaboradores, clique no nome do colaborador para abrir o perfil
2. Clique no botão **Excluir** na página do perfil
3. Confirme no diálogo de confirmação

:::caution
A exclusão é irreversível. Você não pode excluir sua própria conta. Todos os vínculos do colaborador (turmas, disciplinas, registros de frequência e notas lançadas) serão afetados.
:::

***

## Cargos disponíveis

O sistema possui **12 cargos** que podem ser atribuídos aos colaboradores:

| Cargo | Descrição | Acesso principal |
|-------|-----------|------------------|
| **Administrador** | Acesso completo a todas as funcionalidades | Todos os módulos, configurações e gestão de equipe |
| **Professor** | Diário de classe das turmas atribuídas | Frequência, avaliações e notas das turmas onde leciona |
| **Coordenador pedagógico** | Acompanhamento acadêmico e gestão de turmas | Turmas, matrículas, frequência, notas e relatórios pedagógicos |
| **Coordenador disciplinar** | Gestão disciplinar dos alunos | Ocorrências, acompanhamento comportamental |
| **Secretário(a)** | Matrículas, documentos e atendimento | Cadastro de alunos, matrículas, pré-cadastro, documentos |
| **Orientador educacional** | Acompanhamento do desenvolvimento dos alunos | Dados dos alunos, frequência, desempenho |
| **Psicólogo(a)** | Apoio psicológico e acompanhamento | Dados dos alunos, registro de atendimentos |
| **Nutricionista** | Gestão de alimentação escolar | Dados relevantes da escola |
| **Bibliotecário(a)** | Gestão da biblioteca | Dados relevantes da escola |
| **Auxiliar administrativo** | Apoio às atividades administrativas | Conforme permissões configuradas |
| **Enfermeiro(a)** | Atendimento de saúde | Dados relevantes da escola |
| **Assistente social** | Acompanhamento social dos alunos | Dados dos alunos, registros de acompanhamento |

:::note
Um colaborador pode ter mais de um cargo. Marque todos os cargos que se aplicam nas caixas de seleção. As permissões são combinadas — o colaborador terá acesso a tudo que cada cargo permite.
:::

***

## Buscar e filtrar

- **Busca por texto**: digite o nome ou e-mail na barra de busca — a lista é filtrada em tempo real
- **Filtro por cargo**: selecione um cargo específico no filtro para ver apenas colaboradores daquele perfil
- **Paginação**: escolha quantos registros exibir por página (20, 50, 100 ou todos)

:::note
Combine a busca por texto com o filtro por cargo para encontrar rapidamente um colaborador específico. Por exemplo, busque "Maria" com o filtro "Professor" para encontrar apenas professoras com esse nome.
:::

***

## Solução de problemas

### Colaborador não consegue fazer login

- Verifique se o e-mail cadastrado está correto (sem espaços ou erros de digitação)
- Tente redefinir a senha editando o perfil do colaborador
- Confirme se o colaborador possui ao menos um cargo atribuído
- Se o colaborador foi convidado, verifique se o convite foi aceito na aba **Convites**

### Colaborador não visualiza os módulos esperados

- Verifique os cargos atribuídos no perfil do colaborador
- Confirme as permissões do cargo em **Configurações > Permissões**
- Peça ao colaborador para atualizar a página no navegador (F5 ou Ctrl+R)

### Professor não vê suas turmas

- Verifique se as turmas e disciplinas estão configuradas corretamente no perfil do professor
- Confirme que existem matrículas ativas nas turmas atribuídas
- Veja [Configurar professor](configurar-professor.md) para detalhes

### Não consigo excluir um colaborador

- Você não pode excluir sua própria conta
- Apenas administradores podem excluir colaboradores
- Confirme no diálogo de confirmação que aparece ao clicar em Excluir

***

## Perguntas frequentes

**Como redefinir a senha de um colaborador?**\
Acesse o perfil do colaborador, preencha o campo **Senha** com a nova senha e clique em **Salvar**. A senha anterior será substituída imediatamente.

**O que acontece ao desativar/excluir um colaborador?**\
O colaborador perde o acesso ao sistema imediatamente. Se for professor, suas turmas e disciplinas ficam sem docente atribuído — será necessário designar outro professor. As notas e registros de frequência já lançados são preservados.

**Posso reativar um colaborador excluído?**\
Não. A exclusão é permanente. Será necessário cadastrar o colaborador novamente. Para situações temporárias (como licenças), considere manter o cadastro e apenas ajustar os cargos.

**Qual a diferença entre cadastrar e convidar?**\
O **cadastro direto** cria a conta com e-mail e senha definidos pelo administrador — o colaborador já pode acessar imediatamente. O **convite** envia um e-mail com link para o próprio colaborador criar sua conta e senha. Veja [Convites](convites.md) para detalhes.

***

## Veja também

- [Convites](convites.md) — como convidar novos colaboradores por e-mail
- [Configurar professor](configurar-professor.md) — turmas, disciplinas e permissões de professores
- [Perfis e permissões](../primeiros-passos/perfis-e-permissoes.md) — visão geral dos perfis do sistema
- [Permissões](../configuracoes/permissoes.md) — ajustar permissões por cargo
