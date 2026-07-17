---
title: "Boletins"
description: "Guia sobre Boletins no EVO Edu."
sidebar:
  order: 29
---
Escolha o modelo de boletim da escola e personalize os critérios de aprovação. O boletim é o documento que consolida notas, frequência e observações dos alunos em cada período letivo.

:::note
Apenas usuários com perfil de **Administrador** têm acesso a esta configuração.
:::

## Pré-requisitos

- Ter um perfil com nível de **Administrador** ou superior
- Ter pelo menos um modelo de boletim disponível no sistema

***

## Selecionar modelo de boletim

![Tela de configuracao de boletins com selecao de modelo e criterios de aprovacao](/assets/configuracoes-boletins.png)

*Configuracao de modelos de boletim*

1. Acesse **Configurações > Boletins**
2. No campo **Modelo**, selecione um dos templates disponíveis
3. A pré-visualização mostra os detalhes do modelo escolhido:
   - Nome e descrição
   - Tipo de período (bimestral, trimestral, semestral ou anual)
   - Escala de notas (numérica 0-10, numérica 0-100 ou conceitual A-F)
4. Clique em **Salvar**

:::caution
Se nenhum modelo estiver selecionado, o sistema exibirá um alerta. Selecione um modelo para que os boletins possam ser gerados.
:::

### Escalas de notas disponíveis

| Escala | Faixa | Uso recomendado |
|--------|-------|-----------------|
| **Numérica 0-10** | 0, 0.5, 1.0 ... 10.0 | Ensino Fundamental e Médio (mais comum no Brasil) |
| **Numérica 0-100** | 0, 1, 2 ... 100 | Escolas que preferem maior granularidade nas notas |
| **Conceitual A-F** | A, B, C, D, E, F | Educação Infantil ou escolas com avaliação qualitativa |

***

## Personalizar critérios de aprovação

Você pode sobrescrever os valores padrão do modelo selecionado:

| Campo | Descrição | Exemplo |
|-------|-----------|---------|
| **Nota mínima para aprovação** | Nota que o aluno precisa atingir em cada disciplina | 6.0 |
| **Frequência mínima** | Percentual de presença exigido | 75% |

Deixe os campos em branco para usar os valores padrão do modelo.

### Exemplos de configuração por cenário

| Cenário | Nota mínima | Frequência mínima | Observação |
|---------|:-----------:|:-----------------:|------------|
| **Escola padrão (LDB)** | 6.0 | 75% | Segue os parâmetros mínimos da legislação brasileira |
| **Escola rigorosa** | 7.0 | 80% | Critérios acima do mínimo legal |
| **Educação Infantil** | — | 60% | Avaliação por conceitos, sem nota numérica mínima |

:::note
A Lei de Diretrizes e Bases (LDB) estabelece frequência mínima de 75%. Configurar valores abaixo desse patamar pode não estar em conformidade com a legislação.
:::

***

## Personalizar textos

Opcionalmente, você pode customizar os textos que aparecem no boletim impresso:

| Campo | Descrição | Exemplo |
|-------|-----------|---------|
| **Rótulo de observações** | Título da seção de observações | "Parecer do professor", "Observações gerais" |
| **Texto de convenções** | Legenda no rodapé do boletim | "P = Presente, F = Falta, AC = Atraso compensado" |

:::note
O texto de convenções ajuda pais e alunos a entenderem os códigos e abreviações usados no boletim. Inclua a legenda de todas as siglas utilizadas pela escola.
:::

***

## Gerenciar modelos

Para criar ou editar modelos de boletim, clique em **Gerenciar modelos**. Essa área permite personalizar a estrutura completa do template:

- Definir quais campos aparecem no boletim
- Configurar o tipo de período e a escala de notas
- Ajustar o layout e as seções exibidas

:::caution
Alterações em um modelo de boletim afetam todos os boletins gerados com aquele modelo. Verifique a pré-visualização antes de salvar mudanças.
:::

***

## Perguntas frequentes

**Posso usar modelos diferentes para turmas diferentes?**
O modelo de boletim é configurado por escola. Todas as turmas utilizam o mesmo modelo selecionado. Se precisar de layouts diferentes, utilize as opções de personalização de textos.

**O que acontece se eu trocar o modelo de boletim no meio do ano?**
A troca de modelo afeta os boletins gerados a partir daquele momento. Boletins já exportados ou impressos permanecem no formato anterior.

**Como funciona a escala conceitual (A-F)?**
Na escala conceitual, cada letra representa uma faixa de desempenho. A correspondência é definida no modelo (ex: A = Excelente, B = Bom, C = Regular). Não há nota numérica associada.

**Posso personalizar o logo que aparece no boletim?**
Sim. O logo é configurado em **Configurações > Escola**, na seção de identidade visual. O boletim utiliza automaticamente o logo cadastrado.

***

## Veja também

- [Boletim escolar](../diario-de-classe/boletim-escolar.md) — como visualizar e exportar boletins dos alunos
- [Avaliações e notas](../diario-de-classe/avaliacoes-e-notas.md) — como as notas alimentam o boletim
- [Configurações da escola](configuracoes-da-escola.md) — logo e identidade visual
- [Currículo e disciplinas](curriculo.md) — disciplinas exibidas no boletim
