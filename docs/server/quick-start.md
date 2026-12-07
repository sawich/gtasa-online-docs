---
title: Быстрый старт
---

# Быстрый старт

## Требования

| Что | Версия |
|---|---|
| ОС | Linux x86-64 |
| Clang | проверено на 23 (нужна поддержка C++26) |
| CMake | 3.28 или новее |
| Ninja | любая актуальная |
| Данные игры | каталог `data` из установленной GTA: San Andreas |

Зависимости (AngelScript, toml++, ENet) CMake скачивает сам при первой конфигурации —
нужен доступ в интернет.

## Сборка

```bash
cmake --preset release
cmake --build --preset release
```

Сервер появится в `build/release/bin/gso_server`.

## Данные игры

Из каталога `data` игры сервер читает:

| Путь | Зачем |
|---|---|
| `Paths/NODES0.DAT` … `NODES63.DAT` | граф дорог и тротуаров |
| `vehicles.ide`, `cargrp.dat` | модели машин для трафика |
| `peds.ide`, `pedgrp.dat` | модели пешеходов |

Можно указать на каталог установленной игры или скопировать только эти файлы, сохранив
структуру. Путь задаётся переменной окружения `GSO_GAME_DATA` либо параметром
`game.data_dir` в конфиге.

## Запуск

```bash
export GSO_GAME_DATA="/путь/к/Grand Theft Auto San Andreas/data"
./build/release/bin/gso_server --config config/server.toml
```

При успешном старте сервер пишет:

```text
[data] path graph: 30587 vehicle nodes, 37650 ped nodes
[data] ambient models: 134 vehicles, 185 peds
[server] 'GTASA: Online dev server' listening on UDP 7777 (50 Hz sim, 20 Hz snapshots)
[script] main.as loaded
```

Остановка — `Ctrl+C` (сервер корректно завершается по `SIGINT` и `SIGTERM`).

## Параметры командной строки

| Параметр | Значение |
|---|---|
| `--config <файл>` | путь к файлу конфигурации |
| `--ticks <n>` | выполнить `n` тиков и выйти — удобно для проверки конфига и скриптов |

## Если сервер не стартует

| Сообщение | Причина |
|---|---|
| `game data directory is not set` | не задан ни `GSO_GAME_DATA`, ни `game.data_dir` |
| `config error: файл:строка: …` | синтаксическая ошибка в TOML либо недопустимые значения |
| `startup error: …` и сообщения компилятора скрипта | ошибка в скрипте, не найден файл данных или занят порт |
