# Миллиметр — Premium Landing

Лендинг премиального цеха по распилу плитных материалов (ЛДСП, МДФ, фанера,
массив) в стилистике «индустриальный шик»: глубокий графит + натуральный дуб
+ стальной серый.

Собран как независимый фронтенд — без бэкенда и баз данных.

## Стек

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS 4** (через `@tailwindcss/vite`)
- **Framer Motion 12** — scroll / reveal / magnetic-анимации
- Шрифт: **Manrope** (с фолбэком на Inter) с Google Fonts

## Структура

```
src/
  App.tsx
  index.css                  # Tailwind + theme tokens (ink / oak / steel)
  main.tsx
  components/
    Header.tsx               # Sticky glass navigation + mobile-меню
    Hero.tsx                 # Параллакс, staggered-заголовок, магнитные CTA
    Services.tsx             # Сетка услуг с 3D-tilt и cursor-glow
    WhyUs.tsx                # Счётчики + блок преимуществ
    Process.tsx              # Таймлайн с заполнением по скроллу
    CTA.tsx                  # Форма заявки
    Footer.tsx               # Подвал + крупный wordmark
    LaserDivider.tsx         # Разделители-лазеры между секциями
    MagneticButton.tsx       # Магнитный hover для кнопок
    Reveal.tsx               # Reveal-on-scroll обёртка
```

## Запуск

```bash
npm install
npm run dev        # локально на http://localhost:5173
npm run build      # production-сборка в ./dist
npm run preview    # превью production-сборки
npm run lint
```

## Дизайн-токены

В `src/index.css` заданы кастомные Tailwind-цвета:

- `ink-950 … ink-500` — тёмная графитовая палитра фона и карточек
- `oak-50 … oak-600` — акцент «натуральный дуб»
- `steel-200 … steel-400` — нейтральный стальной серый для текста

Дизайн полностью адаптивный (Mobile First), учитывает `prefers-reduced-motion`
для магнитных и параллакс-эффектов.
