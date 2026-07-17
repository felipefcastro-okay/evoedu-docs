---
title: "Grade de horários"
description: "Guia sobre Grade de horários no EVO Edu."
sidebar:
  order: 11
---
A grade de horarios organiza as aulas de cada turma ao longo da semana, definindo quais disciplinas e professores ocupam cada horario. Uma grade bem configurada evita conflitos e otimiza o uso de salas e recursos.

:::note
Somente usuarios com perfil **Administrador** ou **Secretaria** podem configurar grades de horarios.
:::

## Pre-requisitos

Antes de configurar a grade de horarios, certifique-se de que:

- O [ano letivo](ano-letivo.md) esta cadastrado
- As [turmas](turmas.md) estao criadas e vinculadas ao ano letivo
- Os **turnos** e seus **periodos** (horarios de aula) estao configurados
- As **disciplinas** estao cadastradas
- Os **professores** estao atribuidos as turmas

***

## Conceitos importantes

### Turnos

Cada escola pode ter multiplos turnos, que definem o intervalo geral de funcionamento:

| Turno | Exemplo de horario |
|-------|-------------------|
| **Matutino** | 07:00 - 12:00 |
| **Vespertino** | 13:00 - 18:00 |
| **Noturno** | 19:00 - 22:30 |
| **Integral** | 07:00 - 18:00 |

### Periodos (horarios de aula)

Dentro de cada turno, os periodos definem os horarios individuais de cada aula:

| Periodo | Horario | Tipo |
|---------|---------|------|
| 1o horario | 07:00 - 07:50 | Aula |
| 2o horario | 07:50 - 08:40 | Aula |
| Intervalo | 08:40 - 09:00 | Recreio |
| 3o horario | 09:00 - 09:50 | Aula |
| 4o horario | 09:50 - 10:40 | Aula |
| 5o horario | 10:40 - 11:30 | Aula |

:::note
Periodos marcados como **Recreio** (isBreak) nao recebem atribuicao de disciplina ou professor.
:::

***

## Configurar a grade de horarios

![Grade de horarios semanal com disciplinas e professores por turma](/assets/grade-horarios.png)

*Grade de horarios semanal de uma turma*

### Passo a passo

1. Acesse **Gestao academica > Horarios**
2. Selecione a **turma** desejada
3. O sistema exibe a grade semanal (segunda a sexta) com os periodos do turno da turma
4. Para cada celula (dia da semana + periodo):
   - Selecione a **disciplina**
   - Selecione o **professor**
   - Opcionalmente, informe a **sala** e **observacoes**
5. Clique em **Salvar**

### Campos de cada horario

| Campo | Obrigatorio | Descricao |
|-------|:-----------:|-----------|
| **Dia da semana** | Sim | Segunda a sabado (0-6) |
| **Periodo** | Sim | Horario de aula dentro do turno |
| **Disciplina** | Nao | Disciplina a ser lecionada |
| **Professor** | Nao | Professor responsavel pela aula |
| **Sala** | Nao | Sala ou laboratorio utilizado |
| **Observacoes** | Nao | Anotacoes adicionais |

:::note
Horarios sem disciplina ou professor atribuidos aparecem como "vago" na grade. Isso e util para periodos de planejamento em que as atribuicoes ainda nao estao definidas.
:::

***

## Visualizacao

A grade pode ser visualizada de duas formas:

### Por turma

Exibe todos os horarios de uma turma ao longo da semana, com disciplinas e professores organizados em uma tabela visual. Ideal para coordenadores e secretaria.

### Por professor

Exibe todos os horarios de um professor em todas as turmas em que leciona. Ideal para o proprio professor e para a coordenacao verificar a carga horaria.

***

## Deteccao de conflitos

O sistema alerta automaticamente quando identifica conflitos na grade de horarios:

| Tipo de conflito | Descricao |
|------------------|-----------|
| **Professor duplicado** | O mesmo professor atribuido a duas turmas no mesmo dia e horario |
| **Sala duplicada** | A mesma sala atribuida a duas turmas no mesmo dia e horario |

:::caution
Os conflitos sao exibidos como alertas visuais na grade. Resolva todos os conflitos antes de finalizar a configuracao para evitar problemas operacionais.
:::

***

## Impacto em outras areas

A grade de horarios e utilizada em:

- **Frequencia por aula**: no modo "Por aula", cada registro de frequencia e vinculado a um horario especifico da grade
- **Diario de classe**: professores visualizam sua grade para acessar rapidamente as turmas do dia
- **Relatorios**: carga horaria por disciplina e por professor

***

## Perguntas frequentes

**Como resolver conflitos de horario?**

Ao identificar um conflito (marcado em vermelho na grade), voce deve reatribuir o professor ou a sala conflitante para outro horario. Clique na celula em conflito, altere a atribuicao e salve. O alerta desaparecera automaticamente.

**Um professor pode dar aula em duas turmas no mesmo horario?**

Nao. O sistema detecta e alerta quando um professor e atribuido a mais de uma turma no mesmo dia e horario. Voce deve reorganizar a grade para eliminar o conflito.

**Como adicionar um horario de aula extra (ex: sabado)?**

Os horarios sao definidos pela configuracao de turnos e periodos. Para adicionar aulas aos sabados, certifique-se de que os periodos do turno incluem o sabado como dia letivo, e entao atribua disciplinas normalmente na grade.

**Posso ter grades de horarios diferentes ao longo do ano?**

Sim. Cada grade possui datas de inicio e fim opcionais, permitindo que voce crie grades diferentes para periodos distintos (ex: primeiro e segundo semestre com grades diferentes).

***

## Veja tambem

- [Turmas](turmas.md) — criar turmas e atribuir professores
- [Ano letivo](ano-letivo.md) — configurar turnos e periodos
- [Frequencia](../diario-de-classe/frequencia.md) — registro de frequencia por aula
- [Calendario escolar](calendario-escolar.md) — feriados e dias especiais
