# Liss — portfolio

Статический сайт: `index.html`, `tullysub.html`, стили, `main.js` и папка `assets/`. Без сборки и зависимостей.

## Как посмотреть локально
Открой `index.html` двойным кликом в браузере.

## Как выложить на Vercel
1. На github.com → **New repository** → имя, например `portfolio` → **Create**.
2. На странице репозитория → **uploading an existing file** → перетащи туда всё содержимое этой папки (`index.html`, `styles.css`, `main.js`, `README.md`, папку `assets`) → **Commit changes**.
3. На vercel.com → войти через GitHub → **Add New… → Project** → выбрать репозиторий → **Deploy**. Настройки менять не нужно.
4. Готово: адрес вида `portfolio-xxx.vercel.app`. Любые изменения в GitHub выкатываются на сайт сами.

## Где что править
- **Общая шапка** — `components/site-header.html`. После правки запусти `node scripts/sync-header.mjs` и закоммить обновлённые страницы. `node scripts/sync-header.mjs --check` проверяет, что они синхронизированы. Для просмотра и публикации готовых HTML Node.js не нужен.
- **Тексты EN/RU** — в начале `main.js`, объект `I18N`. Ключи совпадают с атрибутами `data-i18n` в `index.html`.
- **Навигация и контакты в шапке** — в `components/site-header.html`.
- **Иконка GeologyScience** — сейчас заглушка «GS», помечена `TODO`.
- **Язык по ссылке** — `?lang=ru` или `?lang=en` в конце адреса (удобно для резюме на hh.ru).
- **Звёздочки на фоне** — функции `buildSky` и `draw` в `main.js`.
