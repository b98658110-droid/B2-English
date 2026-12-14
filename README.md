# B2+ Grammar

Интерактивный справочник по грамматике английского уровня B2+. В нём 10 тем, для каждой есть объяснения на русском, примеры, типичные ошибки, тест с подсчётом баллов и графики прогресса.

**Стек:** React 19 · TypeScript · Vite · Tailwind CSS v4 · [Motion](https://motion.dev) · [Anime.js](https://animejs.com) · [shadcn/ui charts](https://ui.shadcn.com/charts) (Recharts)

## Запуск локально

```bash
npm install
npm run dev
```

## Публикация на GitHub Pages

1. Создайте репозиторий на GitHub и загрузите в него все файлы проекта. Папки `node_modules` и `dist` загружать не нужно.
2. Откройте **Settings → Pages** и в поле **Source** выберите **GitHub Actions**.
3. После каждого push в ветку `main` сайт будет собираться и публиковаться автоматически (workflow лежит в `.github/workflows/deploy.yml`).
4. Сайт откроется по адресу `https://<username>.github.io/<repo>/`.

## Структура

```
src/
  data/topics.ts           ← весь учебный контент и тесты
  components/Hero.tsx      ← главный экран (Anime.js + Motion)
  components/TopicGrid.tsx ← карточки тем
  components/TopicPage.tsx ← страница темы с оглавлением
  components/Blocks.tsx    ← формулы, таблицы, примеры, ошибки
  components/Quiz.tsx      ← тест с баллами
  components/ProgressCharts.tsx ← графики shadcn
  components/ui/chart.tsx  ← компонент shadcn/ui chart
```

Чтобы поправить текст или добавить вопрос, редактируйте `src/data/topics.ts`. Внутри текста работает разметка: `**выделение**`, `~~ошибка~~`, `` `формула` ``.

Прогресс хранится только в браузере пользователя (localStorage).
