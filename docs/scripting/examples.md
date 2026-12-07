---
title: Примеры
---

# Примеры

## Периодическая статистика

```cpp
const uint REPORT_EVERY = 500; // тиков; 10 секунд при tick_rate = 50

void onTick(uint tick)
{
    if (tick % REPORT_EVERY == 0 && playerCount() > 0)
    {
        log("tick " + tick + ": " + vehicleCount() + " vehicles, " + pedCount() + " peds");
    }
}
```

## Учёт игроков

Сервер сообщает только идентификатор и имя, поэтому список игроков скрипт ведёт сам.

```cpp
class Player
{
    uint id;
    string name;
    uint joinedAtTick;
}

array<Player@> players;
uint currentTick = 0;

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
    for (uint i = 0; i < players.length(); i++)
    {
        if (players[i].id == playerId)
        {
            uint seconds = (currentTick - players[i].joinedAtTick) / 50;
            log(players[i].name + " left after " + seconds + " s");
            players.removeAt(i);
            return;
        }
    }
}
```

## Рекорд онлайна

```cpp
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
