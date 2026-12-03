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
| Початковий запуск | Success | Success | [Run 1](https://github.com/Contium47/software-quality/actions/runs/47126391084) |
| Контрольоване порушення | Failure | Failure | [Run 2](https://github.com/Contium47/software-quality/actions/runs/47127618347) |
| Після виправлення | Success | Success | [Run 3](https://github.com/Contium47/software-quality/actions/runs/47128100734) |

## Аналіз невдалого запуску

- **Step, що завершився невдало:** `Run ESLint` (`npm run lint`)
- **Правило ESLint:** `no-unused-vars` (`'unusedValue' is assigned a value but never used`)
- **Причина порушення:** У функцію `calculateOrderTotal` у файлі `lb7/src/order-utils.js` було додано змінну `unusedValue`, яка не використовується, що призвело до помилки ESLint (`exit code 1`).
- **Чому наступний Step не виконався:** Крок `Run Unit and Component Integration Tests` не виконався, оскільки workflow зупинився після неуспішного кроку `Run ESLint`.
- **Спосіб виправлення:** Видалено змінну `unusedValue` із `lb7/src/order-utils.js` та виконано повторний `push` у гілку `lb7`, після чого запуск `Code Quality` завершився успішно.

## Pull Request

**Посилання:** (https://github.com/Contium47/software-quality/pull/8)

**Результат Checks:** Success — усі перевірки `Code Quality` (`quality (push)` та `quality (pull_request)`) пройдені успішно.

## Висновок

Створено файл src/order-utils.js з функціями calculateOrderTotal та calculateOrderWithDelivery. Виконано статичний аналіз ESLint: виправлено 3 помилки (2× no-unused-vars, 1× no-undef). Додано 2 unit-тести, всі тести пройдено. Створено GitHub Actions workflow для автоматичної перевірки якості коду.

## Контрольні питання
1. Що таке статичний аналіз програмного коду? Перевірка коду без його запуску для пошуку помилок і проблем.

2. Чим Static Analysis відрізняється від Dynamic Testing? Static Analysis перевіряє код без запуску, а Dynamic Testing під час виконання програми.

3. Чому успішні Unit Tests не гарантують високої якості коду? Тести перевіряють лише окремі випадки, але не всі можливі помилки.

4. Для чого використовується ESLint? Для пошуку помилок і перевірки стилю JavaScript-коду.

5. Що перевіряють правила no-unused-vars та no-undef? no-unused-vars шукає невикористані змінні, а no-undef невизначені змінні.

6. Чим відрізняються off, warn та error? off вимикає правило, warn показує попередження, error повідомляє про помилку.

7. Чому після виправлення коду необхідно запускати тести? Щоб переконатися, що виправлення не зламало інші частини програми.

8. Для чого використовується --max-warnings 0? Щоб будь-яке попередження ESLint вважалося помилкою.

9. Що таке Continuous Integration? Автоматична перевірка коду після кожної зміни.

10. Яку задачу вирішує GitHub Actions? Автоматизує запуск тестів і перевірок у GitHub.

11. Для чого використовуються actions/checkout та actions/setup-node? checkout завантажує код репозиторію, а setup-node встановлює потрібну версію Node.js.

12. Чому в CI використовується npm ci? Для швидкого та стабільного встановлення залежностей відповідно до package-lock.json.