---
title: "Pré-cadastro"
description: "Guia sobre Pré-cadastro no EVO Edu."
sidebar:
  order: 17
---
O pre-cadastro permite que responsaveis preencham os dados do aluno online antes da matricula. A secretaria recebe, analisa e converte o pre-cadastro em um estudante matriculado. Essa funcionalidade agiliza o processo de admissao e reduz o trabalho manual da secretaria.

:::note
Acesse **Pre-cadastros** no menu lateral (secao **Administracao**) ou clique em **Pre-Cadastros** na tela de Estudantes.
:::

## Pre-requisitos

- Perfil com permissao de **Administrador** ou **Secretaria**
- Pelo menos um [ano letivo](../gestao-academica/ano-letivo.md) e uma [turma](../gestao-academica/turmas.md) cadastrados para a conversao

***

## Como funciona

![Painel de pre-cadastro com estatisticas, link do formulario e lista de solicitacoes](/assets/pre-cadastro-painel.png)

*Painel de gestao de pre-cadastros*

1. A escola compartilha o **link do formulario** com os responsaveis
2. O responsavel preenche os dados do aluno em um formulario de 5 etapas
3. A secretaria recebe o pre-cadastro e analisa
4. Aprovando, converte o pre-cadastro em estudante matriculado

***

## Gerenciar pre-cadastros

![Tela de pre-cadastros com link do formulario, estatisticas e lista de solicitacoes](/assets/pre-cadastro-lista.png)

*Gestao de pre-cadastros com link publico e estatisticas*

A tela apresenta:

- **Link do formulario** — URL publica para compartilhar com responsaveis (com botao de copiar)
- **Painel de estatisticas** — total, pendentes, aprovados, convertidos e rejeitados
- **Filtros** — busca por nome, e-mail ou CPF e filtro por status
- **Tabela** com colunas: Nome, CPF, Telefone, Responsavel, Status, Data e Acoes

### Compartilhar o link

1. Na secao **Link do formulario**, clique no icone de copiar ao lado da URL
2. Envie o link para os responsaveis por WhatsApp, e-mail ou outro canal

:::note
Cada escola tem um link unico com um codigo de acesso. O codigo garante que apenas pessoas autorizadas acessem o formulario da sua escola.
:::

### Regenerar codigo de acesso

Se precisar invalidar o link anterior (por exemplo, se foi compartilhado indevidamente):

1. Na secao **Link do formulario**, clique no botao de **regenerar** (icone de atualizar)
2. Um novo codigo de acesso sera gerado
3. O link anterior deixa de funcionar imediatamente
4. Compartilhe o novo link com os responsaveis

:::caution
Ao regenerar o codigo, todos os links anteriores param de funcionar. Certifique-se de enviar o novo link para todos os responsaveis que ainda precisam preencher o formulario.
:::

***

## Status dos pre-cadastros

| Status | Descricao |
|--------|-----------|
| **Pendente** | Formulario enviado, aguardando analise da secretaria |
| **Em Analise** | Secretaria esta revisando os dados |
| **Aprovado** | Dados verificados, pronto para conversao |
| **Convertido** | Pre-cadastro ja foi transformado em estudante matriculado |
| **Rejeitado** | Pre-cadastro recusado (com motivo) |

***

## Analisar um pre-cadastro

1. Na lista de pre-cadastros, clique em **Ver detalhes** (icone de olho)
2. Revise os dados pessoais, endereco, responsavel e documentos enviados
3. Altere o status conforme a analise:
   - **Em Analise** — marque quando iniciar a verificacao
   - **Aprovado** — dados corretos, pronto para converter
   - **Rejeitado** — informe o motivo da recusa

:::note
Voce pode adicionar notas de revisao ao alterar o status para documentar a analise.
:::

***

## Converter em estudante

Apos aprovar o pre-cadastro:

1. Clique em **Converter** no pre-cadastro aprovado
2. Selecione a **turma** e o **ano letivo** de destino
3. Confirme a conversao

O sistema automaticamente:

- Cria o cadastro do **estudante** com todos os dados do formulario
- Cria a **matricula** na turma selecionada
- Cadastra o **responsavel** (se informado) e vincula ao estudante
- Transfere os **documentos** enviados para o perfil do aluno
- Marca o pre-cadastro como **Convertido**

:::tip
O estudante esta pronto! Acesse o perfil em **Estudantes** para complementar dados ou vincular mais responsaveis.
:::

:::caution
Pre-cadastros ja convertidos nao podem ser excluidos. O estudante criado aparece na lista de **Estudantes**.
:::

***

## O que o responsavel preenche

O formulario publico tem 5 etapas:

### Etapa 1: Dados Pessoais

- Nome completo, e-mail, CPF, RG
- Telefone, data de nascimento, sexo
- Nome social, nacionalidade, naturalidade, tipo sanguineo

### Etapa 2: Endereco

- CEP, rua, numero, complemento
- Bairro, cidade, estado

### Etapa 3: Responsavel

- Nome do responsavel, e-mail, CPF, telefone
- Grau de parentesco

### Etapa 4: Documentos

- Upload de ate 10 documentos (PDF, PNG, JPG)

### Etapa 5: Confirmacao

- Consentimento para tratamento de dados (LGPD, obrigatorio)
- Autorizacao de comunicacao (opcional)

:::note
O formulario detecta automaticamente CPF e e-mail duplicados para evitar cadastros repetidos.
:::

***

## Solucao de problemas

| Problema | Solucao |
|----------|---------|
| Formulario nao carrega para o responsavel | Verifique se o link esta completo e atualizado. Se o codigo foi regenerado, o link antigo nao funciona mais — envie o novo link. |
| Responsavel informa CPF duplicado | O sistema detecta CPFs ja cadastrados. Verifique se ja existe um pre-cadastro ou estudante com esse CPF na base. |
| Codigo de acesso nao funciona | O codigo pode ter sido regenerado. Acesse a tela de pre-cadastros e copie o link atualizado. |
| Documentos nao foram enviados | O responsavel pode ter pulado a etapa de documentos (ela nao e obrigatoria). Solicite os documentos diretamente apos a conversao, via o perfil do aluno. |
| Pre-cadastro nao aparece na lista | Verifique se o responsavel concluiu todas as etapas e confirmou o envio. Confira tambem os filtros de status aplicados. |

***

## Perguntas frequentes

**O formulario nao carrega. O que pode ser?**
Certifique-se de que o link esta completo (incluindo o codigo de acesso). Se o codigo foi regenerado, o link antigo para de funcionar. Copie o link atualizado na tela de pre-cadastros e envie novamente.

**O responsavel informou um CPF que ja existe. O que fazer?**
O sistema impede cadastros duplicados por CPF. Verifique na lista de estudantes e pre-cadastros se ja existe um registro com esse CPF. Caso o aluno ja esteja cadastrado, basta criar uma nova matricula.

**O codigo de acesso expirou?**
O codigo de acesso nao expira automaticamente. Ele so e invalidado quando voce clica em **regenerar**. Se o responsavel nao consegue acessar, verifique se o link esta completo.

**Posso editar os dados de um pre-cadastro antes de converter?**
Nao e possivel editar diretamente os dados do pre-cadastro. Converta o pre-cadastro normalmente e depois edite o cadastro do estudante em **Estudantes**.

***

## Veja tambem

- [Alunos](alunos.md) — gerenciar estudantes cadastrados
- [Matriculas](../gestao-academica/matriculas.md) — vincular alunos a turmas
- [Documentos e contratos](documentos-e-contratos.md) — documentos e contratos do aluno
- [Perfis e permissoes](../primeiros-passos/perfis-e-permissoes.md) — gerenciar permissoes de acesso
