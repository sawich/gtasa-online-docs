---
title: Установка
---

# Установка

## Что понадобится

- Компьютер или сервер с **Linux x86-64**. Дополнительные библиотеки ставить не нужно.
- Архив сервера `gtasa-online-server-linux-x86_64.tar.gz` — скачивается ниже.
- Установленная **Grand Theft Auto: San Andreas** — из неё берутся несколько файлов данных.

## Скачивание

Сборки сервера публикуются на странице
[релизов](https://github.com/sawich/gtasa-online-docs/releases). Текущая версия —
**0.1.0 (предварительная)**:

```bash
curl -LO https://github.com/sawich/gtasa-online-docs/releases/download/v0.1.0/gtasa-online-server-linux-x86_64.tar.gz
```

Рядом с архивом лежит файл `.sha256` с контрольной суммой — по нему можно проверить, что
архив скачался без повреждений:

```bash
curl -LO https://github.com/sawich/gtasa-online-docs/releases/download/v0.1.0/gtasa-online-server-linux-x86_64.tar.gz.sha256
sha256sum -c gtasa-online-server-linux-x86_64.tar.gz.sha256
```

## Распаковка

```bash
tar -xzf gtasa-online-server-linux-x86_64.tar.gz
cd gtasa-online-server
```

Внутри:

```text
gtasa-online-server/
├── gso_server              сам сервер
├── config/
│   └── server.toml         конфигурация
├── scripts/
│   ├── main.as             главный скрипт — с него начинается ваш код
│   └── as.predefined       описание скриптового API для редактора кода
└── data/                   сюда кладутся данные игры (пока пусто)
```

## Данные игры

Серверу нужна карта дорог и списки моделей машин и пешеходов. Они лежат в папке `data`
установленной игры. Проект не распространяет файлы игры — их нужно взять из своей копии.

Скопируйте в `gtasa-online-server/data/`, сохранив структуру:

| Что копировать | Зачем |
|---|---|
| папку `Paths` целиком (`NODES0.DAT` … `NODES63.DAT`) | дороги и тротуары |
| `vehicles.ide`, `cargrp.dat` | какие машины ездят по улицам |
| `peds.ide`, `pedgrp.dat` | какие пешеходы ходят по улицам |

```bash
GAME="/путь/к/Grand Theft Auto San Andreas/data"
cp -r "$GAME/Paths" data/
cp "$GAME/vehicles.ide" "$GAME/cargrp.dat" "$GAME/peds.ide" "$GAME/pedgrp.dat" data/
```

:::tip Игра на той же машине
Копировать не обязательно: можно указать серверу папку `data` самой игры переменной
окружения `GSO_GAME_DATA`. Подробнее — в разделе [Конфигурация](../server/configuration.md#game).
:::

Готово — переходите к [первому запуску](first-run.md).
