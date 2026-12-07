---
title: Развёртывание
---

# Развёртывание

## Раскладка файлов

Серверу нужны четыре вещи: исполняемый файл, конфиг, скрипты и данные игры. Удобная
раскладка:

```text
/opt/gtasa-online/
├── bin/gso_server
├── config/server.toml
├── scripts/main.as
└── data/                 # Paths/, vehicles.ide, cargrp.dat, peds.ide, pedgrp.dat
```

Исполняемый файл не зависит от каталога сборки: его можно собрать на одной машине и
перенести на другую с совместимой версией системных библиотек (libc, libstdc++/libc++).

В конфиге для такой раскладки:

```toml
[game]
data_dir = "../data"

[script]
main = "../scripts/main.as"
```

## Отдельный пользователь

Не запускайте сервер от root.

```bash
sudo useradd --system --home-dir /opt/gtasa-online --shell /usr/sbin/nologin gso
sudo chown -R gso:gso /opt/gtasa-online
```

## systemd

`/etc/systemd/system/gtasa-online.service`:

```ini
[Unit]
Description=GTASA: Online server
After=network-online.target
Wants=network-online.target

[Service]
User=gso
WorkingDirectory=/opt/gtasa-online
ExecStart=/opt/gtasa-online/bin/gso_server --config /opt/gtasa-online/config/server.toml
Restart=on-failure
RestartSec=3
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now gtasa-online
journalctl -u gtasa-online -f      # лог сервера
```

Сервер пишет лог построчно в стандартный вывод, поэтому в журнале он виден сразу.

## Сеть

Сервер слушает один **UDP**-порт (по умолчанию 7777). Его нужно открыть в брандмауэре и,
если сервер за NAT, пробросить на маршрутизаторе.

```bash
sudo ufw allow 7777/udp                                              # ufw
sudo firewall-cmd --permanent --add-port=7777/udp && sudo firewall-cmd --reload   # firewalld
```

:::caution
Протокол пока не шифруется и не проверяет подлинность игроков. Не полагайтесь на имя
игрока как на идентификатор.
:::

## Проверка перед выкладкой

Прогоните конфиг и скрипты на ограниченном числе тиков — сервер загрузит данные,
скомпилирует скрипт, вызовет `onStart` и выйдет:

```bash
./bin/gso_server --config config/server.toml --ticks 100
```

Код возврата не равен нулю, если конфиг, данные или скрипт не загрузились.

## Обновление

1. Соберите новую версию и проверьте её с вашим конфигом через `--ticks`.
2. Замените `bin/gso_server` и при необходимости скрипты.
3. `sudo systemctl restart gtasa-online`.

Изменения в конфиге и скриптах применяются только при перезапуске: перезагрузки «на
лету» пока нет. Перезапуск отключает всех игроков.

## Нагрузка

Сервер однопоточный. Объём работы растёт с числом игроков: на каждого поддерживается
`vehicles_per_player + peds_per_player` сущностей, и состояние видимых сущностей
отправляется каждому игроку `snapshot_rate` раз в секунду. Измерений под большой нагрузкой
пока не проводилось.
