---
title: AngelScript за 10 минут
---

# AngelScript за 10 минут

AngelScript похож на C++, C# и Java. Если вы писали на одном из них, почти всё будет
знакомо. Здесь — только то, что нужно для скриптов сервера; полное описание — в
[официальном руководстве](https://www.angelcode.com/angelscript/sdk/docs/manual/doc_script.html).

## Переменные и типы

У каждой переменной есть тип, и он не меняется.

```angelscript
int lives = 3;            // целое со знаком
uint players = 0;         // целое без знака: только 0 и больше
float speed = 12.5f;      // дробное
bool enabled = true;      // истина / ложь
string title = "hello";   // строка
const uint MAX = 32;      // константа
```

:::caution `uint` не бывает отрицательным
`uint x = 0; x--;` даст не `-1`, а огромное число (4294967295). Номера игроков и тиков —
`uint`, поэтому перед вычитанием проверяйте, что уменьшаемое больше.
:::

## Строки

```angelscript
string name = "Carl";
string text = "player " + name;      // склейка
string info = "id " + 7;             // числа приклеиваются автоматически
uint len = name.length();            // 4
bool same = (name == "Carl");        // сравнение
string part = name.substr(0, 2);     // "Ca"
int pos = name.findFirst("r");       // 2, либо -1, если не найдено
```

## Условия и циклы

```angelscript
if (players == 0)
{
    log("empty");
}
else if (players < 5)
{
    log("a few");
}
else
{
    log("crowded");
}

for (uint i = 0; i < 3; i++)
{
    log("step " + i);
}

uint n = 3;
while (n > 0)
{
    n--;
}
```

## Функции

```angelscript
uint secondsToTicks(uint seconds)
{
    return seconds * 50;
}

void announce(const string &in text)
{
    log("*** " + text + " ***");
}
```

Запись `const string &in` означает «строка передаётся в функцию только для чтения, без
копирования». Так объявляются строковые параметры в обработчиках событий — просто
повторяйте эту форму.

## Массивы

```angelscript
array<uint> ids;                 // пустой массив
array<string> names = {"a", "b"};

ids.insertLast(10);              // добавить в конец
ids.insertLast(20);
uint count = ids.length();       // 2
uint first = ids[0];             // 10
ids.removeAt(0);                 // удалить по индексу
int where = ids.find(20);        // индекс или -1

for (uint i = 0; i < ids.length(); i++)
{
    log("id " + ids[i]);
}
```

Обращение за границу массива (`ids[5]` при двух элементах) — ошибка времени выполнения:
обработчик прервётся, в логе появится сообщение.

## Классы

```angelscript
class Player
{
    uint id;
    string name;
    uint score = 0;

    void addScore(uint points)
    {
        score += points;
    }
}
```

Объекты классов — *ссылочные*. Переменная с `@` — это ссылка (handle) на объект, она
может быть пустой (`null`):

```angelscript
Player p;                 // создать объект
p.name = "Carl";

Player@ other = p;        // вторая ссылка на тот же объект
other.addScore(5);        // p.score теперь тоже 5

Player@ nobody = null;
if (nobody is null)       // ссылки сравнивают через is / !is
{
    log("no player");
}

array<Player@> players;   // массив ссылок на игроков
players.insertLast(p);
```

Обращение к полю пустой ссылки (`nobody.name`) — ошибка времени выполнения.

## Перечисления

```angelscript
enum RoundState
{
    Waiting,
    Running,
    Finished
}

RoundState state = Waiting;

void onStart()
{
    if (state == Waiting)
    {
        state = Running;
    }
}
```

## Глобальные переменные

Переменная, объявленная вне функций, существует всё время работы сервера и видна во всех
файлах скрипта.

```angelscript
uint totalJoins = 0;

void onPlayerJoin(uint playerId, const string &in name)
{
    totalJoins++;
}
```

## Комментарии

```angelscript
// однострочный

/* многострочный
   комментарий */
```
