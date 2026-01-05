# Backend README

Этот проект представляет собой бэкенд на Node.js с использованием Express и Prisma.

## 🚀 Команды для разработки

### 1. Запуск сервера:

```
pnpm dev
```

Завершение:

- Сервер запустится по адресу: [http://localhost:4000](http://localhost:4000)

---

### 2. Открыть Prisma Studio (GUI для БД):

```
npx prisma studio
```

Завершение:

- Откроется в браузере по адресу: [http://localhost:5555](http://localhost:5555)

---

### 3. Запуск миграции базы данных (только при первом запуске или изменении схемы):

```
npx prisma migrate dev --name init
```

Завершение:

- Создает или обновляет базу данных в соответствии с `schema.prisma`

---

### 4. Генерация Prisma Client (после изменения модели в schema.prisma):

```
npx prisma generate
```

Завершение:

- Обновляет клиент для работы с БД в коде

---

## 📁 Структура проекта

- `src/` — исходный код сервера
- `prisma/` — файлы схемы и миграций БД
- `.env` — файл с переменными окружения

---

## 💡 Замечание

Файл `.env` должен содержать строку:

```
DATABASE_URL="file:./dev.db"
```

Это указывает Prisma на локальную SQLite базу данных.

---

## 🧪 Пример API-запросов

### Вход по Email/Телефону:

**POST** `/api/login`

```json
{ "email": "test@mail.com" }
```

### Получение урока по slug:

**GET** `/api/lesson/rogozhka`

---

## 🔗 Полезные ссылки

- Prisma: [https://www.prisma.io/docs](https://www.prisma.io/docs)
- Express: [https://expressjs.com/](https://expressjs.com/)
- PNPM: [https://pnpm.io/](https://pnpm.io/)
