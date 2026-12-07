---
title: Функции сервера
---

# Функции сервера

Функции, которые сервер предоставляет скриптам. Их можно вызывать из любого места кода.

| Функция | Что делает |
|---|---|
| [`log`](#log) | пишет строку в лог |
| [`playerCount`](#playercount) | число игроков на сервере |
| [`vehicleCount`](#vehiclecount) | число машин окружения |
| [`pedCount`](#pedcount) | число пешеходов окружения |
| [`gameHour`, `gameMinute`](#gamehour-gameminute) | время суток в мире |
| [`setGameTime`](#setgametime) | задаёт время суток |
| [`weather`, `setWeather`](#weather-setweather) | погода в мире |
| [`gameMinuteDuration`, `setGameMinuteDuration`](#gameminuteduration-setgameminuteduration) | скорость хода часов |

Те же объявления лежат в файле `scripts/as.predefined` — его понимают
[редакторы кода](editor.md).

## log

```angelscript
void log(const string &in text)
```

Пишет строку в лог сервера с префиксом `[script]`. Основной способ увидеть, что делает
скрипт.

```angelscript
log("round started");                 // [script] round started
log("players: " + playerCount());     // [script] players: 3
```

## playerCount

```angelscript
uint playerCount()
```

Возвращает число подключённых игроков.

## vehicleCount

```angelscript
uint vehicleCount()
```

Возвращает число машин окружения, которые сервер ведёт прямо сейчас. Зависит от числа
игроков и параметра [`ambient.vehicles_per_player`](../server/configuration.md#ambient);
пока игроков нет, равно нулю.

## pedCount

```angelscript
uint pedCount()
```

Возвращает число пешеходов окружения, которые сервер ведёт прямо сейчас.

## Время и погода

Время суток и погода в мире одни на всех игроков, их ведёт сервер. Начальные значения
задаются в секции [`[world]`](../server/configuration.md#world) конфига, а скрипт может менять
их на ходу — игроки увидят изменение сразу. Эти функции доступны начиная с версии сервера,
следующей за 0.1.0.

### gameHour, gameMinute

```angelscript
uint gameHour()
uint gameMinute()
```

Текущее время в мире: час от 0 до 23 и минута от 0 до 59.

```angelscript
if (gameHour() >= 22 || gameHour() < 6)
{
    log("it is night in the game");
}
```

### setGameTime

```angelscript
void setGameTime(uint hour, uint minute)
```

Задаёт время суток для всех игроков. Если `hour` больше 23 или `minute` больше 59, функция
бросает исключение: оно попадёт в лог, время не изменится.

```angelscript
setGameTime(6, 30);   // рассвет
```

### weather, setWeather

```angelscript
uint weather()
void setWeather(uint id)
```

Номер погоды — тот же, что использует сама игра. Смена происходит мгновенно.

| Номер | Погода |
|---|---|
| 0–4 | Лос-Сантос: от очень ясного (0) до пасмурного (4), 2 и 3 — со смогом |
| 5–7 | Сан-Фиерро: ясно, очень ясно, пасмурно |
| 8 | дождь с грозой |
| 9 | туман |
| 10–12 | Лас-Вентурас: ясно, очень ясно, пасмурно |
| 13–15 | сельская местность: очень ясно, ясно, пасмурно |
| 16 | дождь |
| 17–18 | пустыня, ясно |
| 19 | песчаная буря |
| 20 | под водой (зеленоватая дымка) |

Номера больше 255 вызывают исключение. Номера от 21 и выше игра принимает, но выглядят они
непредсказуемо.

```angelscript
void onStart()
{
    setGameTime(21, 0);
    setWeather(8);       // вечерняя гроза
}
```

### gameMinuteDuration, setGameMinuteDuration

```angelscript
uint gameMinuteDuration()
void setGameMinuteDuration(uint milliseconds)
```

Сколько реальных миллисекунд длится одна игровая минута. По умолчанию 1000 — сутки в игре
проходят за 24 реальные минуты, как в одиночной игре. Значение 0 останавливает часы.

```angelscript
setGameMinuteDuration(60000);  // игровое время идёт как настоящее
setGameMinuteDuration(0);      // вечный полдень, если перед этим вызвать setGameTime(12, 0)
```

## Чего пока нет

Кроме времени и погоды, скрипт пока не управляет игрой: функций для
перемещения игроков, создания машин, отправки сообщений и подобного ещё нет. Они будут
добавляться, и этот справочник будет расти вместе с ними. Здесь перечислено только то,
что уже работает.
