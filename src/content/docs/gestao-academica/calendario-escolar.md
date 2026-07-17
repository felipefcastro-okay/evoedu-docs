---
title: "Calendário escolar"
description: "Guia sobre Calendário escolar no EVO Edu."
sidebar:
  order: 12
---
O calendario escolar centraliza todos os eventos, feriados e datas importantes do ano letivo. Ele e essencial para o planejamento pedagogico e impacta diretamente o calculo de dias letivos e frequencia dos alunos.

:::note
Somente usuarios com perfil **Administrador**, **Secretaria** ou **Coordenador Pedagogico** podem gerenciar o calendario escolar.
:::

## Pre-requisitos

- O [ano letivo](ano-letivo.md) deve estar cadastrado e ativo
- As [turmas](turmas.md) devem estar criadas (para eventos especificos por turma)

***

## Tipos de evento

O calendario suporta diversos tipos de eventos para cobrir todas as necessidades da escola:

| Tipo | Descricao | Impacto na frequencia |
|------|-----------|----------------------|
| **Feriado** | Dia sem aula (feriado municipal, estadual ou nacional) | Descontado dos dias letivos |
| **Recesso** | Periodo sem aula (ferias, recesso escolar) | Descontado dos dias letivos |
| **Reuniao de pais** | Encontro com responsaveis | Nao afeta (configuravel) |
| **Evento escolar** | Feira de ciencias, festa junina, formaturas, etc. | Dia letivo com atividade especial |
| **Conselho de classe** | Reuniao pedagogica para avaliacao de turmas | Nao afeta |
| **Desenvolvimento profissional** | Capacitacao de professores | Nao afeta |
| **Avaliacao** | Periodos de prova | Dia letivo normal |
| **Excursao** | Saidas pedagogicas | Dia letivo normal |
| **Esportivo** | Competicoes e jogos | Configuravel |
| **Cultural** | Eventos culturais e artisticos | Configuravel |
| **Administrativo** | Prazos e datas administrativas | Nao afeta |
| **Outro** | Eventos que nao se encaixam nas categorias acima | Configuravel |

***

## Adicionar evento

1. Acesse **Gestao academica > Calendario**
2. Clique na data desejada no calendario ou em **Novo evento**
3. Preencha os campos:

| Campo | Obrigatorio | Descricao |
|-------|:-----------:|-----------|
| **Titulo** | Sim | Nome do evento |
| **Tipo** | Sim | Categoria do evento (ver tabela acima) |
| **Data de inicio** | Sim | Quando o evento comeca |
| **Data de termino** | Nao | Para eventos com duracao de varios dias |
| **Dia inteiro** | Nao | Se o evento ocupa o dia todo |
| **Turma** | Nao | Se o evento e especifico para uma turma |
| **Local** | Nao | Onde o evento acontece |
| **Cor** | Nao | Cor de destaque no calendario |
| **Descricao** | Nao | Detalhes adicionais sobre o evento |

4. Clique em **Salvar**

:::note
Eventos sem turma vinculada sao considerados **eventos gerais** e aparecem para toda a escola. Eventos com turma vinculada aparecem apenas para a turma especifica.
:::

***

## Visualizacao do calendario

![Calendario escolar com eventos, feriados e datas importantes do ano letivo](/assets/calendario-escolar.png)

*Calendario escolar com eventos e feriados*

O calendario oferece uma visualizacao mensal onde voce pode:

- Navegar entre os meses usando as setas de navegacao
- Clicar em uma data para ver os eventos do dia
- Identificar tipos de eventos por cores diferentes
- Filtrar eventos por tipo ou por turma

### Cores padrao

Os eventos utilizam cores para facilitar a identificacao visual. Voce pode personalizar a cor ao criar cada evento.

***

## Impacto na frequencia

:::caution
Feriados e recessos sao automaticamente desconsiderados no calculo de frequencia dos alunos. Nao e necessario registrar presenca nessas datas.
:::

Quando um feriado ou recesso e cadastrado:

- A data e removida automaticamente da contagem de dias letivos
- O sistema nao permite registro de frequencia nessas datas
- A porcentagem de frequencia do aluno e recalculada considerando apenas os dias letivos efetivos

***

## Eventos recorrentes

Para eventos que se repetem (ex: reuniao de pais bimestral), voce pode utilizar o campo de **recorrencia** para configurar a repeticao automatica do evento.

***

## Perguntas frequentes

**Como adicionar um feriado municipal?**

Acesse o calendario, clique em **Novo evento**, selecione o tipo **Feriado**, informe o titulo (ex: "Aniversario da cidade"), a data e salve. O feriado sera automaticamente descontado dos dias letivos.

**Os eventos aparecem para os professores?**

Sim. Todos os eventos do calendario sao visiveis para professores, coordenadores e administradores. Eventos gerais (sem turma) aparecem para todos; eventos de turma especifica aparecem apenas para quem tem vinculo com aquela turma.

**Posso editar ou excluir um evento ja cadastrado?**

Sim. Clique no evento no calendario para abrir os detalhes e utilize as opcoes de **Editar** ou **Excluir**. Se o evento for um feriado ja passado, a exclusao recalculara automaticamente os dias letivos.

**Como visualizar quantos dias letivos restam no ano?**

O sistema calcula automaticamente os dias letivos com base nas datas de inicio e termino do ano letivo, descontando feriados, recessos e os dias nao-letivos configurados. Essa informacao esta disponivel na tela do ano letivo.

***

## Veja tambem

- [Ano letivo](ano-letivo.md) — configurar datas e periodos do ano letivo
- [Frequencia](../diario-de-classe/frequencia.md) — impacto de feriados na frequencia
- [Grade de horarios](grade-de-horarios.md) — organizacao das aulas na semana
