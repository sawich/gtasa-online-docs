---
title: Примеры
---

# Примеры

Каждый пример — законченный скрипт: его можно вставить в `scripts/main.as` и запустить.

## Сводка раз в 10 секунд

```angelscript
const uint REPORT_EVERY = 500; // шагов; 10 секунд при tick_rate = 50

void onTick(uint tick)
{
    if (tick % REPORT_EVERY == 0 && playerCount() > 0)
    {
        log("tick " + tick + ": " + vehicleCount() + " vehicles, " + pedCount() + " peds");
    }
}
```

## Учёт игроков

Сервер сообщает только номер и имя, поэтому список игроков скрипт ведёт сам. Заодно
считаем, сколько времени игрок провёл на сервере.

```angelscript
class Player
{
    uint id;
    string name;
    uint joinedAtTick;
}

array<Player@> players;
uint currentTick = 0;

Player@ findPlayer(uint playerId)
{
    for (uint i = 0; i < players.length(); i++)
    {
        if (players[i].id == playerId)
        {
            return players[i];
        }
    }
    return null;
}

void onTick(uint tick)
{
    currentTick = tick;
}

void onPlayerJoin(uint playerId, const string &in name)
{
    Player p;
    p.id = playerId;
    p.name = name;
    p.joinedAtTick = currentTick;
    players.insertLast(p);
    log(name + " joined, online: " + players.length());
}

void onPlayerLeave(uint playerId)
{
    Player@ p = findPlayer(playerId);
    if (p is null)
    {
        return;
    }
    uint seconds = (currentTick - p.joinedAtTick) / 50;
    log(p.name + " left after " + seconds + " s");
    players.removeAt(players.findByRef(p));
}
```

## Рекорд онлайна

```angelscript
uint peak = 0;

void onPlayerJoin(uint playerId, const string &in name)
{
    if (playerCount() > peak)
    {
        peak = playerCount();
        log("new online record: " + peak);
    }
}
```

## Отложенное действие

Таймеров в API пока нет, но их легко сделать через `onTick`: запомнить номер шага, на
котором действие должно сработать.

```angelscript
uint currentTick = 0;
uint announceAt = 0;    // 0 — ничего не запланировано

void onPlayerJoin(uint playerId, const string &in name)
{
    announceAt = currentTick + 5 * 50;   // через 5 секунд
}

void onTick(uint tick)
{
    currentTick = tick;
    if (announceAt != 0 && tick >= announceAt)
    {
        announceAt = 0;
        log("5 seconds since the last join, online: " + playerCount());
    }
}
```

## Состояния раунда

```angelscript
enum RoundState
{
    Waiting,
    Running
}

const uint MIN_PLAYERS = 2;
RoundState state = Waiting;

void onPlayerJoin(uint playerId, const string &in name)
{
    if (state == Waiting && playerCount() >= MIN_PLAYERS)
    {
        state = Running;
        log("round started with " + playerCount() + " players");
    }
}

void onPlayerLeave(uint playerId)
{
    // Уходящий игрок в этот момент ещё учитывается в playerCount().
    uint remaining = playerCount() - 1;
    if (state == Running && remaining < MIN_PLAYERS)
    {
        state = Waiting;
        log("not enough players, waiting");
    }
}
```
