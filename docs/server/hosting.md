---
title: Постоянный сервер
---

# Постоянный сервер

Эта страница — о том, как держать сервер запущенным на удалённой машине (VPS).

## Порт

Сервер слушает один **UDP**-порт (по умолчанию 7777). Откройте его в брандмауэре; если
машина за домашним роутером — пробросьте порт на роутере.

```bash
sudo ufw allow 7777/udp          # Ubuntu / Debian с ufw
```

```bash
sudo firewall-cmd --permanent --add-port=7777/udp && sudo firewall-cmd --reload   # Fedora, CentOS
```

## Отдельный пользователь

Не запускайте сервер от `root`. Положите его, например, в `/opt/gtasa-online` и заведите
для него пользователя:

```bash
sudo useradd --system --home-dir /opt/gtasa-online --shell /usr/sbin/nologin gso
sudo chown -R gso:gso /opt/gtasa-online
```

## Автозапуск через systemd

Создайте файл `/etc/systemd/system/gtasa-online.service`:

```ini
[Unit]
Description=GTASA: Online server
After=network-online.target
Wants=network-online.target

[Service]
User=gso
WorkingDirectory=/opt/gtasa-online
ExecStart=/opt/gtasa-online/gso_server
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
sudo systemctl enable --now gtasa-online    # запустить и включить автозапуск
```

Повседневные команды:

```bash
sudo systemctl restart gtasa-online   # перезапуск — после правки конфига или скриптов
sudo systemctl status gtasa-online    # состояние
journalctl -u gtasa-online -f         # лог в реальном времени
```

## Выкладка новых скриптов

1. Проверьте скрипты локально: `./gso_server --ticks 100` должен завершиться без ошибок.
2. Скопируйте папку `scripts/` на сервер.
3. `sudo systemctl restart gtasa-online`.

Перезапуск отключает всех игроков: перезагрузки скриптов «на лету» пока нет.

:::caution Ошибка в скрипте = сервер не поднимется
Если скрипт не компилируется, сервер не запускается совсем. Поэтому шаг 1 пропускать не
стоит.
:::

## Обновление сервера

Скачайте новую версию со страницы
[релизов](https://github.com/sawich/gtasa-online-docs/releases), замените файл `gso_server`
новым и перезапустите службу. Папки `config/`, `scripts/` и
`data/` обновление не затрагивает. Перед обновлением загляните в описание версии:
скриптовый API ещё меняется.

## Безопасность

Соединение пока не шифруется, а личность игрока не проверяется: имя присылает сам клиент.
Не стройте на имени права доступа.
