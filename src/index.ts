import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const PORT = process.env.PORT || 4000;
const app = express();
app.use(cors());
app.use(express.json());

const prisma = new PrismaClient();

// ================================
//   API: Авторизация (email + phone)
// ================================
app.post("/api/auth", async (req, res) => {
  const { email, phone } = req.body;

  const user = await prisma.user.findFirst({
    where: { email, phone },
  });

  if (!user) {
    return res.status(403).json({ error: "Access denied" });
  }

  res.json({ message: "ok" });
});

// ================================
//   API: Получение урока по slug
// ================================
app.get("/api/lesson/:slug", async (req, res) => {
  const { slug } = req.params;

  const lesson = await prisma.lesson.findUnique({
    where: { slug },
    select: {
      title: true,
      description: true,
      videoUrl: true, // хранится только videoId !!!
    },
  });

  if (!lesson) {
    return res.status(404).json({ error: "Lesson not found" });
  }

  res.json({
    title: lesson.title,
    description: lesson.description,
    videoId: lesson.videoUrl,
  });
});

// ================================
//   Запуск сервера
// ================================

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
