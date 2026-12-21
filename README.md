# Ресторан «Эльбрус»

Главная страница сайта доставки ресторана «Эльбрус»: React + TypeScript + Vite.

## Запуск

```bash
npm install
npm run dev
```

Сборка: `npm run build`, проверка типов: `npx tsc -b`, линтер: `npm run lint`.

## Структура

- `src/data/menu.ts` — категории и блюда (пока моковые данные, позже — Postgres + Drizzle)
- `src/types/menu.ts` — типы `Category`, `MenuItem`, `CartLine`
- `src/store/cart.tsx` — корзина на React Context + `localStorage` (визуальная, без оформления заказа)
- `src/components/layout` — шапка и подвал
- `src/components/home` — герой, навигация по категориям, секции меню, карточка блюда, «Наше кафе», контакты
- `src/components/cart` — выдвижная корзина
- `src/index.css` — тема (CSS-переменные) и все стили

## Ассеты

Фотографии блюд и фонов пока заменены заглушками (градиент + эмодзи). Чтобы подставить реальные фото, положите их в `public/images` и укажите путь в поле `image` у блюда в `src/data/menu.ts`.
