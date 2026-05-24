# 🃏 Memory Cards Game

Гра на запам'ятовування карток, побудована на React + Vite + Zustand. Мета — знайти всі пари однакових карток за мінімальну кількість ходів.

## Автор

- **Ім'я:** bababyiye
- **Репозиторій:** https://github.com/bababyiye/COP_LAB5

## Технології

| Технологія | Версія | Призначення |
|---|---|---|
| React | ^19.1.1 | UI-бібліотека |
| Vite | ^7.1.7 | Збірник / dev-сервер |
| Zustand | ^5.0.8 | Стан застосунку |
| React Router DOM | ^7.9.5 | Маршрутизація |
| React Hook Form | ^7.66.0 | Форми |
| Yup | ^1.7.1 | Валідація |

## Вимоги

- Node.js >= 18.x
- npm >= 9.x

## Встановлення та запуск

```bash
# 1. Клонувати репозиторій
git clone https://github.com/bababyiye/COP_LAB5.git
cd COP_LAB5/MemoryGame/memory-cards-game

# 2. Встановити залежності
npm install

# 3. Запустити в режимі розробки
npm run dev
```

Застосунок буде доступний за адресою: `http://localhost:5173`

## Основні команди

```bash
npm run dev        # Запуск dev-сервера з HMR
npm run build      # Продакшн збірка в папку /dist
npm run preview    # Локальний перегляд продакшн збірки
npm run lint       # Перевірка коду ESLint
npm run storybook  # Запуск Storybook (документація компонентів)
npm run build-storybook  # Збірка статичного Storybook
```

## Конфігурація

Проєкт використовує такі конфігураційні файли:

- `vite.config.js` — налаштування Vite збірника
- `eslint.config.js` — правила ESLint для якості коду
- `.storybook/main.js` — конфігурація Storybook

### Змінні середовища

Для налаштування проєкту можна створити файл `.env.local`:

```env
VITE_APP_TITLE=Memory Cards Game
VITE_APP_VERSION=1.0.0
```

## Структура проєкту

```
src/
├── components/
│   ├── Board/          # Ігрове поле (сітка карток)
│   ├── Card/           # Окрема картка
│   ├── CookieConsent/  # GDPR cookie банер
│   └── UI/
│       └── Modal/      # Модальне вікно
├── hooks/
│   └── useGameSettings.js
├── pages/
│   ├── GamePage.jsx    # Сторінка гри
│   ├── StartPage.jsx   # Стартова сторінка
│   └── ResultsPage.jsx # Результати
├── store/              # Zustand store
├── utils/              # Утиліти
└── styles/             # Глобальні стилі
```

## Документація компонентів

Документація компонентів доступна через Storybook:

```bash
npm run storybook
# Відкрити http://localhost:6006
```

Також доступна згенерована JSDoc документація в папці `docs/`.

## Відео
- **Storybook:** https://youtu.be/d3lHOytoyWM
- **JSDoc Documentation:** https://youtu.be/z6eBpdmhWxQ


## Ліцензія

Цей проєкт розповсюджується під ліцензією **MIT**. Детальніше — у файлі [LICENSE](./LICENSE).

Звіт про ліцензії залежностей знаходиться у файлі [licenses-report.md](./licenses-report.md).

## Privacy Policy

Інформація про збір та використання даних — у файлі [PRIVACY_POLICY.md](./PRIVACY_POLICY.md).
