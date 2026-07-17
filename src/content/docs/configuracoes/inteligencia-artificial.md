---
title: "Inteligência artificial"
description: "Guia sobre Inteligência artificial no EVO Edu."
sidebar:
  order: 32
---
O EvoLearn utiliza inteligência artificial para transformar anotações informais dos professores em registros pedagógicos estruturados. A funcionalidade ajuda professores a produzirem observações organizadas e padronizadas, economizando tempo no preenchimento de registros de frequência.

:::note
Apenas usuários com perfil de **Administrador** têm acesso a esta configuração. A funcionalidade depende de o serviço de IA estar ativo no servidor — se não estiver, um aviso será exibido na tela.
:::

## Pré-requisitos

- Ter um perfil com nível de **Administrador** ou superior
- O serviço de IA deve estar ativo no servidor (configuração técnica)

***

## Ativar ou desativar a IA

![Tela de configuracao de inteligencia artificial com opcao de ativacao e personalizacao de prompt](/assets/configuracoes-ia.png)

*Configuracao de inteligencia artificial*

1. Acesse **Configurações > Inteligência artificial**
2. Ative ou desative o botão **Habilitar IA**
3. Clique em **Salvar configuração**

Quando desativada, os professores não verão a opção de gerar observações automáticas na tela de frequência.

:::note
A ativação da IA é por escola. Cada escola pode decidir independentemente se deseja utilizar o recurso.
:::

***

## Personalizar o prompt

O prompt é a instrução que orienta a IA sobre como estruturar os textos. Cada escola pode ajustá-lo ao seu padrão pedagógico.

1. Acesse **Configurações > Inteligência artificial**
2. Com a IA ativada, edite o campo **Prompt de observações de frequência**
3. Clique em **Salvar configuração**

:::note
Para voltar ao texto original, clique em **Restaurar padrão**. O prompt padrão organiza as observações em 5 seções: conteúdo trabalhado, atividades, participação, dificuldades e encaminhamentos.
:::

### Dicas para escrever prompts eficazes

| Dica | Descrição | Exemplo |
|------|-----------|---------|
| **Seja específico** | Descreva exatamente quais seções deseja no resultado | "Organize em: Conteúdo, Metodologia, Observações" |
| **Defina o tom** | Indique se o texto deve ser formal, pedagógico ou objetivo | "Use linguagem pedagógica formal" |
| **Inclua instruções negativas** | Diga o que a IA NÃO deve fazer | "Não invente informações que não estejam no texto original" |
| **Teste e ajuste** | Experimente com textos reais e ajuste o prompt conforme necessário | Peça a um professor para testar antes de publicar |

### Exemplos de prompts personalizados

**Prompt com foco em registro objetivo:**
> "Organize as anotações do professor em formato de relatório objetivo com os itens: 1) Conteúdo abordado, 2) Atividades realizadas, 3) Observações sobre alunos. Mantenha apenas informações presentes no texto original."

**Prompt com foco pedagógico detalhado:**
> "Transforme as anotações em um parecer pedagógico com: 1) Conteúdo trabalhado, 2) Metodologia utilizada, 3) Participação e engajamento da turma, 4) Dificuldades observadas, 5) Encaminhamentos e próximos passos. Use linguagem profissional e pedagógica."

***

## Exemplo prático

**O professor escreve:**

> "Hoje dei frações, a turma ficou agitada, o João não quis participar. Usei o quadro e uns exercícios do livro."

**A IA gera:**

> **Conteúdo trabalhado:** Frações.\
> **Atividades / metodologias:** Exposição no quadro e exercícios do livro didático.\
> **Participação da turma:** Turma apresentou agitação durante a aula.\
> **Dificuldades ou observações:** O aluno João demonstrou resistência em participar das atividades propostas.\
> **Encaminhamentos:** Acompanhar o engajamento do aluno João nas próximas aulas.

***

## Como os professores utilizam

A geração de observações aparece na tela de **frequência**:

1. O professor acessa **Diário de classe > Frequência**
2. Após registrar a chamada, escreve suas observações no campo de texto
3. Clica em **Gerar com IA**
4. O sistema retorna o texto estruturado, que pode ser editado antes de salvar

:::caution
O texto enviado para a IA tem limite de **5.000 caracteres**. Observações muito longas devem ser resumidas antes de gerar.
:::

:::note
O texto gerado pela IA é apenas uma sugestão. O professor sempre pode editar, complementar ou reescrever o resultado antes de salvar.
:::

***

## Limitações conhecidas

- **Limite de texto**: máximo de 5.000 caracteres por geração
- **Dependência de qualidade**: o resultado depende da qualidade das anotações originais do professor — textos muito curtos ou vagos geram resultados genéricos
- **Sem contexto anterior**: a IA não tem acesso a anotações de dias anteriores ou informações do aluno — cada geração é independente
- **Idioma**: o prompt e as anotações devem estar em português para melhores resultados

***

## Privacidade e segurança

- Os dados são processados através do **Cloudflare AI Gateway**, que gerencia a comunicação com os provedores de IA
- As informações enviadas **não** são utilizadas para treinamento de modelos de IA
- Cada escola tem sua configuração isolada — os dados de uma escola nunca são acessíveis por outra
- Apenas o texto das anotações é enviado — dados pessoais de alunos (nome completo, matrícula, etc.) presentes no texto são processados apenas para gerar a resposta
- O tráfego entre o EvoLearn e o gateway de IA é criptografado

:::caution
Evite incluir dados sensíveis desnecessários nas anotações (CPF, dados médicos detalhados, etc.). Embora os dados não sejam usados para treinamento, é uma boa prática minimizar informações pessoais em textos processados por IA.
:::

***

## Perguntas frequentes

**A IA inventa informações que não estão nas anotações?**
O prompt padrão instrui a IA a trabalhar apenas com as informações fornecidas. No entanto, modelos de IA podem ocasionalmente inferir ou complementar conteúdo. O professor deve sempre revisar o texto gerado antes de salvar.

**Posso usar a IA para outras funcionalidades além de frequência?**
Atualmente, a IA está disponível apenas para geração de observações de frequência. Novas funcionalidades podem ser adicionadas no futuro.

**O serviço de IA tem custo adicional?**
A utilização da IA está incluída no plano da escola. Não há cobrança adicional por geração.

**O que fazer se a IA gerar um texto inadequado?**
O professor pode editar ou descartar completamente o texto gerado e escrever manualmente. Se os resultados forem frequentemente insatisfatórios, o administrador pode ajustar o prompt nas configurações.

***

## Veja também

- [Frequência](../diario-de-classe/frequencia.md) — como registrar a frequência dos alunos
- [Configurações de frequência](frequencia.md) — parâmetros de controle de presença
