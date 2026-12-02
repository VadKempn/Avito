# Практика по архитектуре UI-тестов

Два теста для TestBoard: проверка ошибок пустой формы и вход через API с проверкой email в профиле.

## Структура

- `pages/` — локаторы и действия главной страницы, формы входа и профиля.
- `helpers/auth.js` — вход через API и установка сессии в браузере.
- `fixtures/auth.fixture.js` — фикстура `authedPage`.
- `configs/environment.js` — адрес сайта и данные аккаунта из `.env`.
- `tests/practice/login.spec.js` — сценарии и проверки.

## Подготовка

Нужен Node.js 22.15 или новее.

```sh
npm ci
npx playwright install chromium
```

Скопируйте `.env.example` в `.env` и укажите email и пароль своего учебного аккаунта TestBoard. Файл `.env` исключён из Git. Тест пустой формы не требует аккаунта.

## Запуск

```sh
npm test -- tests/practice -g "Пустая форма"
npm test -- tests/practice -g "Вход через API"
npm test -- tests/practice --repeat-each=3
npm run report
```
