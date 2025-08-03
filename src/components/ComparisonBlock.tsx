"use client";

import { motion } from "framer-motion";
import ComparisonTable from "./ComparisonTable";
import ComparisonCards from "./ComparisonCards";

// Данные таблицы
const comparisonData = [
  {
    parameter: "Скорость работы",
    uply: { text: "Быстро", icon: "check" },
    freelancer: { text: "Медленно", icon: "cross" },
    agency: { text: "Средне", icon: "minus" },
  },
  {
    parameter: "Цена",
    uply: { text: "Сбалансированная", icon: "check" },
    freelancer: { text: "Дешево", icon: "check" },
    agency: { text: "Дорого", icon: "cross" },
  },
  {
    parameter: "Контроль за проектом",
    uply: { text: "Полный", icon: "check" },
    freelancer: { text: "Отсутствует", icon: "cross" },
    agency: { text: "Частичный", icon: "minus" },
  },
  {
    parameter: "AI и автоматизация",
    uply: { text: "Да", icon: "check" },
    freelancer: { text: "Нет", icon: "cross" },
    agency: { text: "Частично", icon: "minus" },
  },
  {
    parameter: "Гибкость в работе",
    uply: { text: "Высокая", icon: "check" },
    freelancer: { text: "Средняя", icon: "minus" },
    agency: { text: "Низкая", icon: "cross" },
  },
  {
    parameter: "Гарантии",
    uply: { text: "Да", icon: "check" },
    freelancer: { text: "Нет", icon: "cross" },
    agency: { text: "Зависят от договора", icon: "minus" },
  },
];

export default function ComparisonBlock() {
  return (
    <section className="py-20 bg-white text-black text-center">
      <div className="container mx-auto max-w-6xl px-4">
        {/* Заголовок */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Сравните <span className="text-black">// UPLY</span> с другими
        </motion.h2>
        <p className="mt-4 text-lg text-gray-600">
          Почему клиенты выбирают нас вместо фрилансеров и агентств?
        </p>

        {/* Десктопная таблица */}
        <ComparisonTable data={comparisonData} />

        {/* Мобильные карточки */}
        <ComparisonCards data={comparisonData} />

        {/* CTA Кнопка */}
        <motion.a
          href="#"
          className="mt-10 inline-block bg-black text-white px-8 py-4 rounded-none text-lg font-semibold shadow-md transition-all duration-500 ease-in-out hover:bg-white hover:text-black border-2 border-black"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Начнем проект прямо сейчас!
        </motion.a>
      </div>
    </section>
  );
}
