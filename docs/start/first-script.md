---
title: Первый скрипт
---

# Первый скрипт

Откройте `scripts/main.as` в любом текстовом редакторе. В нём уже есть несколько функций.
Замените содержимое файла на это:

```angelscript title="scripts/main.as"
void onStart()
{
    log("my first script is running");
}

void onPlayerJoin(uint playerId, const string &in name)
{
    log("hello, " + name + "! players online: " + playerCount());
}
```

Сохраните файл и перезапустите сервер (`Ctrl+C`, затем `./gso_server`). В логе появится:

```text
[script] my first script is running
```

а при входе игрока — приветствие.

## Что здесь произошло

- Вы **не вызываете** `onStart` и `onPlayerJoin` сами. Это *обработчики событий*: сервер
  находит в скрипте функции с такими именами и вызывает их в нужный момент.
- `log(...)` и `playerCount()` — *функции сервера*: то, что сервер даёт скрипту.
- Скрипт читается один раз при запуске. **После правки сервер нужно перезапустить.**

## Проверка без запуска «всерьёз»

Чтобы быстро проверить, что скрипт компилируется, запустите сервер на несколько шагов —
он загрузит скрипт, вызовет `onStart` и сразу выйдет:

```bash
./gso_server --ticks 10
```

Если в скрипте ошибка, сервер покажет файл, строку и описание:

```text
[script] …/scripts/main.as(3,25): error: Expected expression value
startup error: failed to compile …/scripts/main.as
```

## Куда дальше

- [Как устроены скрипты](../sdk/overview.md) — жизненный цикл и правила.
- [AngelScript за 10 минут](../sdk/language.md) — если язык вам незнаком.
- [События](../sdk/events.md) и [функции сервера](../sdk/api.md) — полный справочник.
- [Примеры](../sdk/examples.md) — готовые фрагменты.
