"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "Андрей Смирнов",
    company: "CEO, Ecom Store",
    text: "Сайт вырос в x3 по продажам после оптимизации UX и AI-аналитики!",
    avatar: "/avatars/andrey.jpg",
    category: "E-commerce",
  },
  {
    name: "Екатерина Орлова",
    company: "CMO, SaaS-платформа",
    text: "Благодаря AI-маркетингу снизили стоимость лида на 45%.",
    avatar: "/avatars/ekaterina.jpg",
    category: "SaaS",
  },
  {
    name: "Иван Петров",
    company: "Основатель AI-стартапа",
    text: "Разработка AI-продукта прошла в 2 раза быстрее, чем ожидали.",
    avatar: "/avatars/ivan.jpg",
    category: "AI & Автоматизация",
  },
  {
    name: "Сергей Ковалев",
    company: "Руководитель маркетинга",
    text: "SEO и контент-маркетинг от UPLY дал нам +300% органического трафика!",
    avatar: "/avatars/sergey.jpg",
    category: "Маркетинг",
  },
];

export default function ReviewsBlock() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length);
    }, 5000); // Автопрокрутка каждые 5 секунд
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-gray-50 text-black text-center">
      <div className="container mx-auto max-w-6xl px-6">
        {/* Заголовок */}
        <motion.h2
          className="text-5xl font-bold"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Что говорят <span className="text-gray-600">наши клиенты</span>
        </motion.h2>
        <p className="mt-4 text-lg text-gray-700 font-light">
          Мы не просто разрабатываем. Мы добиваемся результата.
        </p>

        {/* Лента отзывов */}
        <div className="relative mt-12 overflow-hidden">
          <motion.div
            className="flex space-x-6 w-max"
            animate={{ x: `-${currentIndex * 100}%` }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                className="w-80 p-6 bg-white border border-gray-300 shadow-lg rounded-lg flex-shrink-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <div className="flex items-center space-x-4">
                  <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full" />
                  <div className="text-left">
                    <h3 className="text-lg font-semibold">{review.name}</h3>
                    <p className="text-sm text-gray-500">{review.company}</p>
                  </div>
                </div>
                <p className="mt-4 text-gray-700 text-base">“{review.text}”</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CTA */}
        <motion.a
          href="#"
          className="mt-10 inline-block bg-black text-white px-8 py-4 rounded-md text-lg font-semibold shadow-md hover:bg-gray-800 transition-transform transform hover:scale-110"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Оставить отзыв
        </motion.a>
      </div>
    </section>
  );
}
