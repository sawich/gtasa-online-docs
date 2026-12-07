---
title: Первый запуск
---

# Первый запуск

Запускайте сервер из его папки:

```bash
cd gtasa-online-server
./gso_server
```

Если всё на месте, вы увидите:

```text
[data] path graph: 30587 vehicle nodes, 37650 ped nodes
[data] ambient models: 134 vehicles, 185 peds
[server] 'GTASA: Online server' listening on UDP 7777 (50 Hz sim, 20 Hz snapshots)
[script] main.as loaded
```

Что это значит:

| Строка | Смысл |
|---|---|
| `[data] path graph…` | карта дорог загружена из `data/Paths` |
| `[data] ambient models…` | загружены списки моделей машин и пешеходов |
| `[server] … listening on UDP 7777` | сервер ждёт игроков на порту 7777 |
| `[script] main.as loaded` | это уже написал скрипт `scripts/main.as` |

Строки с префиксом `[script]` — вывод ваших скриптов, остальное пишет сам сервер.

Когда подключится игрок, появятся строки:

```text
[server] player 0 'player' joined
[script] welcome, player (id 0), players online: 1
```

Остановить сервер — `Ctrl+C`.

## Если сервер не запустился

| Сообщение | Что делать |
|---|---|
| `startup error: cannot open …/data/Paths/nodes0.dat` | в `data/` нет папки `Paths` — см. [Установка](install.md#данные-игры) |
| `startup error: game data directory is not set` | в конфиге пустой `game.data_dir` и не задана `GSO_GAME_DATA` |
| `config error: …server.toml:строка: …` | опечатка в `config/server.toml`, номер строки указан |
| `startup error: failed to compile …main.as` | ошибка в скрипте; выше будут строки с файлом, строкой и описанием |

Дальше — [первый скрипт](first-script.md).
