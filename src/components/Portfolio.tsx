"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "EnerGO: приложение для аренды пауэрбанков",
    category: ["IoT", "Чаты", "Apple Pay и Google Pay"],
    stats: ["1 млн. активных пользователей", "6,6к оценок в App Store и Google Play"],
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    title: "Мотиваторы: приложение для трекинга привычек",
    category: ["Лайфстайл", "Видео"],
    stats: ["200к активных пользователей"],
    video: "https://www.w3schools.com/html/movie.mp4",
  },
  {
    title: "KEM: платформа мобильных платежей в Кувейте",
    category: ["Финтех", "Привязка банковских карт", "QR-коды"],
    stats: ["$1 млн инвестиций"],
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    title: "WAW: приложение со скидочными купонами",
    category: ["E-commerce", "Карты и GPS"],
    stats: ["130к активных пользователей"],
    video: "https://www.w3schools.com/html/movie.mp4",
  },
];

export default function Portfolio() {
  return (
    <section className="bg-gray-900 text-white">
      {projects.map((project, index) => (
        <div key={index} className="relative h-screen w-full">
          {/* Фоновое видео для каждого проекта */}
          <video
            className="absolute top-0 left-0 w-full h-full object-cover"
            autoPlay
            loop
            muted
          >
            <source src={project.video} type="video/mp4" />
            Ваш браузер не поддерживает видео.
          </video>

          {/* Затемняющий градиент */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/90"></div>

          {/* Контент */}
          <div className="relative z-10 flex flex-col justify-end items-start h-full text-left px-8 md:px-20 pb-16">
            <motion.h2
              className="text-4xl md:text-6xl font-extrabold leading-tight text-white"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              {project.title}
            </motion.h2>

            <p className="mt-4 text-lg md:text-xl text-gray-300">
              {project.category.join(" • ")}
            </p>

            <ul className="mt-3 space-y-2">
              {project.stats.map((stat, i) => (
                <li key={i} className="text-gray-200 flex items-center gap-2">
                  ✅ {stat}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </section>
  );
}
