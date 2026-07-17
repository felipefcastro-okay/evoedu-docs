---
title: "Configurações da escola"
description: "Guia sobre Configurações da escola no EVO Edu."
sidebar:
  order: 27
---
Personalize os dados, a identidade visual e as informações de contato da sua instituição. Essas configurações são usadas em documentos oficiais, boletins, contratos e comunicados gerados pelo sistema.

:::note
Apenas usuários com perfil de **Administrador** têm acesso a esta aba.
:::

## Pré-requisitos

- Ter um perfil com nível de **Administrador** ou superior
- Ter o logo da escola em formato digital (para personalização visual)

***

## Editar dados da instituição

![Tela de configuracoes da escola com dados da instituicao, contato e identidade visual](/assets/configuracoes-escola.png)

*Configuracoes gerais da escola*

1. Acesse **Configurações > Escola**
2. Preencha os campos:

| Campo | Obrigatório | Descrição |
|-------|:-----------:|-----------|
| **Nome da instituição** | Sim | Nome exibido no sistema, boletins e comunicados |
| **Razão social** | Não | Nome jurídico oficial para documentos fiscais e contratos |
| **CNPJ** | Não | Cadastro Nacional da Pessoa Jurídica |
| **Website** | Não | Endereço do site da escola |
| **Descrição** | Não | Breve texto sobre a escola |

3. Clique em **Salvar**

:::note
O **CNPJ** e a **Razão social** são utilizados em documentos fiscais, contratos e notas fiscais. Preencha esses campos corretamente para garantir a validade dos documentos emitidos pelo sistema.
:::

***

## Atualizar informações de contato

Na mesma página, preencha o bloco **Contato**:

| Campo | Descrição |
|-------|-----------|
| **E-mail de contato** | E-mail principal da escola para comunicações |
| **Telefone** | Número de telefone com DDD |
| **Endereço** | Endereço completo da escola |
| **Cidade** | Cidade da instituição |
| **Estado** | Sigla com 2 caracteres (ex: SP, RJ, MG) |
| **CEP** | Código de Endereçamento Postal |

:::caution
O endereço e as informações de contato aparecem em contratos e documentos oficiais. Mantenha esses dados sempre atualizados.
:::

***

## Adicionar redes sociais

Informe os links das redes sociais da escola:

- **Facebook**
- **Instagram**
- **LinkedIn**
- **YouTube**
- **Twitter/X**

Esses links podem ser exibidos em documentos e comunicados gerados pelo sistema.

***

## Personalizar a identidade visual

### Enviar o logo da escola

1. No bloco **Aparência**, clique na área de upload ou arraste a imagem
2. Formatos aceitos: JPG, PNG, WebP ou SVG
3. Tamanho máximo: 2 MB

:::caution
O logo aparece no boletim, contratos e outros documentos. Use uma imagem com boa resolução e fundo transparente (PNG ou SVG) para melhor resultado.
:::

### Definir a cor principal

1. Clique no seletor de cor no bloco **Aparência**
2. Escolha a cor desejada ou digite o código hexadecimal (ex: `#7c3aed`)
3. A pré-visualização ao lado mostra como ficará a combinação de logo + cor

A cor principal é aplicada em elementos do sistema como botões, cabeçalhos e destaques.

:::note
**Dica de identidade visual**: escolha uma cor que contraste bem com o branco e que represente a identidade da escola. Cores muito claras podem dificultar a leitura de textos em botões e cabeçalhos. Teste a pré-visualização antes de salvar.
:::

***

## Dados fiscais

Os campos **CNPJ** e **Razão social** são fundamentais para o módulo financeiro e a emissão de documentos:

- **Contratos**: a razão social e o CNPJ aparecem no cabeçalho dos contratos gerados
- **Notas fiscais**: os dados fiscais são utilizados na configuração de notas fiscais
- **Boletos**: o nome da instituição e o CNPJ podem aparecer nos boletos emitidos

:::caution
Se sua escola emite notas fiscais pelo sistema, os campos de CNPJ e Razão social são obrigatórios. Verifique se os dados estão corretos antes de emitir documentos fiscais.
:::

***

## Perguntas frequentes

**Posso alterar o nome da escola depois de configurado?**
Sim. Acesse **Configurações > Escola**, altere o campo de nome e clique em Salvar. O novo nome será refletido em todo o sistema e nos próximos documentos gerados.

**O logo aparece em quais documentos?**
O logo é exibido em boletins, contratos, relatórios e comunicados gerados pelo sistema. Use uma imagem de boa qualidade para garantir a legibilidade.

**Qual o tamanho ideal para o logo?**
Recomendamos uma imagem de pelo menos 300x300 pixels, em formato PNG com fundo transparente ou SVG. O tamanho máximo aceito é 2 MB.

**Os dados de contato ficam visíveis para os pais?**
As informações de contato podem ser incluídas em documentos e comunicados enviados pela escola. Mantenha-os atualizados para que os responsáveis possam entrar em contato quando necessário.

***

## Veja também

- [Configurações iniciais](../primeiros-passos/configuracoes-iniciais.md) — guia completo para configurar a escola pela primeira vez
- [Boletim escolar](boletins.md) — personalizar o modelo do boletim
- [Contratos](../financeiro/contratos.md) — emissão de contratos com dados da escola
