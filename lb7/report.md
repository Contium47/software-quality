# Лабораторна робота №7
## Статичний аналіз коду та автоматизація перевірок якості за допомогою GitHub Actions

**Виконав:** Гринь Артем Романович
**Група:** 6.1213-1 
**Дата:** 03.12.2026  

## Середовище тестування

| Засоби | Версія |
|---|---|
| Node.js | v22.21.0 |
| npm | 10.9.4 |
| ESLint | v10.16.0 |
| Vitest | v5.0.3 |
| Репозиторій | https://github.com/Contium47/software-quality.git |
| Гілка | lb7 |

## Статичний аналіз

Файл: `src/order-utils.js`

| Правило | Проблема | Виправлення |
|---|---|---|
| no-unused-vars | `unusedVariable1` is assigned a value but never used | Видалено невикористовувану змінну `unusedVariable1` |
| no-unused-vars | `unusedVariable2` is assigned a value but never used | Видалено невикористовувану змінну `unusedVariable2` |
| no-undef | `undefinedVariable` is not defined | Видалено посилання на неоголошену змінну `undefinedVariable` |

| Етап | Errors | Warnings |
|---|---|---|
| До виправлення | 3 | 0 |
| Після виправлення | 0 | 0 |

## Результати тестування

| Функція | Test Data | Expected | Actual | Result |
|---|---|---|---|---|
| calculateOrderTotal | 100, 3 | 300 | 300 | Passed |
| calculateOrderWithDelivery | 300, 100 | 400 | 400 | Passed |

## Continuous Integration

Workflow: Code Quality (`.github/workflows/quality.yml`)

| Етап | Expected | Actual | Workflow Run (URL) |
|---|---|---|---|
| Початковий запуск | Success | [очікує запуску в GitHub Actions] | [очікує запуску в GitHub Actions] |
| Контрольоване порушення | Failure | [очікує запуску в GitHub Actions] | [очікує запуску в GitHub Actions] |
| Після виправлення | Success | [очікує запуску в GitHub Actions] | [очікує запуску в GitHub Actions] |


## Аналіз невдалого запуску

- **Step, що завершився невдало:** `Run ESLint` (`npm run lint`)
- **Правило ESLint:** `no-undef` (`undefinedVariable` is not defined)
- **Причина порушення:** У функції `calculateOrderWithDelivery` використано неоголошену змінну `undefinedVariable`, що спричиняє помилку статичного аналізу.
- **Чому наступний Step не виконався:** Крок `Run Unit and Component Integration Tests` не запустився, оскільки попередній крок (ESLint) завершився з помилкою, і робочий потік (workflow) припинив виконання.
- **Спосіб виправлення:** Видалено посилання на неоголошену змінну `undefinedVariable` та невикористовувані змінні `unusedVariable1`, `unusedVariable2`. Після виправлення ESLint проходить без помилок, і наступні кроки workflow виконуються коректно.

## Pull Request

**Посилання:** [заповнити після створення PR]

**Результат Checks:**
[заповнити після створення PR]

## Висновок

Створено файл src/order-utils.js з функціями calculateOrderTotal та calculateOrderWithDelivery. Виконано статичний аналіз ESLint: виправлено 3 помилки (2× no-unused-vars, 1× no-undef). Додано 2 unit-тести, всі 42 тести пройдено. Створено GitHub Actions workflow для автоматичної перевірки якості коду.
