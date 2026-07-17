---
title: "Planos e mensalidades"
description: "Guia sobre Planos e mensalidades no EVO Edu."
sidebar:
  order: 20
---
O modulo financeiro permite configurar planos de pagamento, gerenciar mensalidades e aplicar descontos e bolsas de estudo. Cada plano define o valor, a quantidade de parcelas e os servicos incluidos, e pode ser vinculado a um ou mais alunos.

:::note
Acesse **Financeiro > Planos** no menu lateral para gerenciar os planos financeiros.
:::

## Pre-requisitos

- Perfil com permissao de **Administrador** ou **Secretaria**
- [Ano letivo](../gestao-academica/ano-letivo.md) cadastrado
- Alunos cadastrados (veja [Alunos](../secretaria/alunos.md))

***

## Criar plano financeiro

![Tela de planos financeiros com lista de planos e opcoes de gestao](/assets/financeiro-planos.png)

*Gestao de planos financeiros*

1. Acesse **Financeiro > Planos**
2. Clique em **Novo plano**
3. Preencha os campos:

| Campo | Obrigatorio | Descricao |
|-------|-------------|-----------|
| **Nome** | Sim | Nome identificador do plano (ex: "Mensalidade Integral 2025") |
| **Descricao** | Nao | Descricao detalhada do plano |
| **Ano letivo** | Nao | Ano letivo associado ao plano |
| **Valor base** | Sim | Valor total anual ou do periodo |
| **Ciclo de cobranca** | Sim | Frequencia das parcelas (veja tabela abaixo) |
| **Numero de parcelas** | Sim | Quantidade de parcelas (padrao: 12) |
| **Mes de inicio** | Sim | Mes da primeira parcela (1-12) |
| **Pagamento parcial** | Nao | Permitir ou nao pagamentos parciais |

4. Clique em **Salvar**

### Ciclos de cobranca

| Ciclo | Descricao |
|-------|-----------|
| **Mensal** | Cobranca todo mes (mais comum) |
| **Semanal** | Cobranca toda semana |
| **Bimestral** | Cobranca a cada dois meses |
| **Trimestral** | Cobranca a cada tres meses |
| **Semestral** | Cobranca a cada seis meses |
| **Anual** | Cobranca unica no ano |
| **Avulsa** | Cobranca unica (pagamento a vista) |

***

## Servicos incluidos no plano

Cada plano pode conter um ou mais servicos que compoem o valor total:

1. No plano criado, acesse a aba **Servicos**
2. Clique em **Adicionar servico**
3. Selecione o tipo de servico e informe o valor
4. Marque se o servico e **opcional** (o responsavel pode escolher nao contratar)

### Categorias de servico

| Categoria | Exemplos |
|-----------|----------|
| **Mensalidade** | Valor da mensalidade escolar |
| **Matricula** | Taxa de matricula |
| **Material** | Material didatico |
| **Uniforme** | Kit de uniformes |
| **Transporte** | Transporte escolar |
| **Alimentacao** | Refeicoes e lanches |
| **Extracurricular** | Aulas extras (idiomas, esportes, etc.) |
| **Eventos** | Passeios, festas e eventos |

:::note
Cadastre os tipos de servico em **Financeiro > Tipos de servico** antes de adicioná-los aos planos.
:::

***

## Vincular aluno a um plano

1. Abra o perfil do aluno (veja [Alunos](../secretaria/alunos.md))
2. Acesse a aba **Financeiro**
3. Clique em **Vincular plano**
4. Selecione o plano desejado
5. Confirme ou ajuste:
   - **Responsavel financeiro** — o responsavel que recebera as cobrancas
   - **Valor personalizado** — se diferente do valor padrao do plano (opcional)
   - **Dia de vencimento personalizado** — se diferente do padrao (opcional)
   - **Data de inicio** — data de inicio da vigencia
   - **Observacoes** — notas adicionais
6. Confirme a vinculacao

:::tip
Apos vincular o plano, as faturas sao geradas automaticamente conforme o ciclo de cobranca e o numero de parcelas configurados.
:::

### Status do plano do aluno

| Status | Descricao |
|--------|-----------|
| **Ativo** | Plano em vigor, faturas sendo geradas normalmente |
| **Suspenso** | Plano temporariamente suspenso (sem geracao de novas faturas) |
| **Cancelado** | Plano cancelado definitivamente |
| **Transferido** | Aluno transferido, plano encerrado |
| **Formado** | Aluno concluiu o ciclo, plano encerrado |

***

## Descontos e bolsas de estudo

### Regras de desconto

O EvoLearn permite configurar regras automaticas de desconto:

1. Acesse **Financeiro > Descontos**
2. Clique em **Nova regra de desconto**
3. Configure:
   - **Nome** — nome da regra (ex: "Desconto irmao")
   - **Tipo de desconto** — percentual, valor fixo ou valor final fixo
   - **Valor** — percentual ou valor do desconto
   - **Condicao** — quando o desconto se aplica (veja tabela)
   - **Acumulavel** — se pode ser combinado com outros descontos
   - **Vigencia** — datas de inicio e fim da regra

| Condicao | Descricao |
|----------|-----------|
| **Irmao** | Desconto automatico para familias com mais de um aluno |
| **Pagamento a vista** | Desconto para pagamento antecipado ou a vista |
| **Matricula antecipada** | Desconto para quem se matricula antes do prazo |
| **Campanha** | Desconto promocional por tempo limitado |
| **Bolsa de estudo** | Desconto vinculado a uma bolsa formal |
| **Personalizado** | Regra definida manualmente |

### Bolsas de estudo

Para criar tipos de bolsa:

1. Acesse **Financeiro > Bolsas**
2. Clique em **Nova bolsa**
3. Configure o tipo, o percentual de desconto e os criterios de elegibilidade
4. Vincule a bolsa ao plano do aluno

:::caution
Bolsas com a opcao **requer aprovacao** precisam ser aprovadas por um administrador antes de entrar em vigor.
:::

***

## Reajustes

Para aplicar reajustes de valor:

1. Acesse o plano desejado
2. Clique em **Reajustar**
3. Informe o novo valor ou percentual de reajuste
4. Defina a data de vigencia
5. As faturas futuras serao geradas com o novo valor

:::caution
O reajuste se aplica apenas a faturas futuras. Faturas ja geradas mantem o valor original.
:::

***

## Perguntas frequentes

**Como aplicar um desconto para um aluno especifico?**
Acesse o plano financeiro do aluno (no perfil do aluno, aba Financeiro) e vincule uma regra de desconto ou bolsa de estudo. O desconto sera aplicado automaticamente nas proximas faturas.

**Um aluno pode ter mais de um plano ativo?**
Sim. Um aluno pode ser vinculado a multiplos planos simultaneamente (ex: mensalidade + transporte + alimentacao). Cada plano gera suas proprias faturas.

**Como suspender a cobranca de um aluno?**
Acesse o plano do aluno e altere o status para **Suspenso**. Nenhuma nova fatura sera gerada enquanto o plano estiver suspenso. Para retomar, altere o status de volta para **Ativo**.

**O valor da parcela e calculado automaticamente?**
Sim. O sistema divide o valor base pelo numero de parcelas conforme o ciclo de cobranca. Voce pode personalizar o valor por aluno ao vincular o plano.

***

## Veja tambem

- [Faturas e pagamentos](faturas-e-pagamentos.md) — gerenciar faturas geradas pelos planos
- [Despesas e orcamento](despesas-e-orcamento.md) — controlar despesas e orcamento da escola
- [Documentos e contratos](../secretaria/documentos-e-contratos.md) — gerar contratos vinculados ao plano
- [Alunos](../secretaria/alunos.md) — cadastro e perfil do estudante
