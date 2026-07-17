---
title: "Reserva de recursos"
description: "Guia sobre Reserva de recursos no EVO Edu."
sidebar:
  order: 25
---
Gerencie a reserva de espaços e equipamentos da escola. Este módulo permite cadastrar os recursos disponíveis, controlar agendamentos e evitar conflitos de uso entre professores e equipe.

:::note
Podem cadastrar recursos: **Administradores** e **Coordenadores pedagógicos**. Professores e demais funcionários podem criar reservas, conforme as permissões configuradas.
:::

## Pré-requisitos

- Ter um perfil com permissão de acesso ao módulo **Recursos**
- Os recursos devem estar cadastrados antes de criar reservas

***

## Cadastrar recurso

1. Acesse **Recursos > Gerenciar**
2. Clique em **Novo recurso**
3. Preencha os campos:

| Campo | Obrigatório | Descrição |
|-------|:-----------:|-----------|
| **Nome** | Sim | Nome identificador do recurso (ex: Laboratório de Informática, Projetor 01) |
| **Tipo** | Sim | Categoria do recurso: sala, equipamento ou espaço |
| **Descrição** | Não | Detalhes adicionais sobre o recurso (capacidade, localização, instruções de uso) |
| **Localização** | Não | Onde o recurso se encontra na escola (ex: Bloco A, Sala 12) |
| **Capacidade** | Não | Número máximo de pessoas ou unidades disponíveis |
| **Disponibilidade** | Sim | Dias e horários em que o recurso pode ser reservado |

4. Clique em **Salvar**

:::tip
O recurso foi cadastrado e já está disponível para reservas.
:::

***

## Categorias de recursos

Os recursos são organizados por tipo para facilitar a busca e o gerenciamento:

| Tipo | Exemplos |
|------|----------|
| **Sala** | Laboratório de informática, sala de vídeo, sala de reuniões, auditório |
| **Equipamento** | Projetor, notebook, caixa de som, microfone, kit de robótica |
| **Espaço** | Quadra esportiva, pátio, biblioteca, horta escolar |

:::note
Ao cadastrar recursos, use nomes claros e padronizados. Por exemplo: "Projetor 01", "Projetor 02" em vez de apenas "Projetor". Isso facilita a identificação no momento da reserva.
:::

***

## Fazer reserva

![Calendario de reservas de recursos com agendamentos e horarios disponiveis](/assets/recursos-reservas.png)

*Reserva de recursos e calendario de agendamentos*

1. Acesse **Recursos > Reservas**
2. Clique em **Nova reserva**
3. Preencha os campos:

| Campo | Obrigatório | Descrição |
|-------|:-----------:|-----------|
| **Recurso** | Sim | Selecione o recurso desejado |
| **Data** | Sim | Data da reserva |
| **Horário de início** | Sim | Hora de início do uso |
| **Horário de término** | Sim | Hora de término do uso |
| **Motivo** | Não | Descrição breve do uso (ex: "Aula prática de ciências") |

4. O sistema verifica automaticamente se há conflitos de agendamento
5. Se o horário estiver disponível, clique em **Confirmar reserva**

:::caution
Se houver conflito com outra reserva, o sistema exibirá um aviso indicando o horário já ocupado. Escolha outro horário ou entre em contato com quem fez a reserva anterior.
:::

***

## Calendário de reservas

Visualize todas as reservas em formato de calendário para facilitar o planejamento:

1. Acesse **Recursos > Reservas**
2. Alterne para a visualização de **Calendário**
3. Navegue entre os dias, semanas ou meses
4. Clique sobre uma reserva para ver os detalhes

O calendário mostra visualmente os horários ocupados e disponíveis, facilitando a escolha de datas e evitando conflitos.

***

## Detecção de conflitos

O sistema impede automaticamente reservas sobrepostas:

- Ao criar uma reserva, o sistema verifica se o recurso já está ocupado no horário solicitado
- Se houver conflito, a reserva não é confirmada e uma mensagem de erro é exibida
- A mensagem indica qual reserva existente está causando o conflito

***

## Gerenciar reservas

### Cancelar reserva

1. Acesse **Recursos > Reservas**
2. Localize a reserva desejada
3. Clique no ícone de exclusão ou em **Cancelar reserva**
4. Confirme a ação

:::note
Ao cancelar uma reserva, o horário é liberado imediatamente para outras reservas.
:::

### Editar reserva

1. Localize a reserva desejada
2. Clique no ícone de edição
3. Altere data, horário ou motivo
4. O sistema verificará novamente se há conflitos antes de salvar

***

## Perguntas frequentes

**Como cancelar uma reserva?**
Acesse **Recursos > Reservas**, localize a reserva e clique em cancelar. O horário será liberado imediatamente.

**O recurso está ocupado no horário que preciso. O que fazer?**
Verifique no calendário quem fez a reserva e entre em contato para negociar a troca. Alternativamente, escolha outro horário disponível ou um recurso equivalente.

**Posso fazer reservas recorrentes (toda semana)?**
Cada reserva deve ser criada individualmente para o dia desejado. Verifique o calendário para garantir a disponibilidade em cada data.

**Quem pode ver as reservas de um recurso?**
Todos os usuários com acesso ao módulo de Recursos podem visualizar o calendário e as reservas existentes.

***

## Veja também

- [Turmas](../gestao-academica/turmas.md) — gerenciar turmas e horários
- [Permissões](../configuracoes/permissoes.md) — configurar quem pode reservar recursos
